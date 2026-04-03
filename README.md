# 🎨 AI图片生成网站

一个基于硅基流动(SiliconFlow) API 的AI图片生成网站，支持多种主流模型（Stable Diffusion XL、FLUX等）。

![预览](https://via.placeholder.com/800x400/6366f1/ffffff?text=AI+Image+Generator)

## ✨ 功能特性

- 🖼️ **多模型支持**: Stable Diffusion XL、FLUX.1、SD3 等主流模型
- 📝 **智能提示词**: 支持正负提示词，精确控制生成效果
- ⚙️ **丰富参数**: 图片尺寸、推理步数、提示词权重可调
- 🎯 **示例模板**: 内置多种风格示例，一键填充
- 📱 **响应式设计**: 支持桌面、平板、手机访问
- 🔒 **安全架构**: API Key 存储在服务端，前端无暴露风险

## 🚀 快速开始

### 1. 获取硅基流动 API Key

1. 访问 [https://cloud.siliconflow.cn/](https://cloud.siliconflow.cn/) 注册账号
2. 登录后进入控制台，获取你的 API Key
3. 新用户有免费额度，可以立即开始使用

### 2. 安装依赖

```bash
# 进入项目目录
cd ai-image-generator

# 安装依赖
npm install
```

### 3. 配置环境变量

```bash
# 复制示例配置文件
cp .env.example .env

# 编辑 .env 文件，填入你的 API Key
SILICONFLOW_API_KEY=sk-your-api-key-here
```

### 4. 启动服务

```bash
# 开发模式
npm run dev

# 或生产模式
npm start
```

服务启动后，访问 http://localhost:3000 即可使用。

## 🌐 部署到服务器

### 方式一：Vercel/Render 等平台（推荐）

1. 将代码推送到 GitHub
2. 在 Vercel 或 Render 导入项目
3. 添加环境变量 `SILICONFLOW_API_KEY`
4. 一键部署，获得公开网址

### 方式二：自己的服务器

```bash
# 1. 安装 PM2
npm install -g pm2

# 2. 启动服务
pm2 start server.js --name ai-image-gen

# 3. 设置开机自启
pm2 save
pm2 startup
```

### 方式三：Docker 部署

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

## 📁 项目结构

```
ai-image-generator/
├── public/              # 前端文件
│   └── index.html      # 主页面
├── server.js           # Node.js 后端服务
├── package.json        # 项目配置
├── .env.example        # 环境变量示例
├── .gitignore         # Git 忽略配置
└── README.md          # 项目说明
```

## 🔧 配置说明

### 环境变量

| 变量名 | 说明 | 必填 |
|--------|------|------|
| `SILICONFLOW_API_KEY` | 硅基流动 API Key | ✅ |
| `PORT` | 服务端口，默认 3000 | ❌ |

### 支持的模型

| 模型 | ID | 说明 |
|------|-----|------|
| Stable Diffusion XL | `stabilityai/stable-diffusion-xl-base-1.0` | 通用高质量 |
| FLUX.1 Schnell | `black-forest-labs/FLUX.1-schnell` | 快速生成 |
| FLUX.1 Dev | `black-forest-labs/FLUX.1-dev` | 最高质量 |
| Stable Diffusion 3 | `stabilityai/stable-diffusion-3-medium` | 最新版本 |

## 💰 费用说明

- **免费额度**: 硅基流动新用户有一定免费额度
- **超出后**: 按调用量计费，具体查看官方定价
- **成本控制**: 可通过调整图片尺寸和推理步数控制成本

## 🛠️ 技术栈

- **前端**: HTML5 + CSS3 + Vanilla JavaScript
- **后端**: Node.js + Express
- **API**: 硅基流动(SiliconFlow) API
- **样式**: 现代化深色主题设计

## 📝 使用技巧

### 提示词编写建议

1. **具体描述**: 尽量详细描述主体、场景、风格
2. **使用修饰词**: "高清、 masterpiece、最佳质量"等提升质量
3. **指定风格**: 如"油画、赛博朋克、动漫"等
4. **参考示例**: 使用页面内置的示例快速开始

### 参数调整建议

| 参数 | 建议值 | 说明 |
|------|--------|------|
| 推理步数 | 20-30 | 步数越多细节越丰富但耗时更长 |
| 提示词权重 | 7-8 | 越高越严格遵循提示词，越低越自由 |
| 图片尺寸 | 1024x1024 | 平衡质量和速度的最佳选择 |

## 🔒 安全提示

1. **保护 API Key**: 不要将 `.env` 文件提交到 Git
2. **访问控制**: 生产环境建议添加用户认证
3. **限流保护**: 建议配置请求频率限制
4. **HTTPS**: 生产环境务必使用 HTTPS

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- [硅基流动](https://siliconflow.cn/) 提供稳定的AI服务
- [Stable Diffusion](https://stability.ai/) 开源模型
- [FLUX](https://blackforestlabs.ai/) 先进图像生成模型

---

Made with ❤️ by AI Developer
