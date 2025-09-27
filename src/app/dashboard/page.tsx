'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { PostWithDetails } from '@/types/database'
import { getUserPosts, deletePost } from '@/lib/blog'
import Link from 'next/link'

export default function DashboardPage() {
  const { user, signOut } = useAuth()
  const [posts, setPosts] = useState<PostWithDetails[]>([])
  const [postsLoading, setPostsLoading] = useState(true)

  useEffect(() => {
    if (user) {
      const fetchPosts = async () => {
        const data = await getUserPosts(user.id)
        setPosts(data)
        setPostsLoading(false)
      }
      fetchPosts()
    }
  }, [user])

  const handleSignOut = async () => {
    await signOut()
  }

  const handleDeletePost = async (postId: string) => {
    if (confirm('确定要删除这篇文章吗？此操作无法撤销。')) {
      const success = await deletePost(postId)
      if (success) {
        // 重新加载文章列表
        const data = await getUserPosts(user!.id)
        setPosts(data)
      }
    }
  }

  if (postsLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">请先登录</h1>
          <p className="text-gray-600">您需要登录才能访问管理后台</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">管理后台</h1>
          <p className="text-gray-600">管理您的文章和内容</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">我的文章</h2>
            <Link
              href="/dashboard/posts/new"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              写新文章
            </Link>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">您还没有创建任何文章</p>
              <Link
                href="/dashboard/posts/new"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                开始写第一篇文章
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        <Link
                          href={`/posts/${post.slug}`}
                          className="hover:text-blue-600"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-gray-600 text-sm mb-2">
                        {post.excerpt || '暂无摘要'}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className={`px-2 py-1 rounded text-xs ${
                          post.published 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {post.published ? '已发布' : '草稿'}
                        </span>
                        <span>
                          {new Date(post.created_at).toLocaleDateString('zh-CN')}
                        </span>
                        <div className="flex space-x-2">
                          {post.categories.map((category) => (
                            <span
                              key={category.id}
                              className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
                            >
                              {category.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <Link
                        href={`/dashboard/posts/${post.id}/edit`}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        编辑
                      </Link>
                      <button 
                        onClick={() => handleDeletePost(post.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        删除
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">文章统计</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">总文章数</span>
                <span className="font-medium">{posts.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">已发布</span>
                <span className="font-medium text-green-600">
                  {posts.filter(p => p.published).length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">草稿</span>
                <span className="font-medium text-yellow-600">
                  {posts.filter(p => !p.published).length}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">快速操作</h3>
            <div className="space-y-2">
              <Link
                href="/dashboard/posts/new"
                className="block w-full text-center bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
              >
                写新文章
              </Link>
              <Link
                href="/dashboard/categories"
                className="block w-full text-center border border-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-50 transition-colors"
              >
                管理分类
              </Link>
              <Link
                href="/dashboard/tags"
                className="block w-full text-center border border-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-50 transition-colors"
              >
                管理标签
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">系统信息</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div>用户：{user.email}</div>
              <div>登录时间：{new Date().toLocaleDateString('zh-CN')}</div>
              <button
                onClick={handleSignOut}
                className="block w-full text-center bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors mt-4"
              >
                退出登录
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}