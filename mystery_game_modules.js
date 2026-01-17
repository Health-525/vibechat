// ==================== 剧本杀模块 - 核心管理器 ====================
// 此文件包含所有核心模块，将被嵌入到 index.html 中

        /**
         * ScriptManager - 剧本管理器
         * 职责：管理剧本库加载/存储、提供剧本查询接口
         */
        const ScriptManager = {
            /**
             * 加载剧本
             * @param {string} scriptId - 剧本ID
             * @returns {object|null} 剧本对象或null
             */
            loadScript(scriptId) {
                const script = SCRIPT_LIBRARY.find(s => s.scriptId === scriptId);
                if (!script) {
                    console.error(`[ScriptManager] 剧本未找到: ${scriptId}`);
                    return null;
                }
                console.log(`[ScriptManager] 加载剧本: ${script.title}`);
                return script;
            },

            /**
             * 获取随机剧本
             * @returns {object} 随机剧本
             */
            getRandomScript() {
                const index = Math.floor(Math.random() * SCRIPT_LIBRARY.length);
                return SCRIPT_LIBRARY[index];
            },

            /**
             * 获取所有剧本
             * @returns {array} 剧本列表
             */
            getAllScripts() {
                return SCRIPT_LIBRARY;
            },

            /**
             * 验证剧本结构完整性
             * @param {object} script - 剧本对象
             * @returns {object} {valid: boolean, errors: array}
             */
            validateScript(script) {
                const errors = [];

                // 必需字段检查
                if (!script.scriptId) errors.push("缺少scriptId");
                if (!script.title) errors.push("缺少title");
                if (!script.roles || script.roles.length < 2) errors.push("至少需要2个角色");
                if (!script.locations || script.locations.length < 2) errors.push("至少需要2个地点");
                if (!script.clue_pool || script.clue_pool.length < 5) errors.push("至少需要5条线索");
                if (!script.truth || !script.truth.culpritRoleId) errors.push("缺少真相配置");

                // 角色完整性检查
                script.roles.forEach((role, index) => {
                    if (!role.roleId) errors.push(`角色${index+1}缺少roleId`);
                    if (!role.name) errors.push(`角色${index+1}缺少name`);
                    if (!role.testimony_levels || role.testimony_levels.length === 0) {
                        errors.push(`角色${role.name}缺少口供配置`);
                    }
                });

                // 真相一致性检查
                if (script.truth && script.truth.culpritRoleId) {
                    const culprit = script.roles.find(r => r.roleId === script.truth.culpritRoleId);
                    if (!culprit) {
                        errors.push("真凶roleId不在角色列表中");
                    }
                }

                return {
                    valid: errors.length === 0,
                    errors: errors
                };
            },

            /**
             * 获取角色信息
             * @param {object} script - 剧本对象
             * @param {string} roleId - 角色ID
             * @returns {object|null} 角色对象
             */
            getRole(script, roleId) {
                return script.roles.find(r => r.roleId === roleId) || null;
            },

            /**
             * 获取线索信息
             * @param {object} script - 剧本对象
             * @param {string} clueId - 线索ID
             * @returns {object|null} 线索对象
             */
            getClue(script, clueId) {
                return script.clue_pool.find(c => c.clueId === clueId) || null;
            },

            /**
             * 获取地点信息
             * @param {object} script - 剧本对象
             * @param {string} locationId - 地点ID
             * @returns {object|null} 地点对象
             */
            getLocation(script, locationId) {
                return script.locations.find(l => l.locationId === locationId) || null;
            }
        };

        /**
         * GameStateManager - 游戏状态管理器
         * 职责：管理游戏状态机、持久化/恢复游戏进度、状态验证
         */
        const GameStateManager = {
            /**
             * 创建初始游戏状态
             * @param {object} group - 群组对象
             * @param {string} scriptId - 剧本ID
             * @returns {object} 初始游戏状态
             */
            createInitialState(scriptId) {
                return {
                    enabled: true,
                    scriptId: scriptId,
                    phase: "prologue",
                    round: 1,
                    maxRounds: MYSTERY_GAME_CONFIG.investigationRounds,
                    discussionRound: 1,
                    maxDiscussionRounds: MYSTERY_GAME_CONFIG.discussionRounds,
                    actionPointsRemaining: MYSTERY_GAME_CONFIG.maxAP,
                    sceneIndex: 0,
                    discoveredClueIds: [],
                    publicClueIds: [],
                    publicTimelineNotes: [],
                    contradictions: [],
                    suspicionScoreByRoleId: {},
                    vote: null,
                    result: null,
                    startedAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };
            },

            /**
             * 保存游戏状态到群组
             * @param {string} groupId - 群组ID
             * @param {object} gameState - 游戏状态
             */
            saveState(groupId, gameState) {
                const group = DataManager.groups.find(g => g.id === groupId);
                if (!group) {
                    console.error(`[GameStateManager] 群组未找到: ${groupId}`);
                    return;
                }

                group.game = {
                    ...gameState,
                    updatedAt: new Date().toISOString()
                };

                DataManager.updateGroup(groupId, group);
                console.log(`[GameStateManager] 游戏状态已保存: ${gameState.phase} - 回合${gameState.round}`);
            },

            /**
             * 加载游戏状态
             * @param {string} groupId - 群组ID
             * @returns {object|null} 游戏状态
             */
            loadState(groupId) {
                const group = DataManager.groups.find(g => g.id === groupId);
                if (!group || !group.game || !group.game.enabled) {
                    return null;
                }
                return group.game;
            },

            /**
             * 验证状态转换是否合法
             * @param {string} fromPhase - 当前阶段
             * @param {string} toPhase - 目标阶段
             * @returns {boolean} 是否可以转换
             */
            canTransition(fromPhase, toPhase) {
                const transitions = {
                    prologue: ["investigation"],
                    investigation: ["investigation", "discussion"],
                    discussion: ["discussion", "vote"],
                    vote: ["reveal"],
                    reveal: []
                };
                return transitions[fromPhase]?.includes(toPhase) || false;
            },

            /**
             * 推进到下一阶段
             * @param {object} gameState - 当前游戏状态
             * @returns {object} 新游戏状态
             */
            advancePhase(gameState) {
                const phaseOrder = ["prologue", "investigation", "discussion", "vote", "reveal"];
                const currentIndex = phaseOrder.indexOf(gameState.phase);

                if (currentIndex === -1 || currentIndex === phaseOrder.length - 1) {
                    return gameState; // 已经是最后阶段
                }

                const newPhase = phaseOrder[currentIndex + 1];
                return {
                    ...gameState,
                    phase: newPhase,
                    updatedAt: new Date().toISOString()
                };
            },

            /**
             * 推进到下一回合
             * @param {object} gameState - 当前游戏状态
             * @returns {object} 新游戏状态
             */
            advanceRound(gameState) {
                const newState = { ...gameState };

                if (gameState.phase === "investigation") {
                    if (gameState.round < gameState.maxRounds) {
                        newState.round = gameState.round + 1;
                        newState.actionPointsRemaining = MYSTERY_GAME_CONFIG.maxAP;
                    }
                } else if (gameState.phase === "discussion") {
                    if (gameState.discussionRound < gameState.maxDiscussionRounds) {
                        newState.discussionRound = gameState.discussionRound + 1;
                    }
                }

                newState.updatedAt = new Date().toISOString();
                return newState;
            },

            /**
             * 消耗AP
             * @param {object} gameState - 游戏状态
             * @param {number} cost - 消耗的AP数量
             * @returns {object} 新游戏状态
             */
            consumeAP(gameState, cost = 1) {
                return {
                    ...gameState,
                    actionPointsRemaining: Math.max(0, gameState.actionPointsRemaining - cost),
                    updatedAt: new Date().toISOString()
                };
            },

            /**
             * 添加已发现线索
             * @param {object} gameState - 游戏状态
             * @param {string} clueId - 线索ID
             * @returns {object} 新游戏状态
             */
            addDiscoveredClue(gameState, clueId) {
                if (gameState.discoveredClueIds.includes(clueId)) {
                    return gameState;
                }
                return {
                    ...gameState,
                    discoveredClueIds: [...gameState.discoveredClueIds, clueId],
                    updatedAt: new Date().toISOString()
                };
            },

            /**
             * 公开线索
             * @param {object} gameState - 游戏状态
             * @param {string} clueId - 线索ID
             * @returns {object} 新游戏状态
             */
            publicizeClue(gameState, clueId) {
                if (gameState.publicClueIds.includes(clueId)) {
                    return gameState;
                }
                return {
                    ...gameState,
                    publicClueIds: [...gameState.publicClueIds, clueId],
                    updatedAt: new Date().toISOString()
                };
            },

            /**
             * 更新嫌疑度
             * @param {object} gameState - 游戏状态
             * @param {string} roleId - 角色ID
             * @param {number} delta - 变化值
             * @returns {object} 新游戏状态
             */
            updateSuspicion(gameState, roleId, delta) {
                const currentScore = gameState.suspicionScoreByRoleId[roleId] || 0;
                return {
                    ...gameState,
                    suspicionScoreByRoleId: {
                        ...gameState.suspicionScoreByRoleId,
                        [roleId]: Math.max(0, currentScore + delta)
                    },
                    updatedAt: new Date().toISOString()
                };
            }
        };

        /**
         * ActionValidator - 动作验证器
         * 职责：验证动作合法性、检查AP消耗、检查阶段权限
         */
        const ActionValidator = {
            /**
             * 验证动作
             * @param {object} action - 动作对象 {type, target, ...}
             * @param {object} gameState - 游戏状态
             * @returns {object} {valid: boolean, error: string}
             */
            validate(action, gameState) {
                // 检查游戏是否启用
                if (!gameState || !gameState.enabled) {
                    return { valid: false, error: "游戏未启用" };
                }

                // 检查动作类型
                const validTypes = ["ask", "search", "showClue", "advance", "challenge", "vote"];
                if (!validTypes.includes(action.type)) {
                    return { valid: false, error: `无效的动作类型: ${action.type}` };
                }

                // 检查阶段权限
                const phaseCheck = this.checkPhase(action.type, gameState.phase);
                if (!phaseCheck.valid) {
                    return phaseCheck;
                }

                // 检查AP消耗
                const apCheck = this.checkCost(action.type, gameState.actionPointsRemaining);
                if (!apCheck.valid) {
                    return apCheck;
                }

                // 特定动作的额外验证
                if (action.type === "ask") {
                    return this.validateAsk(action, gameState);
                } else if (action.type === "search") {
                    return this.validateSearch(action, gameState);
                } else if (action.type === "showClue") {
                    return this.validateShowClue(action, gameState);
                } else if (action.type === "vote") {
                    return this.validateVote(action, gameState);
                }

                return { valid: true };
            },

            /**
             * 检查阶段权限
             * @param {string} actionType - 动作类型
             * @param {string} phase - 当前阶段
             * @returns {object} {valid: boolean, error: string}
             */
            checkPhase(actionType, phase) {
                const allowedActions = {
                    prologue: ["advance"],
                    investigation: ["ask", "search", "showClue", "advance"],
                    discussion: ["challenge", "advance"],
                    vote: ["vote"],
                    reveal: []
                };

                const allowed = allowedActions[phase] || [];
                if (!allowed.includes(actionType)) {
                    return {
                        valid: false,
                        error: `${actionType} 动作在 ${phase} 阶段不可用`
                    };
                }

                return { valid: true };
            },

            /**
             * 检查AP消耗
             * @param {string} actionType - 动作类型
             * @param {number} remainingAP - 剩余AP
             * @returns {object} {valid: boolean, error: string}
             */
            checkCost(actionType, remainingAP) {
                const costs = {
                    ask: 1,
                    search: 1,
                    showClue: 0,
                    advance: 0,
                    challenge: 0,
                    vote: 0
                };

                const cost = costs[actionType] || 0;
                if (cost > 0 && remainingAP < cost) {
                    return {
                        valid: false,
                        error: `AP不足（需要${cost}，剩余${remainingAP}）`
                    };
                }

                return { valid: true };
            },

            /**
             * 验证询问动作
             * @param {object} action - 动作对象
             * @param {object} gameState - 游戏状态
             * @returns {object} 验证结果
             */
            validateAsk(action, gameState) {
                if (!action.targetRoleId) {
                    return { valid: false, error: "未指定询问对象" };
                }
                return { valid: true };
            },

            /**
             * 验证搜查动作
             * @param {object} action - 动作对象
             * @param {object} gameState - 游戏状态
             * @returns {object} 验证结果
             */
            validateSearch(action, gameState) {
                if (!action.locationId) {
                    return { valid: false, error: "未指定搜查地点" };
                }
                return { valid: true };
            },

            /**
             * 验证出示线索动作
             * @param {object} action - 动作对象
             * @param {object} gameState - 游戏状态
             * @returns {object} 验证结果
             */
            validateShowClue(action, gameState) {
                if (!action.clueId) {
                    return { valid: false, error: "未指定线索" };
                }
                if (!gameState.discoveredClueIds.includes(action.clueId)) {
                    return { valid: false, error: "该线索尚未发现" };
                }
                if (gameState.publicClueIds.includes(action.clueId)) {
                    return { valid: false, error: "该线索已经公开" };
                }
                return { valid: true };
            },

            /**
             * 验证投票动作
             * @param {object} action - 动作对象
             * @param {object} gameState - 游戏状态
             * @returns {object} 验证结果
             */
            validateVote(action, gameState) {
                if (!action.accusedRoleId) {
                    return { valid: false, error: "未指定投票对象" };
                }
                if (!action.reason || action.reason.trim() === "") {
                    return { valid: false, error: "请说明投票理由" };
                }
                return { valid: true };
            }
        };

        /**
         * GameMaster - GM控制器（基础框架）
         * 职责：驱动游戏流程、生成事件包、规则校验
         */
        const GameMaster = {
            currentScript: null,
            currentGroupId: null,

            /**
             * 初始化游戏
             * @param {string} groupId - 群组ID
             * @param {string} scriptId - 剧本ID
             */
            async initGame(groupId, scriptId) {
                console.log(`[GameMaster] 初始化游戏: 群组=${groupId}, 剧本=${scriptId}`);

                // 加载剧本
                this.currentScript = ScriptManager.loadScript(scriptId);
                if (!this.currentScript) {
                    throw new Error("剧本加载失败");
                }

                // 验证剧本
                const validation = ScriptManager.validateScript(this.currentScript);
                if (!validation.valid) {
                    console.error("[GameMaster] 剧本验证失败:", validation.errors);
                    throw new Error("剧本结构不完整");
                }

                this.currentGroupId = groupId;

                // 创建初始游戏状态
                const initialState = GameStateManager.createInitialState(scriptId);
                GameStateManager.saveState(groupId, initialState);

                return initialState;
            },

            /**
             * 处理玩家动作
             * @param {object} action - 动作对象
             * @returns {object} 事件包
             */
            async processAction(action) {
                const gameState = GameStateManager.loadState(this.currentGroupId);
                if (!gameState) {
                    throw new Error("游戏状态未找到");
                }

                // 验证动作
                const validation = ActionValidator.validate(action, gameState);
                if (!validation.valid) {
                    throw new Error(validation.error);
                }

                // 消耗AP（如果需要）
                let newGameState = gameState;
                const apCost = ["ask", "search"].includes(action.type) ? 1 : 0;
                if (apCost > 0) {
                    newGameState = GameStateManager.consumeAP(gameState, apCost);
                }

                // 生成事件包
                const eventPackage = await this.generateEventPackage(action, newGameState);

                // 更新游戏状态
                if (eventPackage.stateUpdate) {
                    Object.assign(newGameState, eventPackage.stateUpdate);
                }
                GameStateManager.saveState(this.currentGroupId, newGameState);

                return eventPackage;
            },

            /**
             * 生成事件包（框架，待实现LLM调用）
             * @param {object} action - 玩家动作
             * @param {object} gameState - 游戏状态
             * @returns {object} 事件包
             */
            async generateEventPackage(action, gameState) {
                // TODO: 实现真实的LLM调用
                // 目前返回模拟事件包

                const script = this.currentScript;

                if (action.type === "search") {
                    // 搜查动作 - 查找地点线索
                    const location = ScriptManager.getLocation(script, action.locationId);
                    if (location) {
                        const undiscoveredClues = location.clues.filter(
                            clueId => !gameState.discoveredClueIds.includes(clueId)
                        );

                        if (undiscoveredClues.length > 0) {
                            // 随机返回一条线索
                            const clueId = undiscoveredClues[Math.floor(Math.random() * undiscoveredClues.length)];
                            const clue = ScriptManager.getClue(script, clueId);

                            return {
                                gm_narrative: `你在${location.name}仔细搜查...`,
                                role_responses: [],
                                clue_found: clue,
                                stateUpdate: {
                                    discoveredClueIds: [...gameState.discoveredClueIds, clueId]
                                }
                            };
                        }
                    }
                }

                if (action.type === "ask") {
                    // 询问动作 - 返回角色口供
                    const role = ScriptManager.getRole(script, action.targetRoleId);
                    if (role) {
                        return {
                            gm_narrative: `你向${role.name}询问...`,
                            role_responses: [{
                                roleId: role.roleId,
                                text: role.testimony_levels[0].text
                            }],
                            clue_found: null,
                            stateUpdate: {}
                        };
                    }
                }

                // 默认返回
                return {
                    gm_narrative: "GM: 收到你的动作",
                    role_responses: [],
                    clue_found: null,
                    stateUpdate: {}
                };
            },

            /**
             * 推进到下一阶段
             * @returns {object} 新游戏状态
             */
            advancePhase() {
                const gameState = GameStateManager.loadState(this.currentGroupId);
                if (!gameState) {
                    throw new Error("游戏状态未找到");
                }

                const newGameState = GameStateManager.advancePhase(gameState);
                GameStateManager.saveState(this.currentGroupId, newGameState);

                return newGameState;
            },

            /**
             * 推进到下一回合
             * @returns {object} 新游戏状态
             */
            advanceRound() {
                const gameState = GameStateManager.loadState(this.currentGroupId);
                if (!gameState) {
                    throw new Error("游戏状态未找到");
                }

                const newGameState = GameStateManager.advanceRound(gameState);
                GameStateManager.saveState(this.currentGroupId, newGameState);

                return newGameState;
            }
        };

        console.log("✅ 剧本杀核心模块已加载完成");
