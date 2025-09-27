#!/usr/bin/env node

/**
 * 从 GitHub 仓库导入所有文章到 Supabase 博客系统
 * 使用方法: node scripts/import-all-posts.mjs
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
    
    // 创建文章 - 使用 anon key 但设置 author_id 为 null
    const { data: post, error: postError } = await supabase
      .from('posts')
      .insert({
        title: metadata.title,
        slug,
        content: postContent,
        excerpt,
        published: true,
        author_id: null, // 设置为 null 表示系统导入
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
    console.log('🚀 开始从 GitHub 导入所有文章...');
    
    // 获取所有分类目录
    const categories = await fetchGitHubAPI(
      `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${POSTS_PATH}`
    );
    
    let totalPosts = 0;
    let importedPosts = 0;
    
    for (const category of categories) {
      if (category.type !== 'dir') continue;
      
      const categoryName = category.name;
      console.log(`\n📁 处理分类: ${categoryName}`);
      
      // 获取该分类下的所有文章
      const posts = await fetchGitHubAPI(category.download_url);
      
      for (const post of posts) {
        if (post.type !== 'file' || !post.name.endsWith('.md')) continue;
        
        const postPath = `${POSTS_PATH}/${categoryName}/${post.name}`;
        totalPosts++;
        
        await importPost(postPath, categoryName);
        importedPosts++;
        
        // 添加延迟避免 API 限制
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }
    
    console.log('\n🎉 文章导入完成！');
    console.log(`📊 统计信息:`);
    console.log(`   📚 总文章数: ${totalPosts}`);
    console.log(`   ✅ 成功导入: ${importedPosts}`);
    console.log(`   ❌ 失败数量: ${totalPosts - importedPosts}`);
    
  } catch (error) {
    console.error('❌ 导入过程中发生错误:', error);
  }
}

// 运行脚本
main();
