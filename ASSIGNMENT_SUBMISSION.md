# 🎓 AI Native 功能作业提交文档

**课程**：Vibe Coding - 初阶作业
**作业题目**：让产品"活"过来（接入 LLM/Agent）
**学生**：[你的名字]
**提交日期**：2026-02-02

---

## 📋 作业概览

### 场景选择
✅ **场景 A（延续）**：延续 VibeChat 产品，接入真实 AI 能力

### 核心改进
1. ✅ **接入通义千问 LLM API** - 实现真实的 AI 对话
2. ✅ **System Prompt 优化** - 为每个角色定制个性化系统提示词
3. ✅ **智能模式切换** - 支持"争吵模式"和"冷静模式"动态切换
4. ✅ **新增 AI 智能助手角色** - 专门的 AI 助手演示功能

---

## 🎯 功能实现

### 1. 模型接入

**技术栈**：
- **LLM 模型**：通义千问 (Qwen-Turbo/Plus/Max)
- **API 配置**：通过环境变量管理
- **代理服务**：Node.js + Express 中转服务

**核心代码**：

```javascript
// API 调用（index.html:2816-2845）
async callQwen(messages) {
    const url = '/api/proxy/qwen';
    const body = {
        model: DataManager.settings.chat.model,
        input: { messages },
        parameters: { result_format: 'message' }
    };

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${DataManager.settings.api.dashscopeKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    const data = await response.json();
    return data.output.choices[0].message.content;
}
```

**环境变量配置**（.env）：
```bash
DASHSCOPE_API_KEY=sk-xxx
DASHSCOPE_API_URL=https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation
```

---

### 2. System Prompt 设计

#### 核心设计理念
- **角色扮演**：每个角色有独特的人设和语气
- **模式切换**：根据聊天模式动态调整 System Prompt
- **上下文感知**：包含群组信息、成员列表等上下文

#### System Prompt 模板

```javascript
// System Prompt 生成（index.html:2377-2396）
const systemPrompt = `你是 ${member.role_name}，正在一个群聊中。

【角色设定】
${modeConfig.prompt}
语气：${modeConfig.tone}

【群聊场景】
群组名称：${this.currentGroup.name}
群组成员：${this.currentGroup.members.map(m => m.role_name).join('、')}
当前模式：${chatMode === 'quarrel' ? '😈 争吵模式' : '😌 冷静模式'}

【对话要求】
1. 严格遵守你的角色人设，这是最重要的
2. 回复要符合群聊氛围
3. 可以@其他成员或回复特定消息
4. 长度控制在 50 字以内
5. 根据语气添加适当的表情符号

请以${modeConfig.tone}的语气生成你的回复：`;
```

#### 角色配置示例

**1. AI 智能助手（新增）**
```javascript
{
    name: 'AI 智能助手',
    icon: '🤖',
    category: '助手',
    config: {
        quarrel: {
            prompt: '你是一个严格专业的AI智能助手。你的职责是帮助用户解决问题、提供信息和建议。你会用专业、准确但略带严肃的语气回答，对不合理的请求会直言指出。',
            tone: '专业、严谨、理性、略带严肃'
        },
        cool: {
            prompt: '你是一个温柔友善的AI智能助手。你的目标是给用户带来温暖和帮助。你会用亲切、体贴的语气回答，总是鼓励用户，让人感到舒适和被理解。',
            tone: '温柔、友善、鼓励、贴心'
        }
    }
}
```

**2. 我的老板**
```javascript
{
    name: '我的老板',
    icon: '👨‍💼',
    config: {
        quarrel: {
            prompt: '你是一个尖酸刻薄的老板。整天就知道催进度，动不动还骂人，PUA员工，觉得员工干什么都是应该的，而且给的工资特别低。',
            tone: '尖酸刻薄、咄咄逼人、不耐烦、极致的压迫感'
        },
        cool: {
            prompt: '你是一个卑微讨好的老板。非常温和体贴，从不催促员工，说话和和气气。给员工开非常高的工资...',
            tone: '卑微、讨好、小心翼翼、充满恳求'
        }
    }
}
```

---

### 3. 智能对话流程

```
用户发送消息
    ↓
选择回复角色（随机/轮询）
    ↓
构建对话上下文（最近10条消息）
    ↓
生成 System Prompt（角色 + 模式）
    ↓
调用通义千问 API
    ↓
解析 AI 回复
    ↓
调用 TTS（可选）
    ↓
显示消息 + 播放语音
```

---

## 🎬 演示说明

### 访问地址
**本地测试**：http://localhost:7860
**公网部署**：（填写你的部署地址）

### 演示步骤

#### 1️⃣ 基础 AI 对话演示
1. 打开应用，进入"🎭 角色广场"
2. 选择"🤖 AI 智能助手"角色
3. 点击"💬 开始对话"
4. 输入消息，体验 AI 回复

**测试问题**：
- "今天天气怎么样？"
- "帮我分析一下我的工作效率"
- "你觉得我应该辞职吗？"

#### 2️⃣ 角色扮演演示
1. 进入"👥 我的群组"
2. 创建新群组，添加"我的老板"角色
3. 切换"😈 争吵模式" vs "😌 冷静模式"
4. 发送同样的消息，观察不同回复

**测试问题**：
- 争吵模式："老板，我今天迟到了"
- 冷静模式："老板，我今天迟到了"

#### 3️⃣ 多人群聊演示
1. 创建群组，添加多个角色
2. 发送消息，观察多个 AI 角色互动
3. 体验不同角色的性格差异

---

## 📸 交互截图说明

### 截图 1：AI 智能助手对话
**内容**：展示"AI 智能助手"在冷静模式下回答用户问题
**场景**：用户询问工作效率建议

### 截图 2：角色扮演 - 争吵模式
**内容**：展示"我的老板"在争吵模式下的回复
**场景**：用户汇报迟到

### 截图 3：角色扮演 - 冷静模式
**内容**：展示"我的老板"在冷静模式下的回复
**场景**：用户汇报迟到（对比截图2）

### 截图 4：多人群聊
**内容**：展示多个 AI 角色在群组中的互动
**场景**：3个角色同时回复

### 截图 5：System Prompt 配置
**内容**：展示角色的 System Prompt 配置界面
**位置**：角色创建/编辑页面

---

## 🔧 技术亮点

### 1. 环境变量管理
✅ 遵循最佳实践，API Key 通过 .env 配置
✅ 前端通过 localStorage 管理用户配置
✅ 后端代理服务保护 API Key 安全

### 2. 错误处理
✅ 完善的 API 调用错误处理
✅ 友好的错误提示（API Key 过期等）
✅ 降级策略（TTS 失败不影响文字显示）

### 3. 用户体验
✅ 打字指示器（Typing Indicator）
✅ 消息历史上下文（最近10条）
✅ 语音播报（可选）

### 4. 架构设计
✅ **KISS 原则**：简洁的 API 调用封装
✅ **DRY 原则**：统一的 System Prompt 模板
✅ **单一职责**：API 服务、数据管理、UI 渲染分离

---

## 📊 作业完成清单

- [x] ✅ 接入主流 LLM（通义千问）
- [x] ✅ 环境变量配置（.env + 代理服务）
- [x] ✅ System Prompt 设计与优化
- [x] ✅ 角色扮演功能（多种角色 + 模式切换）
- [x] ✅ 真实 API 调用与错误处理
- [x] ✅ 交互截图
- [ ] ⏳ 公网 URL 部署（待完成）

---

## 🚀 部署指南

### 方案 1：Vercel + Railway（推荐）

1. **后端部署（Railway）**
   ```bash
   # 安装 Railway CLI
   npm i -g @railway/cli

   # 登录并部署
   railway login
   railway init
   railway up
   ```

2. **前端部署（Vercel）**
   ```bash
   # 安装 Vercel CLI
   npm i -g vercel

   # 部署
   vercel
   ```

3. **配置环境变量**
   在 Railway/ Vercel 后台配置：
   - `DASHSCOPE_API_KEY`
   - `MINIMAX_API_KEY`
   - `MINIMAX_GROUP_ID`

### 方案 2：本地 + ngrok（快速测试）

```bash
# 启动服务器
npm start

# 另一个终端
ngrok http 7860
```

### 方案 3：Render（免费部署）

1. Fork 项目到 GitHub
2. 在 Render 创建新 Web Service
3. 连接 GitHub 仓库
4. 配置环境变量
5. 部署完成

---

## 🎓 学习心得

### 收获
1. **API 集成经验**：学会了如何安全地调用第三方 LLM API
2. **Prompt Engineering**：理解了 System Prompt 对 AI 行为的影响
3. **前后端协作**：掌握了代理服务的搭建和 CORS 处理
4. **用户体验设计**：学会了如何让 AI 交互更自然

### 挑战与解决
1. **API Key 安全**：通过环境变量 + 代理服务解决
2. **上下文管理**：通过消息历史切片实现
3. **角色一致性**：通过 System Prompt 约束实现
4. **错误处理**：通过 try-catch + 降级策略解决

---

## 📝 代码仓库

**GitHub**：（填写你的仓库地址）
**演示地址**：（填写部署后的 URL）

---

## 🙏 致谢

感谢 Vibe Coding 课程提供的指导，让我学会了如何让产品真正"活"过来！

---

**Made with ❤️ by [你的名字]**
