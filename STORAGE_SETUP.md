# Supabase Storage 设置指南

## 问题说明

当前图片上传功能无法正常工作，因为 Supabase 项目中缺少 `images` 存储桶。

## 解决方案

### 方法 1: 通过 Supabase Dashboard 创建存储桶

1. 访问 [Supabase Dashboard](https://supabase.com/dashboard)
2. 选择你的项目
3. 在左侧菜单中点击 "Storage"
4. 点击 "New bucket" 按钮
5. 输入存储桶名称: `images`
6. 设置为公开存储桶 (Public bucket)
7. 点击 "Create bucket"

### 方法 2: 通过 SQL 创建存储桶

在 Supabase Dashboard 的 SQL Editor 中执行以下 SQL：

```sql
-- 创建存储桶
INSERT INTO storage.buckets (id, name, public)
VALUES ('images', 'images', true);

-- 设置存储桶策略
CREATE POLICY "Public Access" ON storage.objects
FOR SELECT USING (bucket_id = 'images');

CREATE POLICY "Authenticated users can upload" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'images' AND auth.role() = 'authenticated');

CREATE POLICY "Users can update own uploads" ON storage.objects
FOR UPDATE USING (bucket_id = 'images' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete own uploads" ON storage.objects
FOR DELETE USING (bucket_id = 'images' AND auth.uid()::text = (storage.foldername(name))[1]);
```

## 验证设置

创建存储桶后，图片上传功能应该可以正常工作。如果存储桶不存在，系统会自动使用 base64 编码作为备用方案。

## 注意事项

- 确保存储桶设置为公开访问
- 设置适当的 RLS 策略以控制访问权限
- 定期清理不需要的图片文件以节省存储空间
