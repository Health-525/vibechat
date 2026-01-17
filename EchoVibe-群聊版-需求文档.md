# EchoVibe 群聊版需求文档

## 📋 项目概述

### 项目名称建议

**主名称选项：**
1. **VibeChat** - 强调氛围和对话的社交平台
2. **GlassChat** - 突出毛玻璃设计风格
3. **EchoHub** - 多个声音汇聚的中心
4. **VibeVerse** - 声音宇宙，多元角色互动
5. **ChatGlass** - 简洁直观，玻璃质感对话平台

**推荐名称：VibeChat** 🎨
- 简短易记（8个字母）
- 体现社交氛围（Vibe = 氛围/感觉）
- 国际化友好
- 品牌延伸性强

### 项目定位
基于现有 EchoVibe 升级的多人群聊社交平台，支持 AI 角色群聊、毛玻璃拟态设计，打造沉浸式语音对话体验。

### 核心价值升级
- 🎭 **群聊互动** - 多角色同时在线，碰撞出精彩对话
- 💎 **极致美学** - 毛玻璃拟态设计，视觉享受
- 🎪 **场景模拟** - 模拟真实群聊场景，增强代入感
- 🎨 **个性定制** - 群组主题、成员头像、气泡样式自定义

---

## 🎨 UI/UX 设计升级方案

### 1. 毛玻璃拟态设计规范

#### 1.1 毛玻璃效果层级系统

**一级毛玻璃（背景层）：**
```css
glass-bg-primary {
    background: rgba(15, 23, 42, 0.6);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.1);
}
```

**二级毛玻璃（卡片层）：**
```css
glass-bg-card {
    background: rgba(30, 41, 59, 0.5);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}
```

**三级毛玻璃（浮层）：**
```css
glass-bg-overlay {
    background: rgba(51, 65, 85, 0.4);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}
```

#### 1.2 配色方案升级

**主色调（渐变）：**
- **Primary Gradient:** `linear-gradient(135deg, #667eea 0%, #764ba2 100%)` - 紫蓝渐变
- **Secondary Gradient:** `linear-gradient(135deg, #f093fb 0%, #f5576c 100%)` - 粉红渐变
- **Accent Gradient:** `linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)` - 青蓝渐变

**毛玻璃效果色板：**
```javascript
const glassColors = {
    glassSurface: 'rgba(255, 255, 255, 0.08)',
    glassBorder: 'rgba(255, 255, 255, 0.12)',
    glassShadow: 'rgba(0, 0, 0, 0.25)',
    glassHighlight: 'rgba(255, 255, 255, 0.15)'
}
```

**背景渐变体系：**
```css
/* 主背景 - 深邃星空 */
background-gradient-deep {
    background:
        radial-gradient(circle at 20% 30%, rgba(102, 126, 234, 0.15) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(118, 75, 162, 0.12) 0%, transparent 50%),
        radial-gradient(circle at 40% 80%, rgba(79, 172, 254, 0.1) 0%, transparent 50%),
        linear-gradient(180deg, #0f172a 0%, #1e1b4b 100%);
}

/* 装饰性光斑 */
ambient-glow {
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(102, 126, 234, 0.2) 0%, transparent 70%);
    filter: blur(80px);
    animation: float 20s ease-in-out infinite;
}
```

#### 1.3 毛玻璃组件设计

**毛玻璃卡片增强版：**
```html
<div class="glass-card-enhanced">
    <!-- 顶部高光 -->
    <div class="glass-highlight-top"></div>
    <!-- 内容 -->
    <div class="glass-content">...</div>
    <!-- 底部反射 -->
    <div class="glass-reflection-bottom"></div>
</div>
```

**毛玻璃按钮：**
```css
glass-button {
    background: linear-gradient(135deg,
        rgba(102, 126, 234, 0.4) 0%,
        rgba(118, 75, 162, 0.4) 100%);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow:
        0 8px 32px rgba(102, 126, 234, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
    transition: all 0.3s ease;
}

glass-button:hover {
    transform: translateY(-2px);
    box-shadow:
        0 12px 40px rgba(102, 126, 234, 0.4),
        inset 0 1px 0 rgba(255, 255, 255, 0.3);
}
```

**毛玻璃输入框：**
```css
glass-input {
    background: rgba(15, 23, 42, 0.6);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 0.3s ease;
}

glass-input:focus {
    border-color: rgba(102, 126, 234, 0.5);
    box-shadow:
        0 0 0 4px rgba(102, 126, 234, 0.1),
        inset 0 0 20px rgba(102, 126, 234, 0.05);
}
```

#### 1.4 动画效果增强

**页面切换动画：**
```css
@keyframes glass-slide-in {
    from {
        opacity: 0;
        transform: translateY(20px) scale(0.95);
        filter: blur(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
        filter: blur(0);
    }
}
```

**悬停光效：**
```css
glass-hover-effect {
    position: relative;
    overflow: hidden;
}

glass-hover-effect::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg,
        transparent,
        rgba(255, 255, 255, 0.1),
        transparent);
    transition: left 0.5s;
}

glass-hover-effect:hover::before {
    left: 100%;
}
```

---

## 💬 群聊系统核心设计

### 2.1 群聊架构

#### 数据模型
```json
{
    "group_id": "group_001",
    "group_name": "办公室吐槽大会",
    "group_avatar": "🏢",
    "group_description": "老板、前女友、兄弟一起来吐槽",
    "created_at": "2025-01-17T10:00:00Z",
    "members": [
        {
            "role_id": "role_001",
            "role_name": "我的老板",
            "role_icon": "👨‍💼",
            "join_time": "2025-01-17T10:00:00Z",
            "mode": "quarrel",
            "is_admin": false
        },
        {
            "role_id": "role_002",
            "role_name": "我的前女友",
            "role_icon": "💔",
            "join_time": "2025-01-17T10:00:00Z",
            "mode": "quarrel",
            "is_admin": false
        }
    ],
    "settings": {
        "auto_response": true,
        "response_order": "random", // random, sequential, round-robin
        "min_response_delay": 1, // 秒
        "max_response_delay": 3, // 秒
        "topic_mode": "free", // free, topic, debate
        "current_topic": null
    },
    "messages": [
        {
            "id": "msg_001",
            "sender_id": "user",
            "sender_name": "我",
            "content": "今天工作真累啊",
            "timestamp": "2025-01-17T10:05:00Z",
            "reply_to": null,
            "reactions": []
        },
        {
            "id": "msg_002",
            "sender_id": "role_001",
            "sender_name": "我的老板",
            "content": "累？你还好意思说累？我每天操心事更多！",
            "timestamp": "2025-01-17T10:05:05Z",
            "reply_to": "msg_001",
            "reactions": [{"emoji": "😂", "count": 2}]
        }
    ],
    "total_messages": 156,
    "last_activity": "2025-01-17T10:30:00Z"
}
```

### 2.2 群聊创建流程

#### 第一步：选择成员
```
界面设计：
┌────────────────────────────────────────┐
│  创建群聊                               │
├────────────────────────────────────────┤
│  群组名称                               │
│  ┌─────────────────────────────────┐  │
│  │ 输入群组名称...                  │  │
│  └─────────────────────────────────┘  │
│                                         │
│  选择成员（至少选择2个）                │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐           │
│  │ 👨‍💼│ │ 💔│ │ 🍺│ │ 🎮│           │
│  │老板│ │前女友│兄弟│ │队友│          │
│  └───┘ └───┘ └───┘ └───┘           │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐           │
│  │ 👨‍🏫│ │ 👵│ │ 🎮│ │ ⚽│           │
│  │老师│ │奶奶│ │游戏│ │足球│          │
│  └───┘ └───┘ └───┘ └───┘           │
│                                         │
│  已选择：3 个角色                       │
│  ┌─────────────────────────────────┐  │
│  │ 下一步：设置群组规则 →           │  │
│  └─────────────────────────────────┘  │
└────────────────────────────────────────┘
```

#### 第二步：配置群组规则
```
界面设计：
┌────────────────────────────────────────┐
│  群组设置                               │
├────────────────────────────────────────┤
│  发言模式                               │
│  ○ 自由讨论 - 所有人可以自由发言        │
│  ○ 主题讨论 - 围绕指定主题讨论          │
│  ○ 辩论模式 - 双方对立观点辩论          │
│                                         │
│  回复顺序                               │
│  ○ 随机回复 - 每次随机选择一人回复      │
│  ○ 依次回复 - 按成员顺序依次回复        │
│  ○ 抢答模式 - 所有人都可以抢着回复      │
│                                         │
│  回复延迟                               │
│  ┌─────────────────────────────────┐  │
│  │ █████░░░░ 1-3 秒                │  │
│  └─────────────────────────────────┘  │
│                                         │
│  特殊设置                               │
│  ☑ 启用消息免打扰                       │
│  ☑ 自动保存对话记录                     │
│  ☐ 允许角色互相@                        │
│                                         │
│  ┌─────────────────────────────────┐  │
│  │ ← 上一步    创建群组             │  │
│  └─────────────────────────────────┘  │
└────────────────────────────────────────┘
```

### 2.3 群聊界面设计

#### 主界面布局
```
┌─────────────────────────────────────────────┐
│  VibeChat                    🔔  ⚙️         │
├──────────┬──────────────────────────────────┤
│          │  ┌─────────────────────────┐    │
│  📊      │  │ 办公室吐槽大会 🏢       │    │
│  群组    │  │ 4 成员 · 156 条消息      │    │
│          │  └─────────────────────────┘    │
│  ┌───┐   │  ┌─────────────────────────────┐│
│  │🏢 │   │  │ 10:05  我                   ││
│  │吐槽│   │  │ 今天工作真累啊 😫          ││
│  │大会│   │  └─────────────────────────────┘│
│  └───┘   │                                   │
│          │  ┌─────────────────────────────┐│
│  ┌───┐   │  │ 10:05  👨‍💼 我的老板         ││
│  │🎮 │   │  │ 累？你还好意思说累？@我      ││
│  │游戏│   │  └─────────────────────────────┘│
│  │群聊│   │  │ 😂 x2                        ││
│  └───┘   │  │ ┌──回复──┐ ┌─转发─┐         ││
│          │  └─────────────────────────────┘│
│  ➕      │                                   │
│  创建    │  ┌─────────────────────────────┐│
│  群组    │  │ 10:06  💔 我的前女友         ││
│          │  │ 就是啊，我前夫更累好吧 🙄    ││
│  📜     │  └─────────────────────────────┘│
│  历史    │                                   │
│          │  ┌─────────────────────────────┐│
│  ⚙️     │  │ 10:06  🍺 我的兄弟           ││
│  设置    │  │ 你们都别吵了，来喝一杯 🍺    ││
│          │  └─────────────────────────────┘│
└──────────┴──────────────────────────────────┘
```

#### 群聊消息气泡设计
```css
/* 用户消息 - 主色渐变 */
message-bubble-user {
    background: linear-gradient(135deg,
        rgba(102, 126, 234, 0.6) 0%,
        rgba(118, 75, 162, 0.6) 100%);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
    border-radius: 18px 18px 4px 18px;
}

/* 角色消息 - 毛玻璃卡片 */
message-bubble-role {
    background: rgba(30, 41, 59, 0.5);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    border-radius: 18px 18px 18px 4px;
}

/* 系统消息 - 半透明提示 */
message-bubble-system {
    background: rgba(102, 126, 234, 0.15);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(102, 126, 234, 0.2);
    border-radius: 12px;
}
```

#### 群聊输入区域
```
┌────────────────────────────────────────┐
│  📎  🎤  😊                             │
│  ┌──────────────────────────────────┐  │
│  │ @所有人 输入消息...               │  │
│  └──────────────────────────────────┘  │
│  ┌─────┐ ┌──────┐ ┌──────┐           │
│  │发送 │ │表情  │ │更多   │           │
│  └─────┘ └──────┘ └──────┘           │
└────────────────────────────────────────┘
```

### 2.4 群聊功能清单

#### 基础功能
- [x] 创建群组（2-8个角色）
- [x] 添加/移除群组成员
- [x] 群组名称和头像设置
- [x] 群组描述编辑

#### 对话功能
- [x] 用户发言
- [x] AI 角色自动回复
- [x] @提及功能（@特定角色）
- [x] 消息表情回复
- [x] 消息引用回复
- [x] 消息转发

#### 回复模式
- [x] 自由讨论模式
- [x] 主题讨论模式
- [x] 辩论模式（正反方）

#### 智能功能
- [x] AI 上下文共享（所有角色看到完整对话）
- [x] 个性化回复（基于角色人设）
- [x] 情感计算（判断情绪并相应回复）
- [x] 话题引导（当对话冷场时自动引入新话题）

#### 语音功能
- [x] 每个角色独立语音
- [x] 语音播放顺序控制
- [x] 音量和语速调节
- [x] 语音暂停/继续

### 2.5 AI 对话逻辑设计

#### 上下文管理
```javascript
// 群聊上下文结构
const GroupChatContext = {
    groupId: 'group_001',
    members: ['role_001', 'role_002', 'role_003'],
    conversationHistory: [
        // 最近的 N 条消息（避免超过 token 限制）
        { role: 'user', content: '...', timestamp: '...' },
        { role: 'role_001', name: '我的老板', content: '...' },
        { role: 'role_002', name: '我的前女友', content: '...' }
    ],
    memberStates: {
        'role_001': {
            currentMood: 'angry',
            lastSpeakTime: '2025-01-17T10:05:00Z',
            topics: ['工作', '压力']
        }
    }
};
```

#### 角色选择算法
```javascript
// 根据模式选择下一个发言的角色
function selectNextSpeaker(group, mode, lastSpeaker) {
    const availableMembers = group.members.filter(m => m.id !== lastSpeaker);

    switch(mode) {
        case 'random':
            return availableMembers[Math.floor(Math.random() * availableMembers.length)];

        case 'sequential':
            const lastIndex = group.members.findIndex(m => m.id === lastSpeaker);
            const nextIndex = (lastIndex + 1) % group.members.length;
            return group.members[nextIndex];

        case 'round-robin':
            // 未发言的优先
            const notSpoken = availableMembers.filter(m =>
                !group.recentSpeakers.includes(m.id)
            );
            return notSpoken.length > 0
                ? notSpoken[Math.floor(Math.random() * notSpoken.length)]
                : availableMembers[Math.floor(Math.random() * availableMembers.length)];

        default:
            return availableMembers[Math.floor(Math.random() * availableMembers.length)];
    }
}
```

#### AI Prompt 构建
```javascript
// 为群聊构建 AI 提示词
function buildGroupChatPrompt(member, context, lastMessage) {
    return `
你现在是 ${member.name}，正在一个群聊中。

【角色设定】
${member.config[member.mode].prompt}
语气：${member.config[member.mode].tone}

【群聊场景】
群组名称：${context.groupName}
群组成员：${context.members.map(m => m.name).join('、')}
当前话题：${context.currentTopic || '自由讨论'}

【对话历史】
${formatConversationHistory(context.conversationHistory)}

【最后一条消息】
${lastMessage.senderName}: ${lastMessage.content}

【回复要求】
1. 保持你的角色人设
2. 回复要符合群聊氛围
3. 可以@其他成员或回复特定消息
4. 长度控制在 50 字以内
5. 如果你对这个话题不感兴趣，可以转移话题

请生成你的回复：
`.trim();
}
```

### 2.6 群聊场景预设

#### 预设群组模板
```javascript
const GroupTemplates = [
    {
        id: 'template_001',
        name: '职场吐槽大会',
        icon: '🏢',
        description: '老板、同事一起吐槽工作中的奇葩事',
        members: ['role_001', 'role_003'], // 老板 + 兄弟
        mode: 'quarrel',
        settings: {
            response_order: 'random',
            topic_mode: 'free'
        }
    },
    {
        id: 'template_002',
        name: '情感诊疗室',
        icon: '💔',
        description: '前女友、闺蜜分析你的情感问题',
        members: ['role_002'], // 前女友
        mode: 'cool',
        settings: {
            response_order: 'sequential',
            topic_mode: 'topic'
        }
    },
    {
        id: 'template_003',
        name: '游戏开黑群',
        icon: '🎮',
        description: '和队友一起讨论游戏战术',
        members: ['role_004'], // 队友
        mode: 'quarrel',
        settings: {
            response_order: 'random',
            topic_mode: 'free'
        }
    },
    {
        id: 'template_004',
        name: '全员大乱斗',
        icon: '⚔️',
        description: '所有角色齐聚一堂，激烈辩论',
        members: ['role_001', 'role_002', 'role_003', 'role_004'], // 全员
        mode: 'quarrel',
        settings: {
            response_order: 'round-robin',
            topic_mode: 'debate'
        }
    }
];
```

### 2.7 群聊高级功能

#### 消息操作
```javascript
// 消息操作菜单
const MessageActions = {
    reply: '回复',
    quote: '引用',
    forward: '转发',
    copy: '复制',
    delete: '删除',
    pin: '置顶',
    bookmark: '收藏',
    report: '举报'
};
```

#### 群组管理
```javascript
// 群组管理功能
const GroupManagement = {
    transferOwnership: '转让群主',
    appointAdmin: '设置管理员',
    muteMember: '禁言成员',
    kickMember: '移除成员',
    dissolveGroup: '解散群组',
    exportChat: '导出聊天记录',
    clearHistory: '清空聊天记录'
};
```

#### 群组统计
```javascript
// 群组数据统计
const GroupStatistics = {
    totalMessages: '总消息数',
    activeMembers: '活跃成员',
    mostActiveDay: '最活跃日期',
    peakHour: '高峰时段',
    topEmojis: '热门表情',
    wordCloud: '词云分析'
};
```

---

## 🏗️ 技术架构升级

### 3.1 路由设计更新

```
#home                    # 首页（角色广场）
#chat/:roleId            # 单聊页面
#group/:groupId          # 群聊页面 ⭐ NEW
#create-group            # 创建群组 ⭐ NEW
#group-info/:groupId     # 群组设置 ⭐ NEW
#history                 # 历史记录
#settings                # 设置页面
#profile                 # 个人中心
```

### 3.2 数据模型扩展

#### 群组数据结构
```javascript
// groups 数组存储在 LocalStorage
const groups = [
    {
        id: 'group_001',
        name: '办公室吐槽大会',
        icon: '🏢',
        description: '老板、前女友、兄弟一起来吐槽',
        createdAt: '2025-01-17T10:00:00Z',
        createdBy: 'user',
        members: [...],
        messages: [...],
        settings: {...},
        statistics: {...}
    }
];
```

#### 更新后的状态管理
```javascript
const AppState = {
    currentView: 'home',
    currentRole: null,           // 单聊角色
    currentGroup: null,          // ⭐ 当前群组
    chatMode: 'quarrel',         // 单聊模式
    groupMode: 'free',           // ⭐ 群聊模式
    chatHistory: [],
    groupChatHistory: {},        // ⭐ 群聊历史 {groupId: []}
    settings: {}
};
```

### 3.3 新增视图

#### 群聊视图 (#group/:groupId)
```html
<div id="group-view" class="view hidden">
    <!-- 群聊信息头部 -->
    <div class="group-header">
        <div class="group-info">
            <span class="group-icon">🏢</span>
            <h2 class="group-name">办公室吐槽大会</h2>
            <span class="member-count">4 成员</span>
        </div>
        <div class="group-actions">
            <button>群组设置</button>
            <button>邀请成员</button>
        </div>
    </div>

    <!-- 成员列表（可折叠） -->
    <div class="members-sidebar">
        <!-- 成员头像列表 -->
    </div>

    <!-- 消息区域 -->
    <div class="group-messages">
        <!-- 群聊消息 -->
    </div>

    <!-- 输入区域 -->
    <div class="group-input">
        <!-- 支持多选@、表情等 -->
    </div>
</div>
```

#### 创建群组视图 (#create-group)
```html
<div id="create-group-view" class="view hidden">
    <!-- 第一步：选择成员 -->
    <!-- 第二步：配置规则 -->
    <!-- 第三步：确认创建 -->
</div>
```

### 3.4 核心算法实现

#### 群聊消息发送流程
```javascript
async function sendGroupMessage(groupId, content, mentionedRoles = []) {
    const group = DataManager.groups.find(g => g.id === groupId);

    // 1. 添加用户消息
    const userMessage = {
        id: 'msg_' + Date.now(),
        sender_id: 'user',
        sender_name: '我',
        content: content,
        timestamp: new Date().toISOString(),
        mentioned_roles: mentionedRoles
    };

    group.messages.push(userMessage);
    GroupChatUI.renderMessage(userMessage);

    // 2. 根据@提及或随机选择回复角色
    const responders = mentionedRoles.length > 0
        ? mentionedRoles
        : [selectNextSpeaker(group, group.settings.response_order)];

    // 3. 依次触发 AI 回复
    for (const roleId of responders) {
        const delay = random(
            group.settings.min_response_delay * 1000,
            group.settings.max_response_delay * 1000
        );

        setTimeout(async () => {
            await triggerAIResponse(group, roleId, content);
        }, delay);
    }

    // 4. 保存到 LocalStorage
    DataManager.saveGroupData(group);
}
```

#### AI 响应触发
```javascript
async function triggerAIResponse(group, roleId, userMessage) {
    const member = group.members.find(m => m.role_id === roleId);
    const context = buildGroupChatContext(group, member, userMessage);

    // 调用 Qwen API
    const aiResponse = await API.callQwen(context.messages);

    // 添加到群聊
    const aiMessage = {
        id: 'msg_' + Date.now(),
        sender_id: roleId,
        sender_name: member.role_name,
        content: aiResponse,
        timestamp: new Date().toISOString()
    };

    group.messages.push(aiMessage);

    // 调用 TTS
    const audioUrl = await API.callMinimaxTTS(
        aiResponse,
        member.voice_id
    );

    // 渲染消息并播放语音
    GroupChatUI.renderMessage(aiMessage, audioUrl);
    GroupChatUI.playAudio(audioUrl);

    DataManager.saveGroupData(group);
}
```

---

## 📱 UI/UX 细节设计

### 4.1 毛玻璃特效组件库

#### 毛玻璃卡片增强版
```css
.glass-card-premium {
    background: rgba(30, 41, 59, 0.4);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    border-left: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow:
        0 8px 32px rgba(0, 0, 0, 0.2),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
    position: relative;
    overflow: hidden;
}

/* 顶部高光效果 */
.glass-card-premium::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.08) 0%,
        transparent 100%
    );
    pointer-events: none;
}

/* 底部反射效果 */
.glass-card-premium::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 30%;
    background: linear-gradient(
        0deg,
        rgba(0, 0, 0, 0.1) 0%,
        transparent 100%
    );
    pointer-events: none;
}
```

#### 毛玻璃按钮变体
```css
/* 主按钮 */
.glass-button-primary {
    background: linear-gradient(135deg,
        rgba(102, 126, 234, 0.5) 0%,
        rgba(118, 75, 162, 0.5) 100%);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow:
        0 8px 32px rgba(102, 126, 234, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
    color: white;
}

/* 次按钮 */
.glass-button-secondary {
    background: rgba(30, 41, 59, 0.5);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow:
        0 4px 16px rgba(0, 0, 0, 0.15),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.8);
}

/* 危险按钮 */
.glass-button-danger {
    background: linear-gradient(135deg,
        rgba(239, 68, 68, 0.4) 0%,
        rgba(220, 38, 38, 0.4) 100%);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(239, 68, 68, 0.3);
    box-shadow:
        0 8px 32px rgba(239, 68, 68, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
    color: #fca5a5;
}
```

#### 毛玻璃输入框变体
```css
/* 标准输入框 */
.glass-input {
    background: rgba(15, 23, 42, 0.6);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: white;
    transition: all 0.3s ease;
}

.glass-input:focus {
    border-color: rgba(102, 126, 234, 0.5);
    box-shadow:
        0 0 0 4px rgba(102, 126, 234, 0.1),
        inset 0 0 20px rgba(102, 126, 234, 0.05);
    background: rgba(15, 23, 42, 0.7);
}

/* 搜索框 */
.glass-input-search {
    background: rgba(30, 41, 59, 0.5);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 24px;
    padding-left: 48px; /* 为搜索图标留空间 */
}

.glass-input-search::before {
    content: '🔍';
    position: absolute;
    left: 16px;
    top: 50%;
    transform: translateY(-50%);
    opacity: 0.5;
}
```

### 4.2 群聊界面毛玻璃设计

#### 群聊头部
```css
.group-header-glass {
    background: rgba(15, 23, 42, 0.7);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}
```

#### 成员侧边栏
```css
.members-sidebar-glass {
    background: rgba(30, 41, 59, 0.3);
    backdrop-filter: blur(16px);
    border-right: 1px solid rgba(255, 255, 255, 0.08);
}

.member-item {
    background: rgba(51, 65, 85, 0.3);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    transition: all 0.3s ease;
}

.member-item:hover {
    background: rgba(51, 65, 85, 0.5);
    border-color: rgba(102, 126, 234, 0.3);
    transform: translateX(4px);
}
```

#### 消息气泡毛玻璃效果
```css
/* 用户消息 - 渐变毛玻璃 */
.message-bubble-user {
    background: linear-gradient(135deg,
        rgba(102, 126, 234, 0.7) 0%,
        rgba(118, 75, 162, 0.7) 100%);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.25);
    border-top: 1px solid rgba(255, 255, 255, 0.3);
    border-left: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow:
        0 8px 24px rgba(102, 126, 234, 0.4),
        inset 0 1px 0 rgba(255, 255, 255, 0.2);
    border-radius: 20px 20px 4px 20px;
    position: relative;
    overflow: hidden;
}

/* 顶部高光 */
.message-bubble-user::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.15) 0%,
        transparent 100%
    );
    pointer-events: none;
}

/* 角色消息 - 纯净毛玻璃 */
.message-bubble-role {
    background: rgba(30, 41, 59, 0.6);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow:
        0 4px 16px rgba(0, 0, 0, 0.15),
        inset 0 1px 0 rgba(255, 255, 255, 0.1);
    border-radius: 20px 20px 20px 4px;
}

/* 系统消息 - 半透明提示 */
.message-bubble-system {
    background: rgba(102, 126, 234, 0.15);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(102, 126, 234, 0.25);
    box-shadow: 0 2px 8px rgba(102, 126, 234, 0.15);
    border-radius: 12px;
}
```

#### 输入区域毛玻璃设计
```css
.input-area-glass {
    background: rgba(15, 23, 42, 0.8);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.2);
}

.glass-textarea {
    background: rgba(30, 41, 59, 0.5);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 16px;
    resize: none;
}

.glass-textarea:focus {
    background: rgba(30, 41, 59, 0.7);
    border-color: rgba(102, 126, 234, 0.4);
    box-shadow:
        0 0 0 4px rgba(102, 126, 234, 0.1),
        inset 0 0 16px rgba(102, 126, 234, 0.05);
}
```

### 4.3 动画效果增强

#### 页面切换动画
```css
@keyframes page-transition-in {
    from {
        opacity: 0;
        transform: translateY(30px) scale(0.95);
        filter: blur(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
        filter: blur(0);
    }
}

@keyframes page-transition-out {
    from {
        opacity: 1;
        transform: translateY(0) scale(1);
        filter: blur(0);
    }
    to {
        opacity: 0;
        transform: translateY(-30px) scale(0.95);
        filter: blur(20px);
    }
}

.view-enter {
    animation: page-transition-in 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.view-exit {
    animation: page-transition-out 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

#### 消息出现动画
```css
@keyframes message-appear {
    from {
        opacity: 0;
        transform: translateY(20px) scale(0.9);
        filter: blur(8px);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
        filter: blur(0);
    }
}

.message-enter {
    animation: message-appear 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

#### 按钮悬停光效
```css
@keyframes button-shine {
    0% {
        left: -100%;
    }
    100% {
        left: 200%;
    }
}

.glass-button::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 50%;
    height: 100%;
    background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.3),
        transparent
    );
    transform: skewX(-20deg);
    transition: none;
}

.glass-button:hover::after {
    animation: button-shine 0.6s ease;
}
```

---

## 📊 数据持久化更新

### 5.1 LocalStorage 数据结构

```javascript
// 完整的 LocalStorage 结构
const StorageSchema = {
    'vibechat_roles': [...],           // 角色列表
    'vibechat_groups': [...],          // ⭐ 群组列表
    'vibechat_sessions': [...],        // 单聊会话
    'vibechat_settings': {...},        // 设置
    'vibechat_statistics': {           // ⭐ 统计数据
        total_messages: 1250,
        group_chats: 45,
        private_chats: 1205,
        most_active_group: 'group_001',
        most_active_role: 'role_001',
        active_days: 30
    }
};
```

### 5.2 群组数据管理

```javascript
// 群组数据管理器
const GroupManager = {
    // 创建群组
    createGroup(groupData) {
        const group = {
            id: 'group_' + Date.now(),
            ...groupData,
            createdAt: new Date().toISOString(),
            messages: [],
            statistics: this.initStatistics()
        };

        DataManager.groups.push(group);
        DataManager.saveToStorage();
        return group;
    },

    // 添加消息到群组
    addMessage(groupId, message) {
        const group = this.getGroup(groupId);
        if (!group) return;

        group.messages.push(message);
        group.statistics.totalMessages++;
        group.lastActivity = new Date().toISOString();

        DataManager.saveToStorage();
    },

    // 获取群组
    getGroup(groupId) {
        return DataManager.groups.find(g => g.id === groupId);
    },

    // 删除群组
    deleteGroup(groupId) {
        DataManager.groups = DataManager.groups.filter(g => g.id !== groupId);
        DataManager.saveToStorage();
    },

    // 导出群聊记录
    exportGroupChat(groupId) {
        const group = this.getGroup(groupId);
        if (!group) return;

        let markdown = `# ${group.name}\n\n`;
        markdown += `**创建时间:** ${new Date(group.createdAt).toLocaleString('zh-CN')}\n`;
        markdown += `**成员:** ${group.members.map(m => m.role_name).join('、')}\n\n`;
        markdown += `---\n\n`;

        group.messages.forEach(msg => {
            const time = new Date(msg.timestamp).toLocaleTimeString('zh-CN');
            markdown += `**[${time}] ${msg.sender_name}:** ${msg.content}\n\n`;
        });

        return markdown;
    }
};
```

---

## 🎯 实施计划

### 第一阶段：毛玻璃设计升级（1-2天）
- [ ] 更新全局配色方案（紫蓝渐变主题）
- [ ] 实现三级毛玻璃效果系统
- [ ] 优化背景渐变和光斑效果
- [ ] 升级所有组件的毛玻璃样式
- [ ] 添加页面切换动画
- [ ] 优化按钮、输入框的交互效果

### 第二阶段：群聊基础功能（3-4天）
- [ ] 创建群组数据模型
- [ ] 实现群组创建流程（选择成员、配置规则）
- [ ] 开发群聊主界面
- [ ] 实现消息发送和显示
- [ ] 实现多角色 AI 回复逻辑
- [ ] 添加语音播放功能

### 第三阶段：群聊高级功能（2-3天）
- [ ] 实现@提及功能
- [ ] 添加消息回复和引用
- [ ] 实现多种回复模式（随机、顺序、抢答）
- [ ] 添加群组管理功能（邀请、移除成员）
- [ ] 实现群组设置页面
- [ ] 添加群组统计功能

### 第四阶段：优化与测试（1-2天）
- [ ] 性能优化（消息渲染、AI 响应速度）
- [ ] 用户体验优化（动画、交互反馈）
- [ ] 响应式适配
- [ ] 功能测试
- [ ] Bug 修复

**总预计时间：7-11天**

---

## 🎨 视觉设计参考

### 设计风格关键词
- **Glassmorphism** - 毛玻璃拟态
- **Neumorphism** - 新拟态元素
- **Gradient** - 渐变色彩
- **Blur** - 模糊效果
- **Transparency** - 透明层次
- **Elevation** - 深度感

### 配色灵感
```
主色调：
- 紫蓝渐变：#667eea → #764ba2
- 粉红渐变：#f093fb → #f5576c
- 青蓝渐变：#4facfe → #00f2fe

辅助色：
- 背景深色：#0f172a → #1e1b4b
- 毛玻璃表面：rgba(255, 255, 255, 0.08)
- 毛玻璃边框：rgba(255, 255, 255, 0.12)
- 高光效果：rgba(255, 255, 255, 0.2)
```

### 设计资源参考
- **Apple macOS Big Sur** - 毛玻璃效果
- **iOS 15** - 半透明设计
- **Windows 11** - Fluent Design System
- **Dribbble Glassmorphism** - 社区设计案例

---

## ✅ 验收标准

### 功能验收
- [ ] 群聊系统完整可用（创建、发言、AI回复）
- [ ] 毛玻璃效果在所有页面一致
- [ ] 所有动画流畅自然
- [ ] 语音播放正常（多角色独立语音）
- [ ] 数据持久化正确保存和加载
- [ ] 响应式布局适配各种屏幕

### 性能验收
- [ ] 首屏加载时间 < 2秒
- [ ] 页面切换 < 300ms
- [ ] 消息渲染 < 100ms
- [ ] AI 响应时间 < 3秒（含TTS）
- [ ] 内存占用 < 600MB（群聊场景）

### 视觉验收
- [ ] 毛玻璃效果清晰且美观
- [ ] 渐变配色和谐统一
- [ ] 所有交互动画流畅
- [ ] 无视觉错位或闪烁
- [ ] 多浏览器兼容性良好

---

## 🚀 后续扩展方向

### 短期（1-2个月）
- 添加更多群聊模式（角色扮演、情景模拟）
- 实现群组语音房间（实时语音聊天）
- 添加群组活动功能（投票、游戏）
- 优化 AI 对话质量（更智能的上下文理解）

### 中期（3-6个月）
- 多语言支持
- 云端同步（群组和消息）
- 社区功能（分享群组模板）
- 移动端原生应用

### 长期（6个月+）
- AI 角色自主学习和进化
- 群组语音克隆（训练专属声音）
- 企业版功能（团队协作）
- API 开放平台

---

## 📞 项目信息

**文档版本：** v2.0 - 群聊版
**创建日期：** 2025-01-17
**最后更新：** 2025-01-17
**项目名称：** VibeChat（推荐）

---

**请您审核以上需求文档，确认无误后我们即可开始实施！** ✨
