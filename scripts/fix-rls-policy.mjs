#!/usr/bin/env node

/**
 * 修复 Supabase RLS 策略以允许文章导入
 * 使用方法: node scripts/fix-rls-policy.mjs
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

async function checkAndFixRLS() {
  console.log('🔍 检查当前 RLS 策略...');
  
  // 尝试插入一条测试文章
  const testPost = {
    title: '测试文章',
    slug: 'test-post-' + Date.now(),
    content: '这是一个测试文章',
    excerpt: '测试摘要',
    published: true,
    author_id: null
  };
  
  const { data, error } = await supabase
    .from('posts')
    .insert(testPost)
    .select('id')
    .single();
  
  if (error) {
    console.log('❌ 当前策略不允许插入文章:', error.message);
    console.log('\n💡 解决方案:');
    console.log('1. 登录 Supabase Dashboard: https://supabase.com/dashboard');
    console.log('2. 选择你的项目');
    console.log('3. 进入 Authentication > Policies');
    console.log('4. 找到 posts 表');
    console.log('5. 添加新的策略:');
    console.log('   - 策略名称: Allow anonymous insert');
    console.log('   - 操作: INSERT');
    console.log('   - 目标角色: anon');
    console.log('   - 条件: true');
    console.log('\n或者运行以下 SQL:');
    console.log(`
-- 允许匿名用户插入文章
CREATE POLICY "Allow anonymous insert" ON posts
FOR INSERT TO anon
WITH CHECK (true);

-- 允许匿名用户查看已发布的文章
CREATE POLICY "Allow anonymous select published" ON posts
FOR SELECT TO anon
USING (published = true);
    `);
  } else {
    console.log('✅ 策略正常，可以插入文章');
    // 删除测试文章
    await supabase
      .from('posts')
      .delete()
      .eq('id', data.id);
    console.log('🧹 已清理测试文章');
  }
}

// 运行检查
checkAndFixRLS();
