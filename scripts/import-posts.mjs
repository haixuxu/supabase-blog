#!/usr/bin/env node

/**
 * 从 GitHub 仓库导入文章到 Supabase 博客系统
 * 使用方法: node scripts/import-posts.mjs
 */

import { createClient } from '@supabase/supabase-js';
import https from 'https';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

// 加载环境变量
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const envPath = join(__dirname, '..', '.env.local');

try {
  const envFile = readFileSync(envPath, 'utf8');
  envFile.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) {
      process.env[key.trim()] = value.trim();
    }
  });
} catch (error) {
  console.log('⚠️  无法读取 .env.local 文件，尝试使用系统环境变量');
}

// 从环境变量获取 Supabase 配置
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ 请设置 Supabase 环境变量');
  console.error('NEXT_PUBLIC_SUPABASE_URL 和 NEXT_PUBLIC_SUPABASE_ANON_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// GitHub 仓库配置
const GITHUB_OWNER = 'haixuxu';
const GITHUB_REPO = 'haixuxu.github.io';
const GITHUB_BRANCH = 'main';
const POSTS_PATH = 'source/_posts';

// 分类映射
const CATEGORY_MAPPING = {
  'frontend': '前端开发',
  'javascript': 'JavaScript',
  'hexo': 'Hexo',
  'object': '面向对象',
  'pattern': '设计模式'
};

// 示例文章数据（基于你 GitHub 仓库中的文章）
const samplePosts = [
  {
    title: '基于android混合开发的JsBridge技术学习',
    date: '2015-11-20',
    category: 'frontend',
    content: `## 无JsBridge
- js如果要调用java(native、也说原生)方法:则java必须实现js接口供挂载在window对象上供js来执行。这里简单的可以只调用，调用后java端什么也不做。复杂的调用可以是js调用了java端，然后java用loadUrl("javascript:")继续调用js，这里的调用可以是上一个js调用java的回调，也可以是一个纯js，也可以是下一个js调用java。
- java调用js就简单多了,都是用的loadUrl("javascript:XXX")。这里也可以在js串加入调用java作为回调。

## 基于JsBridge
- java(native)调用js,方法还是loadUrl,但是jsbridge在这个基础上封装了下,封装成了callHandler(String handlerName, String data, CallBackFunction callBack)
- js调用java就不用接口了，而是使用一个隐藏的iframe。通过变更src路径，java端webview上拦截这个变更来实现js调用java.
- src:https://github.com/lzyzsd/JsBridge

JsBridge example:
\`\`\`java
webView.callHandler("functionInJs", "data from Java",
    new CallBackFunction() {

        @Override
        public void onCallBack(String data) {
            // TODO Auto-generated method stub
            Log.i(TAG, "reponse data from js " + data);
        }

    });
\`\`\`

这里三个参数，第三个是作为回调的，成功后会调用这个对象里的onCallBack方法。`
  },
  {
    title: 'angular terminal 指令属性小记',
    date: '2017-06-22',
    category: 'frontend',
    content: `### angular terminal 指令属性小记

terminal

1. 配合指令优先级使用，可以阻止当前元素下的所有低优先级指令执行

2. 阻止该指令模板中的指令或指令下的子元素指令的编译，需要手动编译

> 注意：第二条官方文档没有提及!`
  },
  {
    title: 'HTML5中使用GPU加速',
    date: '2024-08-25',
    category: 'frontend',
    content: `使用 GPU 加速可以显著提高网页的渲染性能，特别是对于动画、3D 变换和复杂的视觉效果。以下是一些常见的使用 GPU 加速的方法和技术：

### 1. 硬件加速的 CSS 属性

某些 CSS 属性可以触发硬件加速，使得浏览器使用 GPU 而不是 CPU 来处理渲染任务。这些属性包括：

- **\`transform\`**：使用 \`transform\` 属性进行 2D 或 3D 变换（如 \`translate3d\`, \`rotate3d\`, \`scale3d\` 等）可以触发 GPU 加速。

  \`\`\`css
  .example {
    transform: translate3d(0, 0, 0);
  }
  \`\`\`

- **\`opacity\`**：改变元素的透明度也可以触发硬件加速。

  \`\`\`css
  .example {
    opacity: 0.5;
  }
  \`\`\`

- **\`filter\`**：使用 \`filter\` 属性（如 \`blur\`, \`brightness\`, \`contrast\` 等）可以触发 GPU 加速。

  \`\`\`css
  .example {
    filter: blur(5px);
  }
  \`\`\`

### 2. 使用 will-change 属性

\`will-change\` 属性可以提前告诉浏览器哪些属性将要发生变化，从而优化渲染性能：

\`\`\`css
.animated-element {
  will-change: transform, opacity;
}
\`\`\`

### 3. 3D 变换技巧

即使不需要 3D 效果，也可以使用 3D 变换来强制启用硬件加速：

\`\`\`css
.gpu-accelerated {
  transform: translateZ(0);
  /* 或者 */
  transform: translate3d(0, 0, 0);
}
\`\`\`

### 4. 注意事项

- 不要过度使用 GPU 加速，因为会消耗更多内存
- 在不需要时及时移除 \`will-change\` 属性
- 测试在不同设备上的性能表现`
  }
];

// 生成 slug
function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// 创建分类
async function createCategory(name, slug) {
  const { data: existingCategory } = await supabase
    .from('categories')
    .select('id')
    .eq('slug', slug)
    .single();
  
  if (existingCategory) {
    return existingCategory.id;
  }
  
  const { data, error } = await supabase
    .from('categories')
    .insert({
      name,
      slug,
      description: `${name}相关文章`
    })
    .select('id')
    .single();
  
  if (error) {
    console.error(`❌ 创建分类失败: ${name}`, error);
    return null;
  }
  
  console.log(`✅ 创建分类: ${name}`);
  return data.id;
}

// 创建标签
async function createTag(name) {
  const slug = generateSlug(name);
  
  const { data: existingTag } = await supabase
    .from('tags')
    .select('id')
    .eq('slug', slug)
    .single();
  
  if (existingTag) {
    return existingTag.id;
  }
  
  const { data, error } = await supabase
    .from('tags')
    .insert({
      name,
      slug
    })
    .select('id')
    .single();
  
  if (error) {
    console.error(`❌ 创建标签失败: ${name}`, error);
    return null;
  }
  
  return data.id;
}

// 导入单篇文章
async function importPost(postData) {
  try {
    console.log(`📖 正在导入: ${postData.title}`);
    
    const slug = generateSlug(postData.title);
    const excerpt = postData.content.substring(0, 200).replace(/\n/g, ' ').trim() + '...';
    
    // 检查文章是否已存在
    const { data: existingPost } = await supabase
      .from('posts')
      .select('id')
      .eq('slug', slug)
      .single();
    
    if (existingPost) {
      console.log(`⚠️  文章已存在: ${postData.title}`);
      return;
    }
    
    // 创建文章（使用服务端密钥绕过 RLS）
    const { data: post, error: postError } = await supabase
      .from('posts')
      .insert({
        title: postData.title,
        slug,
        content: postData.content,
        excerpt,
        published: true,
        author_id: null, // 设置为 null 表示系统导入
        created_at: new Date(postData.date).toISOString()
      })
      .select('id')
      .single();
    
    if (postError) {
      console.error(`❌ 创建文章失败: ${postData.title}`, postError);
      return;
    }
    
    // 创建分类关联
    if (postData.category && CATEGORY_MAPPING[postData.category]) {
      const categoryId = await createCategory(CATEGORY_MAPPING[postData.category], postData.category);
      if (categoryId) {
        await supabase
          .from('post_categories')
          .insert({
            post_id: post.id,
            category_id: categoryId
          });
      }
    }
    
    // 创建标签
    const tagName = postData.title.split(' ')[0]; // 使用标题的第一个词作为标签
    const tagId = await createTag(tagName);
    if (tagId) {
      await supabase
        .from('post_tags')
        .insert({
          post_id: post.id,
          tag_id: tagId
        });
    }
    
    console.log(`✅ 成功导入: ${postData.title}`);
    
  } catch (error) {
    console.error(`❌ 导入失败: ${postData.title}`, error.message);
  }
}

// 主函数
async function main() {
  try {
    console.log('🚀 开始导入文章...');
    
    for (const postData of samplePosts) {
      await importPost(postData);
      // 添加延迟避免 API 限制
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    console.log('\n🎉 文章导入完成！');
    
  } catch (error) {
    console.error('❌ 导入过程中发生错误:', error);
  }
}

// 运行脚本
main();
