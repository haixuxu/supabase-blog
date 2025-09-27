# OAuth 第三方登录配置指南

本指南将帮助您在 Supabase 中配置 GitHub、Google 和 Gitee 第三方登录。

## 1. GitHub OAuth 配置

### 1.1 创建 GitHub OAuth 应用

1. 访问 [GitHub Developer Settings](https://github.com/settings/developers)
2. 点击 "New OAuth App"
3. 填写以下信息：
   - **Application name**: 您的应用名称
   - **Homepage URL**: `http://localhost:3000` (开发环境) 或您的生产域名
   - **Authorization callback URL**: `https://your-project-ref.supabase.co/auth/v1/callback`
4. 点击 "Register application"
5. 复制 **Client ID** 和 **Client Secret**

### 1.2 在 Supabase 中配置 GitHub

1. 访问 [Supabase Dashboard](https://supabase.com/dashboard)
2. 选择您的项目
3. 进入 **Authentication** > **Providers**
4. 找到 **GitHub** 并点击展开
5. 开启 **GitHub Enabled**
6. 输入您的 **GitHub Client ID** 和 **GitHub Client Secret**
7. 点击 **Save**

## 2. Google OAuth 配置

### 2.1 创建 Google OAuth 应用

1. 访问 [Google Cloud Console](https://console.cloud.google.com/)
2. 创建新项目或选择现有项目
3. 启用 Google+ API
4. 进入 **Credentials** > **Create Credentials** > **OAuth 2.0 Client IDs**
5. 选择 **Web application**
6. 添加授权重定向 URI: `https://your-project-ref.supabase.co/auth/v1/callback`
7. 复制 **Client ID** 和 **Client Secret**

### 2.2 在 Supabase 中配置 Google

1. 在 Supabase Dashboard 中进入 **Authentication** > **Providers**
2. 找到 **Google** 并点击展开
3. 开启 **Google Enabled**
4. 输入您的 **Google Client ID** 和 **Google Client Secret**
5. 点击 **Save**

## 3. Gitee OAuth 配置

### 3.1 创建 Gitee OAuth 应用

1. 访问 [Gitee 开发者设置](https://gitee.com/oauth/applications)
2. 点击 "创建应用"
3. 填写以下信息：
   - **应用名称**: 您的应用名称
   - **应用描述**: 应用描述
   - **应用主页**: `http://localhost:3000` (开发环境) 或您的生产域名
   - **授权回调地址**: `https://your-project-ref.supabase.co/auth/v1/callback`
4. 点击 "创建"
5. 复制 **Client ID** 和 **Client Secret**

### 3.2 在 Supabase 中配置 Gitee

**注意**: Supabase 默认不支持 Gitee，需要自定义配置。

1. 在 Supabase Dashboard 中进入 **Authentication** > **Providers**
2. 找到 **Custom OAuth** 或联系 Supabase 支持添加 Gitee 支持
3. 配置以下参数：
   - **Provider Name**: `gitee`
   - **Client ID**: 您的 Gitee Client ID
   - **Client Secret**: 您的 Gitee Client Secret
   - **Authorization URL**: `https://gitee.com/oauth/authorize`
   - **Token URL**: `https://gitee.com/oauth/token`
   - **User Info URL**: `https://gitee.com/api/v5/user`

## 4. 环境变量配置

确保您的 `.env.local` 文件包含正确的 Supabase 配置：

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 5. 测试 OAuth 登录

1. 启动开发服务器：`npm run dev`
2. 访问 `http://localhost:3000`
3. 点击登录按钮
4. 尝试使用不同的第三方登录方式

## 6. 常见问题

### 6.1 回调 URL 错误
- 确保回调 URL 完全匹配：`https://your-project-ref.supabase.co/auth/v1/callback`
- 检查是否有额外的斜杠或参数

### 6.2 客户端 ID/Secret 错误
- 确保复制了完整的 Client ID 和 Client Secret
- 检查是否有额外的空格或换行符

### 6.3 域名不匹配
- 确保 OAuth 应用中配置的域名与您的应用域名一致
- 开发环境使用 `localhost:3000`
- 生产环境使用您的实际域名

## 7. 安全注意事项

1. **不要** 将 Client Secret 提交到版本控制系统
2. 定期轮换 Client Secret
3. 使用 HTTPS 在生产环境中
4. 限制 OAuth 应用的作用域到最小必要权限

## 8. 生产环境部署

1. 更新 OAuth 应用的回调 URL 为生产域名
2. 更新 Supabase 中的重定向 URL 配置
3. 确保环境变量正确设置
4. 测试所有 OAuth 流程

完成以上配置后，您的博客系统将支持多种第三方登录方式！
