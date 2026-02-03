# 环境变量配置指南

## 📋 概述

VibeChat 使用 `.env` 文件来管理所有 API 密钥和配置，确保敏感信息不会泄露到代码仓库中。

---

## 🔧 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 文件并重命名为 `.env`：

```bash
cp .env.example .env
```

### 3. 填写您的 API 密钥

编辑 `.env` 文件，填入您的实际 API 密钥：

```env
# 通义千问 API
DASHSCOPE_API_KEY=your_dashscope_api_key_here

# MiniMax API
MINIMAX_API_KEY=your_minimax_api_key_here
MINIMAX_GROUP_ID=your_minimax_group_id_here
```

### 4. 启动服务器

```bash
npm start
```

---

## 🔑 获取 API 密钥

### 通义千问（DashScope）

1. 访问 [阿里云 DashScope 控制台](https://dashscope.aliyun.com/)
2. 登录或注册账号
3. 进入"API-KEY 管理"
4. 创建新的 API-KEY
5. 复制 API-KEY 到 `.env` 文件的 `DASHSCOPE_API_KEY`

**官方文档**：https://help.aliyun.com/zh/dashscope/

### MiniMax API

1. 访问 [MiniMax 控制台](https://www.minimaxi.com/)
2. 登录或注册账号
3. 进入"开发者中心"
4. 获取 API Key 和 Group ID
5. 复制到 `.env` 文件：
   - `MINIMAX_API_KEY`
   - `MINIMAX_GROUP_ID`

**官方文档**：https://www.minimaxi.com/document/

---

## 📁 环境变量说明

### 服务器配置

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `PORT` | 服务器端口 | `7860` |
| `NODE_ENV` | 运行环境 | `development` |

### 通义千问 API

| 变量名 | 说明 | 必填 |
|--------|------|------|
| `DASHSCOPE_API_KEY` | API 密钥 | ✅ |
| `DASHSCOPE_API_URL` | API 端点 URL | ❌ |

### MiniMax API

| 变量名 | 说明 | 必填 |
|--------|------|------|
| `MINIMAX_API_KEY` | API 密钥 | ✅ |
| `MINIMAX_GROUP_ID` | 用户组 ID | ✅ |
| `MINIMAX_TTS_API_URL` | TTS API URL | ❌ |
| `MINIMAX_UPLOAD_API_URL` | 上传 API URL | ❌ |
| `MINIMAX_VOICE_CLONE_API_URL` | 声音克隆 API URL | ❌ |

---

## ⚠️ 安全注意事项

### 1. 永远不要提交 `.env` 文件

`.env` 文件已添加到 `.gitignore`，确保不会被提交到 Git。

### 2. 使用不同的环境

- **开发环境**：`.env` 或 `.env.development`
- **生产环境**：`.env.production`

### 3. 定期轮换密钥

建议定期更换 API 密钥以提高安全性。

### 4. 权限最小化

只授予 API 密钥必要的权限。

---

## 🔍 故障排查

### 问题：启动服务器时提示找不到 API 密钥

**解决方案**：
1. 确认 `.env` 文件存在于项目根目录
2. 检查 `.env` 文件格式是否正确（不要有多余的空格）
3. 确认变量名拼写正确

### 问题：API 调用失败

**解决方案**：
1. 检查 API 密钥是否正确
2. 检查网络连接
3. 查看服务器日志（`server.log`）
4. 确认 API 配额是否用尽

### 问题：401 Unauthorized

**解决方案**：
1. 确认 API 密钥是否有效
2. 检查 API 密钥是否已过期
3. 重新生成 API 密钥并更新 `.env` 文件

---

## 📝 示例配置

### 开发环境示例

```env
PORT=7860
NODE_ENV=development

DASHSCOPE_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
MINIMAX_API_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
MINIMAX_GROUP_ID=1234567890123456789
```

### 生产环境示例

```env
PORT=80
NODE_ENV=production

DASHSCOPE_API_KEY=sk_prod_xxxxxxxxxxxxxxxxxxxxxxxx
MINIMAX_API_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
MINIMAX_GROUP_ID=9876543210987654321
```

---

## 🔄 更新配置

修改 `.env` 文件后，需要重启服务器：

```bash
# 停止服务器（Ctrl+C）
# 重新启动
npm start
```

---

## 📚 相关文档

- [主 README](README.md)
- [项目架构文档](ARCHITECTURE_MYSTERY_GAME.md)
- [实施报告](MYSTERY_GAME_IMPLEMENTATION_REPORT.md)

---

## 💡 提示

- 如果您不想手动配置，可以直接在应用的"设置"页面中输入 API 密钥
- 应用会自动保存 API 密钥到浏览器的 LocalStorage
- 服务器端的 `.env` 配置用于代理服务器，与客户端设置独立

---

**如有问题，请查看 [GitHub Issues](https://github.com/your-username/vibechat/issues)**
