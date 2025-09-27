#!/usr/bin/env node

/**
 * 从 GitHub 仓库导入文章到 Supabase 博客系统
 * 使用方法: node scripts/import-github-posts.js
 */

const https = require('https');
const { createClient } = require('@supabase/supabase-js');

// Supabase 配置
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('请设置 Supabase 环境变量');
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

// 获取 GitHub API 数据
function fetchGitHubAPI(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        'User-Agent': 'GitHub-Posts-Importer',
        'Accept': 'application/vnd.github.v3+json'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

// 获取文章内容
async function fetchPostContent(path) {
  const url = `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/${GITHUB_BRANCH}/${path}`;
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

// 解析 Markdown 前置元数据
function parseFrontMatter(content) {
  const frontMatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = content.match(frontMatterRegex);
  
  if (!match) {
    return { metadata: {}, content: content.trim() };
  }
  
  const metadata = {};
  const metadataText = match[1];
  const contentText = match[2];
  
  // 简单的 YAML 解析
  metadataText.split('\n').forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.substring(0, colonIndex).trim();
      const value = line.substring(colonIndex + 1).trim();
      metadata[key] = value;
    }
  });
  
  return { metadata, content: contentText.trim() };
}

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
    console.error(`创建分类失败: ${name}`, error);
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
    console.error(`创建标签失败: ${name}`, error);
    return null;
  }
  
  return data.id;
}

// 导入单篇文章
async function importPost(postPath, categoryName) {
  try {
    console.log(`📖 正在导入: ${postPath}`);
    
    // 获取文章内容
    const content = await fetchPostContent(postPath);
    const { metadata, content: postContent } = parseFrontMatter(content);
    
    if (!metadata.title) {
      console.log(`⚠️  跳过无标题文章: ${postPath}`);
      return;
    }
    
    // 生成文章数据
    const slug = generateSlug(metadata.title);
    const excerpt = postContent.substring(0, 200).replace(/\n/g, ' ').trim() + '...';
    
    // 检查文章是否已存在
    const { data: existingPost } = await supabase
      .from('posts')
      .select('id')
      .eq('slug', slug)
      .single();
    
    if (existingPost) {
      console.log(`⚠️  文章已存在: ${metadata.title}`);
      return;
    }
    
    // 创建文章
    const { data: post, error: postError } = await supabase
      .from('posts')
      .insert({
        title: metadata.title,
        slug,
        content: postContent,
        excerpt,
        published: true,
        created_at: metadata.date ? new Date(metadata.date).toISOString() : new Date().toISOString()
      })
      .select('id')
      .single();
    
    if (postError) {
      console.error(`❌ 创建文章失败: ${metadata.title}`, postError);
      return;
    }
    
    // 创建分类关联
    if (categoryName && CATEGORY_MAPPING[categoryName]) {
      const categoryId = await createCategory(CATEGORY_MAPPING[categoryName], categoryName);
      if (categoryId) {
        await supabase
          .from('post_categories')
          .insert({
            post_id: post.id,
            category_id: categoryId
          });
      }
    }
    
    // 创建标签（从文件名提取）
    const fileName = postPath.split('/').pop().replace('.md', '');
    const tagId = await createTag(fileName);
    if (tagId) {
      await supabase
        .from('post_tags')
        .insert({
          post_id: post.id,
          tag_id: tagId
        });
    }
    
    console.log(`✅ 成功导入: ${metadata.title}`);
    
  } catch (error) {
    console.error(`❌ 导入失败: ${postPath}`, error.message);
  }
}

// 主函数
async function main() {
  try {
    console.log('🚀 开始从 GitHub 导入文章...');
    
    // 获取所有分类目录
    const categories = await fetchGitHubAPI(
      `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${POSTS_PATH}`
    );
    
    for (const category of categories) {
      if (category.type !== 'dir') continue;
      
      const categoryName = category.name;
      console.log(`\n📁 处理分类: ${categoryName}`);
      
      // 获取该分类下的所有文章
      const posts = await fetchGitHubAPI(category.download_url);
      
      for (const post of posts) {
        if (post.type !== 'file' || !post.name.endsWith('.md')) continue;
        
        const postPath = `${POSTS_PATH}/${categoryName}/${post.name}`;
        await importPost(postPath, categoryName);
        
        // 添加延迟避免 API 限制
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
    
    console.log('\n🎉 文章导入完成！');
    
  } catch (error) {
    console.error('❌ 导入过程中发生错误:', error);
  }
}

// 运行脚本
if (require.main === module) {
  main();
}

module.exports = { main, importPost, createCategory, createTag };
