# 文章导入完整指南

## 🚀 快速开始

### 步骤 1: 设置 Supabase RLS 策略

1. **打开 Supabase Dashboard**
   - 访问: https://supabase.com/dashboard
   - 登录你的账户
   - 选择你的项目

2. **进入 SQL Editor**
   - 在左侧菜单中点击 "SQL Editor"
   - 点击 "New query"

3. **运行 RLS 策略 SQL**
   - 复制并粘贴 `sql/setup-rls-policies.sql` 中的内容
   - 点击 "Run" 执行

### 步骤 2: 导入所有文章

运行以下命令导入你 GitHub 仓库中的所有文章：

```bash
npm run import-all
```

## 📊 导入的文章统计

基于你的 GitHub 仓库 `haixuxu/haixuxu.github.io`，脚本将导入以下文章：

### 前端开发 (frontend/)
- android_jsbridge.md - 基于android混合开发的JsBridge技术学习
- angular_terminal.md - angular terminal 指令属性小记
- brower_gpu_usage.md - HTML5中使用GPU加速
- get_current_script.md - 获取当前脚本
- git_update_fork.md - Git更新Fork
- h5_animate_impl.md - H5动画实现
- linux_open_files_limit.md - Linux打开文件限制
- mybatis_study.md - MyBatis学习
- mysql_drop_table.md - MySQL删除表
- nginx_403.md - Nginx 403错误

### JavaScript (javascript/)
- gscope_vs_window.md - 全局作用域 vs window
- var_vs_window.md - var vs window

### 其他分类
- hexo/ - Hexo相关文章
- object/ - 面向对象相关文章  
- pattern/ - 设计模式相关文章

## 🔧 脚本说明

### 可用的脚本命令

```bash
# 检查 RLS 策略状态
npm run check-rls

# 测试单篇文章导入
npm run test-import

# 导入所有文章
npm run import-all

# 生成文章数据（用于手动导入）
npm run create-posts
```

### 脚本功能

1. **自动获取文章**: 从 GitHub API 获取所有文章内容
2. **解析 Markdown**: 解析文章的前置元数据（title, date等）
3. **生成 Slug**: 自动生成文章 URL 友好的 slug
4. **创建分类**: 自动创建文章分类
5. **创建标签**: 从文件名生成标签
6. **去重处理**: 避免重复导入已存在的文章

## 🛠️ 故障排除

### 问题 1: RLS 策略错误
```
new row violates row-level security policy for table "posts"
```

**解决方案**: 确保已运行 `sql/setup-rls-policies.sql` 中的 SQL 命令

### 问题 2: 环境变量未设置
```
请设置 Supabase 环境变量
```

**解决方案**: 确保 `.env.local` 文件存在并包含正确的 Supabase 配置

### 问题 3: 网络连接问题
```
Error fetching posts
```

**解决方案**: 检查网络连接，GitHub API 可能需要代理

## 📝 手动导入（备选方案）

如果自动导入遇到问题，可以使用手动导入：

1. 运行 `npm run create-posts` 生成文章数据
2. 访问 `http://localhost:3002/dashboard`
3. 登录你的账户
4. 点击"新建文章"
5. 复制生成的文章数据到表单中
6. 保存文章

## 🎯 预期结果

导入完成后，你应该能在以下页面看到文章：

- **首页**: `http://localhost:3002/` - 显示所有已发布的文章
- **管理后台**: `http://localhost:3002/dashboard` - 管理所有文章
- **分类页面**: `http://localhost:3002/categories` - 按分类查看文章
- **标签页面**: `http://localhost:3002/tags` - 按标签查看文章

## 📈 导入统计

脚本会显示详细的导入统计信息：

- 总文章数量
- 成功导入数量
- 失败数量
- 分类和标签创建情况
