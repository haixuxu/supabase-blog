#!/usr/bin/env node

/**
 * 测试导入单篇文章
 * 使用方法: node scripts/test-import-single.mjs
 */

import { createClient } from '@supabase/supabase-js';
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

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ 请设置 Supabase 环境变量');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testImport() {
  console.log('🧪 测试导入单篇文章...');
  
  const testPost = {
    title: '测试文章 - ' + new Date().toISOString(),
    slug: 'test-post-' + Date.now(),
    content: '# 测试文章\n\n这是一个测试文章，用于验证导入功能。',
    excerpt: '这是一个测试文章，用于验证导入功能。',
    published: true,
    author_id: null
  };
  
  console.log('📝 尝试插入文章:', testPost.title);
  
  const { data, error } = await supabase
    .from('posts')
    .insert(testPost)
    .select('id')
    .single();
  
  if (error) {
    console.error('❌ 插入失败:', error);
    console.log('\n💡 请先运行以下 SQL 在 Supabase Dashboard 中:');
    console.log('1. 打开 Supabase Dashboard');
    console.log('2. 进入 SQL Editor');
    console.log('3. 运行 sql/setup-rls-policies.sql 中的命令');
  } else {
    console.log('✅ 插入成功! 文章 ID:', data.id);
    
    // 清理测试文章
    await supabase
      .from('posts')
      .delete()
      .eq('id', data.id);
    console.log('🧹 已清理测试文章');
    
    console.log('\n🎉 测试通过！现在可以运行: npm run import-all');
  }
}

// 运行测试
testImport();
