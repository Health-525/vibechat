# VibeChat 所需API清单

## 📋 概述

VibeChat 共需要 **2个API服务**，分为**必需**和**可选**。

---

## ✅ 必需API（2个）

### 1. 通义千问 API (DashScope)

**用途**：AI对话、角色聊天、剧本杀游戏中的NPC对话

**服务商**：阿里云

**获取地址**：https://dashscope.aliyuncs.com/

**费用**：
- 免费额度：有（具体查看官网）
- 付费方式：按调用次数计费

**获取步骤**：
1. 访问 [阿里云DashScope控制台](https://dashscope.aliyuncs.com/)
2. 登录/注册阿里云账号
3. 进入"API-KEY管理"
4. 点击"创建新的API-KEY"
5. 复制API Key（格式：`sk-xxxxx...`）

**配置位置**：
```env
DASHSCOPE_API_KEY=sk-your-key-here
```

**官方文档**：https://help.aliyun.com/zh/dashscope/

---

### 2. MiniMax API

**用途**：
- 文字转语音（TTS）
- 声音克隆
- 语音合成

**服务商**：MiniMax

**获取地址**：https://www.minimaxi.com/

**费用**：
- 免费额度：有
- 付费方式：按调用量计费

**获取步骤**：
1. 访问 [MiniMax官网](https://www.minimaxi.com/)
2. 注册/登录账号
3. 进入"开发者中心"
4. 获取以下信息：
   - **API Key**（格式：`eyJhbGci...`）
   - **Group ID**（格式：`1234567890...`）

**配置位置**：
```env
MINIMAX_API_KEY=your-api-key-here
MINIMAX_GROUP_ID=your-group-id-here
```

**官方文档**：https://www.minimaxi.com/document/

---

## 🔄 可选API（0个）

目前VibeChat没有可选API，所有功能都基于上述2个API。

---

## 💰 费用估算

### 通义千问（DashScope）

**模型**：qwen-turbo（默认）

**定价**（2026年1月）：
- 输入：¥0.008/千tokens
- 输出：¥0.02/千tokens

**估算**：
- 日常聊天：每月约 ¥10-50
- 重度使用：每月约 ¥50-200

### MiniMax

**服务**：TTS + 声音克隆

**定价**：
- TTS：按字符计费
- 声音克隆：按次数计费

**估算**：
- 偶尔使用：每月约 ¥5-20
- 重度使用：每月约 ¥20-100

**总计估算**：
- 轻度用户：¥15-70/月
- 重度用户：¥70-300/月

---

## 🎯 各功能需要的API

| 功能 | 需要的API | 是否必需 |
|------|----------|---------|
| **AI对话** | 通义千问 | ✅ 必需 |
| **群组聊天** | 通义千问 | ✅ 必需 |
| **剧本杀游戏** | 通义千问 | ✅ 必需 |
| **文字转语音** | MiniMax | ❌ 可选 |
| **声音克隆** | MiniMax | ❌ 可选 |

---

## 🚀 快速获取指南

### 5分钟快速配置

#### 第一步：获取通义千问API（2分钟）

1. 打开：https://dashscope.aliyuncs.com/
2. 使用支付宝/阿里云账号登录
3. 点击右上角"API-KEY管理"
4. 点击"创建API-KEY"
5. 复制Key（保存好，只显示一次）

#### 第二步：获取MiniMax API（3分钟）

1. 打开：https://www.minimaxi.com/
2. 注册账号（手机号注册）
3. 登录后进入"开发者中心"
4. 在左侧菜单找到"API密钥"
5. 复制API Key
6. 在"用户组ID"中复制Group ID

#### 第三步：配置到VibeChat

编辑 `.env` 文件：
```env
DASHSCOPE_API_KEY=你的通义千问key
MINIMAX_API_KEY=你的MiniMax key
MINIMAX_GROUP_ID=你的MiniMax group id
```

#### 第四步：启动测试

```bash
npm start
```

---

## ⚠️ 注意事项

### API密钥安全

1. **不要公开**：API密钥等同于您的账号密码
2. **不要分享**：即使给朋友也不行
3. **定期更换**：建议每3个月更换一次
4. **监控使用**：定期检查账单和调用量

### 配额管理

1. **设置限额**：在API控制台设置每日最大调用量
2. **账单提醒**：开启超额提醒
3. **用量监控**：定期查看使用统计

### 故障排查

**问题1：401 Unauthorized**
- 原因：API密钥错误或过期
- 解决：检查密钥是否正确，重新生成

**问题2：403 Forbidden**
- 原因：API配额用尽
- 解决：充值或等待配额重置

**问题3：429 Too Many Requests**
- 原因：调用频率过高
- 解决：降低调用频率或升级套餐

---

## 📚 API文档链接

### 通义千问
- 官网：https://dashscope.aliyuncs.com/
- 文档：https://help.aliyun.com/zh/dashscope/
- 定价：https://help.aliyun.com/zh/dashscope/pricing/

### MiniMax
- 官网：https://www.minimaxi.com/
- 文档：https://www.minimaxi.com/document/
- 定价：https://www.minimaxi.com/pricing

---

## 🎓 新手建议

### 如果您是第一次使用API

1. **先注册免费账号**
   - 通义千问：有免费额度
   - MiniMax：有免费额度

2. **从小额度开始**
   - 不要立即充值大量金额
   - 先测试免费额度是否够用

3. **设置自动扣费提醒**
   - 在账号中设置余额提醒
   - 避免意外超额

4. **保存好API密钥**
   - 记录在安全的地方
   - 不要只存在电脑里

---

## ❓ 常见问题

### Q1：可以只用一个API吗？

**A**：
- 如果只需要AI对话功能，可以只用通义千问
- 如果不需要语音功能，可以不配置MiniMax

### Q2：API会过期吗？

**A**：
- 通义千问：不会过期，但可能需要定期重新生成
- MiniMax：不会过期

### Q3：可以更换API吗？

**A**：可以随时更换，只需修改`.env`文件

### Q4：免费额度够用吗？

**A**：
- 个人轻度使用：够用
- 每天聊天<100条：够用
- 重度使用：建议充值

---

## 📞 技术支持

如果遇到API配置问题：

1. 查看 [ENV_SETUP.md](ENV_SETUP.md) 配置指南
2. 查看 [CONFIG_TEST_REPORT.md](CONFIG_TEST_REPORT.md) 测试报告
3. 检查 `.env` 文件格式是否正确
4. 运行 `npm start` 查看错误日志

---

**总结**：VibeChat只需要 **2个API**，获取简单，费用低廉，适合个人和小团队使用！
