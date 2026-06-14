# Cloudflare Pages 部署指南

## 🚀 方式一：GitHub 集成部署（推荐，5 分钟）

### 1. 推送代码到 GitHub

```bash
cd resumeforge
git init
git add .
git commit -m "Initial commit - ResumeForge with Aifadian payment"
git branch -M main
git remote add origin https://github.com/你的用户名/resumeforge.git
git push -u origin main
```

### 2. 在 Cloudflare Pages 连接仓库

1. 访问 https://pages.cloudflare.com 并登录
2. 点击 **「Create a project」** → **「Pages」** → **「Connect to Git」**
3. 选择 GitHub，授权访问
4. 选 `resumeforge` 仓库，点击 **「Begin setup」**

### 3. 配置构建设置

| 配置项 | 值 |
|--------|-----|
| **Project name** | `resumeforge`（会得到 `resumeforge.pages.dev` 域名） |
| **Production branch** | `main` |
| **Framework preset** | `Vite` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** | （留空） |

### 4. 配置环境变量

点击 **「Environment variables (advanced)」** 添加：

| 变量名 | 值 | 环境 |
|--------|-----|------|
| `VITE_AFDIANAN_URL` | `https://ifdian.net/a/zhouAl` | Production + Preview |
| `AFDIANAN_USER_ID` | `d462e8f467fe11f19d1752540025c377` | Production + Preview |
| `AFDIANAN_TOKEN` | `3UEeqhSMcWCauyPmGb6rwHtnAgj5RkB4` | Production + Preview |
| `NODE_VERSION` | `20` | Production + Preview |

### 5. 点击部署

**「Save and Deploy」** → 等待 1-2 分钟 → 完成！

你的应用将部署到：`https://resumeforge.pages.dev`

---

## 🚀 方式二：Wrangler 命令行部署（适合开发者）

### 1. 安装 Wrangler CLI

```bash
npm install -g wrangler
```

### 2. 登录 Cloudflare

```bash
wrangler login
```

浏览器会弹出登录页面，授权后回到终端。

### 3. 直接部署

```bash
cd resumeforge
wrangler pages deploy dist --project-name resumeforge
```

首次会提示创建项目，确认即可。部署后同样会得到 `resumeforge.pages.dev` 域名。

### 4. 后续更新

```bash
wrangler pages deploy dist --project-name resumeforge
```

---

## 🇨🇳 国内访问优化（重要）

Cloudflare Pages 自带 CDN，国内访问比 Vercel 好很多。如果想要更好的体验：

### 方案 A：绑定国内域名

在 Cloudflare Pages → Custom domains 添加你的域名（如 `resumeforge.cn`），
然后在域名注册商（如阿里云、腾讯云）把 NS 记录改成 Cloudflare 的：

```
ns1.cloudflare.com
ns2.cloudflare.com
```

这样国内用户走 Cloudflare 亚洲节点，访问速度飞快。

### 方案 B：配置 Cloudflare 缓存规则

在 Cloudflare Dashboard → Caching → Configuration：

- **Browser Cache TTL**: Respect Existing Headers
- **Crawler Hints**: On
- **Always Online**: On
- **Development Mode**: Off

这会让 Cloudflare 更积极地缓存静态资源。

---

## 🔧 Webhook 配置

部署后到爱发电后台配置 Webhook URL：

```
https://resumeforge.pages.dev/api/afdianan-webhook
```

---

## ❓ 常见问题

### Q1: 部署后 404 错误？

进入 Pages 项目 → Settings → Functions → Compatibility flags，添加：
```
nodejs_compat
```

### Q2: 环境变量不生效？

确保变量名以 `VITE_` 开头才会被前端代码访问到。
服务器端变量（如 `AFDIANAN_TOKEN`）则必须通过 `api/` 目录下的函数访问。

### Q3: 自定义域名需要备案吗？

**不需要**。Cloudflare 提供的 `pages.dev` 域名和已备案的第三方域名都可直接使用。
未备案的国内域名（如 .cn）会被 Cloudflare 暂停，需要先备案。

---

## 💡 推荐流程

1. 先用方式一部署到 `resumeforge.pages.dev` 跑起来
2. 测试支付流程
3. 再考虑绑定自定义域名

现在就开始吧！🎉
