#!/usr/bin/env node

/**
 * 设置 Supabase RLS 策略以允许文章导入
 * 使用方法: node scripts/setup-rls-policy.mjs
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

async function setupRLSPolicies() {
  console.log('🔧 设置 RLS 策略...');
  
  const policies = [
    {
      name: 'Allow anonymous insert posts',
      sql: `CREATE POLICY "Allow anonymous insert posts" ON posts
FOR INSERT TO anon
WITH CHECK (true);`
    },
    {
      name: 'Allow anonymous select published posts',
      sql: `CREATE POLICY "Allow anonymous select published posts" ON posts
FOR SELECT TO anon
USING (published = true);`
    },
    {
      name: 'Allow anonymous insert categories',
      sql: `CREATE POLICY "Allow anonymous insert categories" ON categories
FOR INSERT TO anon
WITH CHECK (true);`
    },
    {
      name: 'Allow anonymous select categories',
      sql: `CREATE POLICY "Allow anonymous select categories" ON categories
FOR SELECT TO anon
USING (true);`
    },
    {
      name: 'Allow anonymous insert tags',
      sql: `CREATE POLICY "Allow anonymous insert tags" ON tags
FOR INSERT TO anon
WITH CHECK (true);`
    },
    {
      name: 'Allow anonymous select tags',
      sql: `CREATE POLICY "Allow anonymous select tags" ON tags
FOR SELECT TO anon
USING (true);`
    },
    {
      name: 'Allow anonymous insert post_categories',
      sql: `CREATE POLICY "Allow anonymous insert post_categories" ON post_categories
FOR INSERT TO anon
WITH CHECK (true);`
    },
    {
      name: 'Allow anonymous select post_categories',
      sql: `CREATE POLICY "Allow anonymous select post_categories" ON post_categories
FOR SELECT TO anon
USING (true);`
    },
    {
      name: 'Allow anonymous insert post_tags',
      sql: `CREATE POLICY "Allow anonymous insert post_tags" ON post_tags
FOR INSERT TO anon
WITH CHECK (true);`
    },
    {
      name: 'Allow anonymous select post_tags',
      sql: `CREATE POLICY "Allow anonymous select post_tags" ON post_tags
FOR SELECT TO anon
USING (true);`
    }
  ];
  
  for (const policy of policies) {
    try {
      console.log(`📝 创建策略: ${policy.name}`);
      const { error } = await supabase.rpc('exec_sql', { sql: policy.sql });
      
      if (error) {
        if (error.message.includes('already exists')) {
          console.log(`⚠️  策略已存在: ${policy.name}`);
        } else {
          console.error(`❌ 创建策略失败: ${policy.name}`, error.message);
        }
      } else {
        console.log(`✅ 成功创建策略: ${policy.name}`);
      }
    } catch (err) {
      console.error(`❌ 策略创建错误: ${policy.name}`, err.message);
    }
  }
  
  console.log('\n🎉 RLS 策略设置完成！');
  console.log('💡 现在可以运行: npm run import-all');
}

// 运行设置
setupRLSPolicies();
