# 我的博客系统

一个使用 Next.js 14、TypeScript 和 Supabase 构建的现代化博客系统。

## 功能特性

- ✅ **现代化技术栈**: Next.js 14 + TypeScript + Tailwind CSS
- ✅ **后端服务**: Supabase (PostgreSQL + 认证 + 实时功能)
- ✅ **用户认证**: 完整的注册/登录系统
- ✅ **多种登录方式**: 支持邮箱密码、GitHub、Google、Gitee登录
- ✅ **文章管理**: 创建、编辑、删除文章
- ✅ **分类标签**: 文章分类和标签系统
- ✅ **搜索功能**: 实时文章搜索
- ✅ **分页功能**: 文章列表分页显示
- ✅ **评论系统**: 文章评论和互动
- ✅ **深色模式**: 支持明暗主题切换
- ✅ **访问统计**: 页面访问量统计
- ✅ **SEO优化**: 完整的元数据和Open Graph支持
- ✅ **响应式设计**: 适配各种设备尺寸
- ✅ **安全**: Row Level Security (RLS) 策略

## 技术栈

- **前端**: Next.js 14, React, TypeScript, Tailwind CSS
- **后端**: Supabase (PostgreSQL, Auth, Storage)
- **部署**: Vercel (推荐)

## 快速开始

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd supabase-blog
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

创建 `.env.local` 文件：

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. 配置 OAuth 登录

参考 [OAuth 配置指南](./OAUTH_SETUP.md) 配置第三方登录（GitHub、Google、Gitee）。

### 5. 设置 Supabase 数据库

项目已经包含了数据库迁移文件，会自动创建所需的表结构：

- `posts` - 文章表
- `categories` - 分类表
- `tags` - 标签表
- `post_categories` - 文章分类关联表
- `post_tags` - 文章标签关联表

### 6. 运行开发服务器

```bash
npm run dev
```

### 7. 访问应用

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── dashboard/         # 管理后台
│   ├── posts/            # 文章页面
│   ├── layout.tsx        # 根布局
│   └── page.tsx          # 首页
├── components/           # React 组件
│   ├── AuthModal.tsx     # 认证模态框
│   ├── Header.tsx        # 导航栏
│   ├── PostCard.tsx      # 文章卡片
│   └── PostList.tsx      # 文章列表
├── hooks/               # 自定义 Hooks
│   └── useAuth.ts       # 认证 Hook
├── lib/                 # 工具函数
│   ├── blog.ts          # 博客相关 API
│   └── supabase.ts      # Supabase 客户端
└── types/               # TypeScript 类型
    └── database.ts      # 数据库类型定义
```

## 主要功能

### 1. 用户认证
- 用户注册和登录
- 基于 Supabase Auth 的安全认证
- 自动状态管理

### 2. 文章管理
- 创建、编辑、删除文章
- 支持 Markdown 格式
- 草稿和发布状态
- 文章封面图片

### 3. 分类和标签
- 文章分类管理
- 标签系统
- 颜色编码标签

### 4. 响应式设计
- 移动端友好
- 现代化 UI 设计
- 流畅的动画效果

## 部署

### Vercel 部署

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. 配置环境变量
4. 部署完成

### 环境变量配置

在 Vercel 项目设置中添加：

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 开发指南

### 添加新功能

1. 在 `src/types/database.ts` 中定义类型
2. 在 `src/lib/blog.ts` 中添加 API 函数
3. 创建相应的 React 组件
4. 更新页面路由

### 数据库修改

使用 Supabase 的迁移系统：

```sql
-- 在 Supabase Dashboard 的 SQL Editor 中执行
-- 或者使用 Supabase CLI
```

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License