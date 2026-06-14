# 爱发电 (Aifadian) 支付集成配置指南

## ✅ 已完成的工作

1. **UpgradeModal 组件** — 已添加爱发电支付选项（国内用户）/ LemonSqueezy（海外用户）
2. **API 路由** — `api/verify-order.js` 已创建，用于验证爱发电订单
3. **i18n 翻译** — 中文和英文翻译已更新
4. **定价更新** — 中文用户显示 ¥69，英文用户显示 $9.99
5. **在线部署** — 应用已重新部署上线

---

## 🚀 你需要完成的配置步骤

### 步骤 1：注册爱发电账号

1. 访问 https://afdian.com
2. 点击"注册"，使用个人身份证即可（**不需要商家资质**）
3. 完成实名认证

### 步骤 2：创建付费项目

1. 登录后进入"创作者中心"：https://afdian.com/dash
2. 点击"创建项目"
3. 填写项目信息：
   - **项目名称**：ResumeForge Pro 专业版
   - **价格**：¥69（一次性购买）
   - **项目描述**：解锁全部 6 种简历模板 + 无水印 PDF 导出
4. 发布项目

### 步骤 3：获取 API 凭证

1. 进入"创作者中心" → "API 文档"：https://afdian.com/dash/api
2. 复制以下信息：
   - **用户 ID**（user_id）
   - **API Token**（token）

### 步骤 4：配置环境变量

在你的部署平台（Vercel 或 Netlify）中配置以下环境变量：

```bash
# 前端（VITE_ 前缀）
VITE_AFDIANAN_URL=https://afdian.com/a/你的用户名

# 服务器端（无 VITE_ 前缀，仅服务器端可访问）
AFDIANAN_USER_ID=你的爱发电用户ID
AFDIANAN_TOKEN=你的爱发电API令牌
```

#### Vercel 配置步骤：

1. 登录 https://vercel.com
2. 选择你的 ResumeForge 项目
3. 进入 Settings → Environment Variables
4. 添加上述 3 个环境变量
5. 点击"Save"并重新部署

#### Netlify 配置步骤：

1. 登录 https://app.netlify.com
2. 选择你的 ResumeForge 项目
3. 进入 Site settings → Environment variables
4. 点击"Add a variable"添加上述 3 个变量
5. 点击"Save"并重新部署

### 步骤 5：修改 UpgradeModal 中的爱发电链接

编辑 `src/components/UpgradeModal.jsx`，第 39 行：

```javascript
const aifadianUrl = import.meta.env.VITE_AFDIANAN_URL || 'https://afdian.com/a/your-username';
```

将 `your-username` 替换为你的爱发电用户名。

### 步骤 6：测试支付流程

1. 本地运行 `npm run dev`
2. 点击"升级到 Pro"
3. 选择"国内支付"标签
4. 点击"爱发电支付"按钮，应该跳转到你的爱发电项目页面
5. 使用爱发电的测试支付功能（或真实支付 ¥69）
6. 支付完成后，复制订单号
7. 回到应用，输入订单号，点击"验证订单"
8. 如果验证成功，Pro 功能应该被激活

---

## 🔧 故障排查

### 问题 1：订单验证失败

**原因**：`AFDIANAN_USER_ID` 或 `AFDIANAN_TOKEN` 配置错误

**解决**：
1. 检查 Vercel/Netlify 环境变量是否正确
2. 在本地创建 `.env` 文件测试：
   ```
   AFDIANAN_USER_ID=你的用户ID
   AFDIANAN_TOKEN=你的令牌
   ```
3. 本地运行 `vercel dev` 测试 API

### 问题 2：API 返回 403 错误

**原因**：签名生成错误

**解决**：检查 `api/verify-order.js` 中的 `generateSign()` 函数是否正确实现了爱发电的签名算法。参考官方文档：https://afdian.com/api/doc

### 问题 3：Vercel 部署后 API 不工作

**原因**：`api/` 目录未被识别为 Serverless Function

**解决**：
1. 确保 `api/verify-order.js` 使用 ES Module 语法（`export default`）
2. 在 `vercel.json` 中添加：
   ```json
   {
     "functions": {
       "api/verify-order.js": {
         "runtime": "nodejs18.x"
       }
     }
   }
   ```
3. 重新部署

---

## 📊 爱发电手续费说明

| 月收入 | 手续费比例 |
|---------|-------------|
| ≤ ¥10,000 | 5% |
| > ¥10,000 | 4% |

例如：用户支付 ¥69，你实际收到 ¥65.55（扣除 5% 手续费）

---

## 🎯 下一步建议

1. **自定义域名**：在 Vercel/Netlify 中绑定你的域名（如 `resumeforge.app`）
2. **替换 OG 图片**：将 `index.html` 中的 `og:image` 替换为真实的产品截图
3. **SEO 提交**：将 `sitemap.xml` 提交到 Google Search Console 和百度站长平台
4. **用户反馈**：在应用中添加"意见反馈"入口，收集用户建议

---

## 📞 需要帮助？

如果在配置过程中遇到问题，可以：
1. 查看爱发电官方文档：https://afdian.com/api/doc
2. 联系爱发电客服：https://afdian.com/support
3. 在应用的 GitHub Issues 中提问

---

**祝你收款顺利！** 🎉
