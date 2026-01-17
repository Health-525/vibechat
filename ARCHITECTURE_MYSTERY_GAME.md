# VibeChat 剧本杀式群聊 - 技术架构文档 v1.0

> **架构师**: 20年开发经验资深架构师
> **创建时间**: 2026-01-17
> **目标**: MVP v0.1 - 10-20分钟可闭环可复玩的单局体验

---

## 📋 目录

1. [系统架构概览](#1-系统架构概览)
2. [核心模块设计](#2-核心模块设计)
3. [数据模型设计](#3-数据模型设计)
4. [状态机设计](#4-状态机设计)
5. [GM控制引擎](#5-gm控制引擎)
6. [UI组件架构](#6-ui组件架构)
7. [技术栈与依赖](#7-技术栈与依赖)
8. [实施计划](#8-实施计划)

---

## 1. 系统架构概览

### 1.1 整体架构

```
┌─────────────────────────────────────────────────────────────┐
│                        用户界面层                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ 案件面板  │  │  线索栏   │  │嫌疑度面板 │  │ 聊天区域 │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                        控制器层                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            GameMaster (GM) 控制器                     │  │
│  │  - 规则引擎  - 叙事引擎  - 事件包生成                 │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                │
│  │状态机管理 │  │动作验证器 │  │线索管理器 │                │
│  └──────────┘  └──────────┘  └──────────┘                │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                        数据层                                │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │剧本库    │  │群组数据  │  │游戏状态  │  │消息历史  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                        外部服务层                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              LLM API (Qwen/MiniMax)                  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### 1.2 扩展现有架构

**集成点分析**:
- **Group数据扩展**: 在现有`group`对象添加`game`字段
- **路由扩展**: 添加`mystery-game`路由到现有Router
- **UI复用**: 复用群聊界面，添加游戏专属面板
- **消息系统扩展**: 添加游戏专属消息类型

---

## 2. 核心模块设计

### 2.1 模块职责划分

#### **A. ScriptManager (剧本管理器)**
**职责**:
- 管理剧本库加载/存储
- 提供剧本查询接口
- 剧本数据验证

**接口**:
```javascript
class ScriptManager {
    async loadScript(scriptId)          // 加载剧本
    getRandomScript()                   // 随机剧本
    validateScript(script)              // 剧本验证
    getAllScripts()                     // 获取所有剧本
}
```

#### **B. GameMaster (GM控制器)**
**职责**:
- 驱动游戏流程
- 生成事件包（GM旁白 + 角色发言 + 线索掉落）
- 规则校验与状态管理

**接口**:
```javascript
class GameMaster {
    async processAction(action)         // 处理玩家动作
    async startGame(scriptId)           // 开始游戏
    nextPhase()                         // 推进阶段
    nextRound()                         // 推进回合
    generateEventPackage(action)        // 生成事件包
}
```

#### **C. GameStateManager (状态管理器)**
**职责**:
- 管理游戏状态机
- 持久化/恢复游戏进度
- 状态验证与转换

**接口**:
```javascript
class GameStateManager {
    saveState(groupId, state)           // 保存状态
    loadState(groupId)                  // 加载状态
    canTransition(from, to)             // 状态转换验证
}
```

#### **D. ActionValidator (动作验证器)**
**职责**:
- 验证动作合法性
- 检查AP消耗
- 检查阶段权限

**接口**:
```javascript
class ActionValidator {
    validate(action, gameState)         // 验证动作
    checkCost(action, ap)               // 检查消耗
    checkPhase(action, phase)           // 检查阶段
}
```

#### **E. MysteryUI (游戏UI管理器)**
**职责**:
- 渲染游戏专属UI
- 处理用户交互
- 更新界面状态

**接口**:
```javascript
class MysteryUI {
    renderCasePanel(state)              // 渲染案件面板
    renderClueBar(clues)                // 渲染线索栏
    renderSuspicionPanel(scores)        // 渲染嫌疑度面板
    updatePhaseIndicator(phase)         // 更新阶段指示器
}
```

---

## 3. 数据模型设计

### 3.1 Script (剧本) 数据结构

```javascript
const Script = {
    // 基础信息
    scriptId: "script_001",
    title: "密室消失的宝石",
    synopsis: "富豪的宝石在密室中神秘消失，三名嫌疑人各怀鬼胎...",
    difficulty: "easy",                  // easy | medium | hard
    estimatedTime: "15-20分钟",

    // 角色配置 (3-5个)
    roles: [
        {
            roleId: "role_001",
            name: "张管家",
            icon: "👨‍💼",
            public_profile: "在张家工作20年的老管家，忠诚可靠",
            private_secret: "实际上欠下巨额赌债，曾偷窃过贵重物品",
            goal: "保护自己不被发现有前科",
            isCulprit: false,
            motives: [
                { text: "还债需要钱", plausible: true },
                { text: "被主人威胁", plausible: false }
            ],
            testimony_levels: [
                { condition: "initial", text: "我一直在准备晚餐..." },
                { condition: "pressed", text: "好吧，我确实去过书房..." },
                { condition: "evidence_revealed", text: "我承认，我只是想偷走宝石..." }
            ],
            clues_owned: ["clue_003", "clue_007"]
        }
    ],

    // 场景配置
    scenes: [
        {
            sceneId: "scene_001",
            name: "开场",
            gm_text: "各位，欢迎来到张家别墅。就在刚才，价值连城的'月光宝石'在密室中神秘消失...",
            speaker: "gm",
            sequence: 1
        }
    ],

    // 地点配置
    locations: [
        {
            locationId: "loc_001",
            name: "书房",
            description: "案发现场，门窗紧闭的密室",
            clues: ["clue_001", "clue_002", "clue_003"]
        }
    ],

    // 线索池
    clue_pool: [
        {
            clueId: "clue_001",
            name: "破碎的窗锁",
            description: "窗户的锁被人为破坏，似乎有人从窗户进出",
            type: "hard_evidence",        // hard_evidence | misleading | atmospheric | relationship
            chain: "method",              // timeline | motive | method | evidence
            isPublic: false,
            discovery_location: "loc_001",
            verifiable: true,
            related_roles: ["role_002"],
            contradicts: ["testimony_001"],
            hint: "这证明有人从窗户进入"
        }
    ],

    // 真相配置
    truth: {
        culpritRoleId: "role_002",
        motive: "role_002长期被主人羞辱，心生怨恨，决定盗走宝石作为报复",
        method: "利用早已知道的暗道密室，从窗户锁内侧破坏制造外人入侵假象",
        timeline: [
            { time: "19:00", event: "晚餐开始，所有人在一起" },
            { time: "19:30", event: "role_002借故离开" },
            { time: "19:35", event: "role_002通过密道进入书房" },
            { time: "19:40", event: "宝石被盗，窗户锁被破坏" },
            { time: "19:45", event: "role_002返回餐厅" },
            { time: "20:00", event: "发现宝石丢失" }
        ],
        keyEvidenceClueIds: ["clue_001", "clue_004", "clue_007"],
        summary: "role_002利用密室知识，制造外人入侵假象，实则为报复主人而盗取宝石"
    },

    // 矛盾点列表
    contradictions: [
        {
            id: "contra_001",
            text: "role_001声称一直在厨房，但有人听到书房有动静",
            relatedClueIds: ["clue_005"],
            relatedRoleId: "role_001"
        }
    ]
}
```

### 3.2 Group.GameState (游戏状态) 扩展

```javascript
const Group = {
    id: "group_001",
    name: "剧本杀测试群",
    icon: "🔍",
    members: [...],
    settings: {...},
    messages: [],

    // 🎮 游戏状态扩展 (新增)
    game: {
        enabled: true,                      // 是否开启剧本杀模式
        scriptId: "script_001",

        // 状态机
        phase: "investigation",             // prologue | investigation | discussion | vote | reveal
        round: 2,                           // 当前回合
        maxRounds: 3,                       // 最大回合数

        // 资源
        actionPointsRemaining: 1,           // 剩余行动点

        // 进度
        sceneIndex: 3,                      // 当前场景索引
        discoveredClueIds: ["clue_001", "clue_003"],
        publicTimelineNotes: ["19:00-晚餐开始"],

        // 攻防系统
        contradictions: [
            { id: "contra_001", resolved: false }
        ],
        suspicionScoreByRoleId: {
            "role_001": 2,
            "role_002": 5,
            "role_003": 1
        },

        // 投票
        vote: {
            player: {
                accusedRoleId: "role_002",
                reason: "只有他知道密道"
            },
            ai: [
                { roleId: "role_001", accusedRoleId: "role_003", reason: "..." },
                { roleId: "role_003", accusedRoleId: "role_002", reason: "..." }
            ]
        },

        // 结果
        result: null,                       // 游戏结束时填充
        startedAt: "2026-01-17T10:00:00Z",
        updatedAt: "2026-01-17T10:15:00Z"
    }
}
```

### 3.3 消息类型扩展

```javascript
const GameMessage = {
    type: "gm",                           // gm | role | clue | system | vote | action
    senderId: "gm_001",
    senderName: "GM",
    text: "...",
    timestamp: "2026-01-17T10:05:00Z",

    // 元数据
    meta: {
        phase: "investigation",
        round: 2,
        clueId: "clue_001",
        location: "书房",
        contradictionId: "contra_001",
        actionType: "search",              // ask | search | showClue | advance
        suspicionChange: { roleId: "role_002", delta: +2 }
    }
}
```

---

## 4. 状态机设计

### 4.1 阶段状态机

```
┌─────────────┐
│  prologue   │  开场
└──────┬──────┘
       │
       ▼
┌─────────────┐
│investigation│  调查 (默认3回合)
│   round 1-3 │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  discussion │  讨论 (3轮)
│   round 1-3 │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│    vote     │  投票
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   reveal    │  结案
└─────────────┘
```

### 4.2 状态转换规则

```javascript
const StateTransitions = {
    prologue: {
        next: ["investigation"],
        actions: ["advance"]
    },
    investigation: {
        next: ["discussion", "investigation"],
        actions: ["ask", "search", "showClue", "advance"],
        maxRounds: 3,
        apCost: 1
    },
    discussion: {
        next: ["vote", "discussion"],
        actions: ["challenge", "advance"],
        maxRounds: 3,
        apCost: 0
    },
    vote: {
        next: ["reveal"],
        actions: ["vote"],
        maxRounds: 1,
        apCost: 0
    },
    reveal: {
        next: [],
        actions: [],
        isEnd: true
    }
}
```

---

## 5. GM控制引擎

### 5.1 GM Prompt策略

```javascript
const GMPrompt = {
    // 系统角色
    systemRole: `你是一位经验丰富的剧本杀GM（Game Master）。
你的职责是：
1. 推动游戏流程，不泄露真相
2. 根据玩家动作生成合理的事件包
3. 控制角色发言符合其性格和秘密
4. 节奏控制：每回合不超过3条AI消息，每条50-80字
5. 严格区分公开信息和私密信息

禁止行为：
- 禁止提前泄露凶手
- 禁止让角色知晓不该知道的信息
- 禁止OOC（Out of Character）行为`,

    // 上下文构建
    buildContext(gameState, script, action) {
        return {
            phase: gameState.phase,
            round: gameState.round,
            discoveredClues: script.clue_pool.filter(c =>
                gameState.discoveredClueIds.includes(c.clueId)
            ),
            publicInfo: this.extractPublicInfo(gameState, script),
            playerAction: action,
            rules: this.getRulesForPhase(gameState.phase)
        };
    },

    // 事件包生成
    async generateEventPackage(context) {
        const prompt = `
当前阶段：${context.phase}
当前回合：${context.round}

玩家动作：${JSON.stringify(context.playerAction)}

已发现线索：${context.discoveredClues.length}条
公开信息：${JSON.stringify(context.publicInfo)}

请生成事件包，包含：
1. GM旁白（1条，简洁）
2. 角色发言（0-2条，符合角色性格）
3. 线索掉落（0-1条，如果动作是搜查）
4. 状态更新（AP消耗、阶段推进等）

要求：
- 总消息数不超过3条
- 每条消息50-80字
- 线索必须合理可推导
- 不要泄露真相

输出JSON格式：
{
  "gm_narrative": "...",
  "role_responses": [{"roleId": "...", "text": "..."}],
  "clue_found": {...},
  "state_update": {...}
}`;

        return await this.callLLM(prompt);
    }
}
```

### 5.2 成本控制策略

```javascript
const CostControl = {
    // 消息数量限制
    maxMessagesPerRound: 3,
    maxAIMessagesPerRound: 2,

    // 字数限制
    minMessageLength: 30,
    maxMessageLength: 80,

    // 调用频率控制
    throttleInterval: 1000,  // 1秒

    // TTS控制
    defaultTTS: false,
    ttsPhases: ["prologue", "reveal"],  // 仅关键阶段开启TTS
}
```

---

## 6. UI组件架构

### 6.1 游戏专属UI布局

```
┌────────────────────────────────────────────────────────┐
│  群聊: 剧本杀测试群          [返回] [设置] [退出游戏]  │
├────────────────────────────────────────────────────────┤
│                                                       │
│  ┌─────────────────────────────────────────────────┐  │
│  │  📋 案件面板 (Case Panel)                        │  │
│  │  ─────────────────────────────────────────────  │  │
│  │  阶段: 调查期 | 回合: 2/3 | AP: 1 | 倒计时: --  │  │
│  └─────────────────────────────────────────────────┘  │
│                                                       │
│  ┌──────────┐  ┌──────────────────────────────────┐  │
│  │  线索栏   │  │         聊天区域                  │  │
│  │          │  │  ┌────────────────────────────┐  │  │
│  │ [线索1]  │  │  │ GM: ...                    │  │  │
│  │ [线索2]  │  │  │ 张管家: ...                │  │  │
│  │ [线索3]  │  │  │ 玩家: /search 书房          │  │  │
│  │   ...    │  │  │ GM: 发现线索...            │  │  │
│  │          │  │  └────────────────────────────┘  │  │
│  │ [查看全部]│  │                                  │  │
│  └──────────┘  └──────────────────────────────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────────┐  │
│  │  🎯 嫌疑度面板 (Suspicion Panel)                 │  │
│  │  ─────────────────────────────────────────────  │  │
│  │  张管家: ▓▓░░░ 2  李小姐: ▓▓▓▓▓▓░ 5  王保镖: ▓░ 1│
│  └─────────────────────────────────────────────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────────┐  │
│  │  🎮 行动按钮 (Action Buttons)                    │  │
│  │  [❓ 询问] [🔍 搜查] [📋 出示线索] [➡️ 推进]    │  │
│  └─────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘
```

### 6.2 组件清单

| 组件名 | 职责 | 优先级 |
|--------|------|--------|
| CasePanel | 显示阶段、回合、AP、倒计时 | P0 |
| ClueBar | 显示已发现线索列表 | P0 |
| ClueDetailModal | 线索详情弹窗 | P1 |
| SuspicionPanel | 显示各角色嫌疑度 | P1 |
| ActionButtons | 动作按钮组 | P0 |
| VotePanel | 投票界面 | P0 |
| RevealPanel | 结案界面 | P0 |
| ScriptSelectModal | 剧本选择弹窗 | P0 |

---

## 7. 技术栈与依赖

### 7.1 前端技术栈

```javascript
// 现有技术栈
- HTML5/CSS3/TailwindCSS
- Vanilla JavaScript (ES6+)
- LocalStorage (持久化)

// 新增依赖
- 无需额外库！完全基于现有架构扩展
```

### 7.2 后端服务

```javascript
// 现有服务
- proxy_server.js (Express + CORS)
- Qwen API (阿里云通义千问)
- MiniMax API (语音TTS)

// 新增端点
- POST /api/mystery/generate-event (GM事件包生成)
- GET /api/mystery/scripts (获取剧本列表)
```

---

## 8. 实施计划

### 8.1 7天MVP交付计划

#### **Day 1: 数据结构与剧本 (P0)**
- [x] 创建Script数据结构
- [x] 扩展Group.game字段
- [x] 编写示例剧本（密室消失的宝石）
- [x] ScriptManager基础实现

#### **Day 2: 状态机与UI框架 (P0)**
- [ ] 实现GameStateManager
- [ ] 实现状态转换逻辑
- [ ] 创建CasePanel UI
- [ ] 创建ClueBar UI

#### **Day 3: 动作系统 (P0)**
- [ ] 实现ActionValidator
- [ ] 实现询问(ask)动作
- [ ] 实现搜查(search)动作
- [ ] 实现出示线索(showClue)动作

#### **Day 4: GM引擎集成 (P0)**
- [ ] 实现GameMaster核心
- [ ] 集成LLM事件包生成
- [ ] 完成开场+调查阶段
- [ ] 测试基本流程

#### **Day 5: 讨论与投票 (P0)**
- [ ] 实现讨论阶段
- [ ] 矛盾点列表UI
- [ ] 实现投票系统
- [ ] AI投票逻辑

#### **Day 6: 结案与存档 (P0)**
- [ ] 实现结案阶段
- [ ] 结案摘要卡
- [ ] 存档/恢复功能
- [ ] 异常处理

#### **Day 7: 优化与打磨 (P1)**
- [ ] 节奏优化
- [ ] 刷屏控制
- [ ] 文案打磨
- [ ] 性能优化

### 8.2 里程碑验收

- **D2**: 能显示案件面板和线索栏
- **D3**: 能执行询问/搜查动作
- **D4**: 能完成开场+调查阶段（使用真实LLM）
- **D5**: 能完成讨论+投票
- **D6**: 能完成完整游戏闭环+存档恢复
- **D7**: 通过MVP验收清单

---

## 9. 风险与对策

### 9.1 技术风险

| 风险 | 影响 | 对策 |
|------|------|------|
| LLM成本失控 | 高 | 事件包模式+消息上限+默认关TTS |
| 剧情穿帮 | 高 | 公开/私密隔离+线索未公开不入上下文 |
| 状态丢失 | 中 | LocalStorage持久化+定期自动存档 |
| 性能问题 | 低 | 消息数量限制+虚拟滚动（如有需要） |

### 9.2 用户体验风险

| 风险 | 对策 |
|------|------|
| 学习成本高 | 按钮式操作+引导提示 |
| 节奏拖沓 | AP资源约束+回合上限 |
| 推理太"走流程" | 硬证据验证门槛+矛盾点驱动 |
| 失败挫败感 | 多结局+提示系统 |

---

## 10. 扩展性设计

### 10.1 未来扩展点

```javascript
// 可扩展功能
- 在线多人协作（WebSocket）
- UGC剧本创作平台
- 剧本分享市场
- 成就系统
- 排行榜
- 语音交互（全量TTS）
```

### 10.2 配置化设计

```javascript
// 游戏配置可调整
const GameConfig = {
    investigationRounds: 3,      // 调查回合数
    discussionRounds: 3,          // 讨论轮数
    maxAP: 1,                     // 每回合AP
    maxMessages: 3,               // 每回合最大AI消息数
    enableTTS: false,             // 是否开启TTS
    difficulty: "easy",           // 难度
    hintsEnabled: true            // 是否开启提示
};
```

---

## 附录A: 代码组织结构

```
D:\hks1\
├── index.html                     (主文件，所有代码内嵌)
│   ├── 样式区                     (新增游戏专属样式)
│   ├── 脚本区
│   │   ├── 📦 数据模型
│   │   │   ├── const Script = {...}
│   │   │   ├── const GroupWithGame = {...}
│   │   │   └── const GameConfig = {...}
│   │   │
│   │   ├── 🎮 核心模块
│   │   │   ├── const ScriptManager = {...}
│   │   │   ├── const GameMaster = {...}
│   │   │   ├── const GameStateManager = {...}
│   │   │   ├── const ActionValidator = {...}
│   │   │   └── const MysteryUI = {...}
│   │   │
│   │   ├── 🎨 UI组件
│   │   │   ├── CasePanel
│   │   │   ├── ClueBar
│   │   │   ├── SuspicionPanel
│   │   │   └── ActionButtons
│   │   │
│   │   └── 🔧 工具函数
│   │       ├── generateEventPackage()
│   │       ├── validateClueReveal()
│   │       └── calculateSuspicion()
│   │
│   └── HTML视图区                (新增游戏专属视图)
│       ├── <div id="mystery-game-view">
│       ├── <div id="case-panel">
│       ├── <div id="clue-bar">
│       └── <div id="suspicion-panel">
│
├── proxy_server.js               (后端代理，需添加游戏端点)
└── ARCHITECTURE_MYSTERY_GAME.md  (本文档)
```

---

## 附录B: 关键设计决策

### 为什么选择"事件包"模式？
1. **成本控制**: 单次LLM调用生成多个输出
2. **一致性**: GM统一控制，角色行为协调
3. **简化逻辑**: 避免复杂的多轮对话管理

### 为什么使用本地存储？
1. **快速MVP**: 无需后端数据库
2. **离线友好**: 无需联网即可继续游戏
3. **成本低**: 不增加服务器负担

### 为什么限制回合和AP？
1. **节奏控制**: 避免游戏无限延长
2. **策略性**: 强制玩家选择重要动作
3. **成本控制**: 限制LLM调用次数

---

**文档版本**: v1.0
**最后更新**: 2026-01-17
**状态**: ✅ 已完成，待执行
