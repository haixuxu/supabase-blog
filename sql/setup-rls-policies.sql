-- 设置 RLS 策略以允许文章导入
-- 在 Supabase Dashboard 的 SQL 编辑器中运行这些命令

-- 1. 允许匿名用户插入文章
CREATE POLICY "Allow anonymous insert posts" ON posts
FOR INSERT TO anon
WITH CHECK (true);

-- 2. 允许匿名用户查看已发布的文章
CREATE POLICY "Allow anonymous select published posts" ON posts
FOR SELECT TO anon
USING (published = true);

-- 3. 允许匿名用户插入分类
CREATE POLICY "Allow anonymous insert categories" ON categories
FOR INSERT TO anon
WITH CHECK (true);

-- 4. 允许匿名用户查看分类
CREATE POLICY "Allow anonymous select categories" ON categories
FOR SELECT TO anon
USING (true);

-- 5. 允许匿名用户插入标签
CREATE POLICY "Allow anonymous insert tags" ON tags
FOR INSERT TO anon
WITH CHECK (true);

-- 6. 允许匿名用户查看标签
CREATE POLICY "Allow anonymous select tags" ON tags
FOR SELECT TO anon
USING (true);

-- 7. 允许匿名用户插入文章分类关联
CREATE POLICY "Allow anonymous insert post_categories" ON post_categories
FOR INSERT TO anon
WITH CHECK (true);

-- 8. 允许匿名用户查看文章分类关联
CREATE POLICY "Allow anonymous select post_categories" ON post_categories
FOR SELECT TO anon
USING (true);

-- 9. 允许匿名用户插入文章标签关联
CREATE POLICY "Allow anonymous insert post_tags" ON post_tags
FOR INSERT TO anon
WITH CHECK (true);

-- 10. 允许匿名用户查看文章标签关联
CREATE POLICY "Allow anonymous select post_tags" ON post_tags
FOR SELECT TO anon
USING (true);
