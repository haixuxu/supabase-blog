# 文章导入指南

## 环境设置

在运行文章导入脚本之前，需要设置 Supabase 环境变量。

### 1. 创建环境变量文件

在项目根目录创建 `.env.local` 文件：

```bash
# Supabase 配置
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 2. 获取 Supabase 配置

1. 登录 [Supabase Dashboard](https://supabase.com/dashboard)
2. 选择你的项目
3. 进入 Settings > API
4. 复制以下值：
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - Project API keys > anon public → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. 运行导入脚本

```bash
npm run import-posts
```

## 导入的文章

脚本会导入以下示例文章：

1. **基于android混合开发的JsBridge技术学习** (2015-11-20)
   - 分类：前端开发
   - 标签：基于android混合开发

2. **angular terminal 指令属性小记** (2017-06-22)
   - 分类：前端开发
   - 标签：angular

3. **HTML5中使用GPU加速** (2024-08-25)
   - 分类：前端开发
   - 标签：HTML5中使用GPU加速

## 自定义导入

要导入你自己的文章，可以修改 `scripts/import-posts.mjs` 文件中的 `samplePosts` 数组。

### 文章格式

```javascript
{
  title: '文章标题',
  date: '2024-01-01',
  category: 'frontend', // 对应 CATEGORY_MAPPING 中的键
  content: '文章内容（Markdown格式）'
}
```

### 分类映射

```javascript
const CATEGORY_MAPPING = {
  'frontend': '前端开发',
  'javascript': 'JavaScript',
  'hexo': 'Hexo',
  'object': '面向对象',
  'pattern': '设计模式'
};
```

## 注意事项

- 脚本会自动创建分类和标签
- 如果文章已存在（基于 slug），会跳过导入
- 导入过程中会有 500ms 的延迟以避免 API 限制
