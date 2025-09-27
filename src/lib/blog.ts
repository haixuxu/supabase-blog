import { supabase } from './supabase'
import { Post, PostInsert, PostUpdate, PostWithDetails, Category, Tag } from '@/types/database'

// 获取所有已发布的文章
export async function getPublishedPosts(): Promise<PostWithDetails[]> {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      categories:post_categories(
        category:categories(*)
      ),
      tags:post_tags(
        tag:tags(*)
      )
    `)
    .eq('published', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching posts:', error)
    return []
  }

  return data.map(post => ({
    ...post,
    categories: post.categories.map((pc: any) => pc.category),
    tags: post.tags.map((pt: any) => pt.tag)
  }))
}

// 根据slug获取单篇文章
export async function getPostBySlug(slug: string): Promise<PostWithDetails | null> {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      categories:post_categories(
        category:categories(*)
      ),
      tags:post_tags(
        tag:tags(*)
      )
    `)
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (error) {
    console.error('Error fetching post:', error)
    return null
  }

  return {
    ...data,
    categories: data.categories.map((pc: any) => pc.category),
    tags: data.tags.map((pt: any) => pt.tag)
  }
}

// 根据ID获取单篇文章（用于编辑）
export async function getPostById(id: string): Promise<PostWithDetails | null> {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      categories:post_categories(
        category:categories(*)
      ),
      tags:post_tags(
        tag:tags(*)
      )
    `)
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching post:', error)
    return null
  }

  return {
    ...data,
    categories: data.categories.map((pc: any) => pc.category),
    tags: data.tags.map((pt: any) => pt.tag)
  }
}

// 获取用户的所有文章（包括草稿）
export async function getUserPosts(userId: string): Promise<PostWithDetails[]> {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      categories:post_categories(
        category:categories(*)
      ),
      tags:post_tags(
        tag:tags(*)
      )
    `)
    .eq('author_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching user posts:', error)
    return []
  }

  return data.map(post => ({
    ...post,
    categories: post.categories.map((pc: any) => pc.category),
    tags: post.tags.map((pt: any) => pt.tag)
  }))
}

// 创建新文章
export async function createPost(post: PostInsert): Promise<Post | null> {
  console.log('Creating post with data:', post)
  
  const { data, error } = await supabase
    .from('posts')
    .insert(post)
    .select()
    .single()

  if (error) {
    console.error('Error creating post:', error)
    console.error('Error details:', {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code
    })
    return null
  }

  console.log('Post created successfully:', data)
  return data
}

// 更新文章
export async function updatePost(id: string, updates: PostUpdate): Promise<Post | null> {
  const { data, error } = await supabase
    .from('posts')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating post:', error)
    return null
  }

  return data
}

// 删除文章
export async function deletePost(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting post:', error)
    return false
  }

  return true
}

// 获取所有分类
export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching categories:', error)
    return []
  }

  return data
}

// 获取所有标签
export async function getTags(): Promise<Tag[]> {
  const { data, error } = await supabase
    .from('tags')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching tags:', error)
    return []
  }

  return data
}

// 设置文章的分类
export async function setPostCategories(postId: string, categoryIds: string[]): Promise<boolean> {
  // 先删除现有的分类关联
  await supabase
    .from('post_categories')
    .delete()
    .eq('post_id', postId)

  // 插入新的分类关联
  if (categoryIds.length > 0) {
    const { error } = await supabase
      .from('post_categories')
      .insert(categoryIds.map(categoryId => ({
        post_id: postId,
        category_id: categoryId
      })))

    if (error) {
      console.error('Error setting post categories:', error)
      return false
    }
  }

  return true
}

// 设置文章的标签
export async function setPostTags(postId: string, tagIds: string[]): Promise<boolean> {
  // 先删除现有的标签关联
  await supabase
    .from('post_tags')
    .delete()
    .eq('post_id', postId)

  // 插入新的标签关联
  if (tagIds.length > 0) {
    const { error } = await supabase
      .from('post_tags')
      .insert(tagIds.map(tagId => ({
        post_id: postId,
        tag_id: tagId
      })))

    if (error) {
      console.error('Error setting post tags:', error)
      return false
    }
  }

  return true
}

// 生成唯一的slug
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

// 分类管理函数
export async function createCategory(category: CategoryInsert): Promise<Category | null> {
  const { data, error } = await supabase
    .from('categories')
    .insert(category)
    .select()
    .single()

  if (error) {
    console.error('Error creating category:', error)
    return null
  }

  return data
}

export async function updateCategory(id: string, updates: CategoryUpdate): Promise<Category | null> {
  const { data, error } = await supabase
    .from('categories')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating category:', error)
    return null
  }

  return data
}

export async function deleteCategory(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting category:', error)
    return false
  }

  return true
}

// 标签管理函数
export async function createTag(tag: TagInsert): Promise<Tag | null> {
  const { data, error } = await supabase
    .from('tags')
    .insert(tag)
    .select()
    .single()

  if (error) {
    console.error('Error creating tag:', error)
    return null
  }

  return data
}

export async function updateTag(id: string, updates: TagUpdate): Promise<Tag | null> {
  const { data, error } = await supabase
    .from('tags')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating tag:', error)
    return null
  }

  return data
}

export async function deleteTag(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('tags')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting tag:', error)
    return false
  }

  return true
}
