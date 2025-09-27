'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { PostWithDetails } from '@/types/database'
import { getUserPosts, deletePost } from '@/lib/blog'
import Link from 'next/link'

export default function PostsPage() {
  const { user } = useAuth()
  const [posts, setPosts] = useState<PostWithDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    if (user) {
      fetchPosts()
    }
  }, [user])

  const fetchPosts = async () => {
    try {
      const data = await getUserPosts(user!.id)
      setPosts(data)
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePost = async (postId: string) => {
    if (confirm('确定要删除这篇文章吗？此操作无法撤销。')) {
      const success = await deletePost(postId)
      if (success) {
        setPosts(posts.filter(post => post.id !== postId))
      }
    }
  }

  const filteredPosts = posts.filter(post => {
    const matchesFilter = filter === 'all' || 
      (filter === 'published' && post.published) ||
      (filter === 'draft' && !post.published)
    
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (post.excerpt && post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()))
    
    return matchesFilter && matchesSearch
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div>
        {/* 操作按钮 */}
        <div className="mb-8 flex justify-end">
          <Link
            href="/dashboard/posts/new"
            prefetch={true}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            写新文章
          </Link>
        </div>

        {/* 筛选和搜索 */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              {/* 筛选器 */}
              <div className="flex space-x-1">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    filter === 'all'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  全部 ({posts.length})
                </button>
                <button
                  onClick={() => setFilter('published')}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    filter === 'published'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  已发布 ({posts.filter(p => p.published).length})
                </button>
                <button
                  onClick={() => setFilter('draft')}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    filter === 'draft'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  草稿 ({posts.filter(p => !p.published).length})
                </button>
              </div>

              {/* 搜索框 */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="搜索文章..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>
          </div>

          {/* 文章列表 */}
          <div className="divide-y divide-gray-200">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">没有找到文章</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm ? '尝试调整搜索条件' : '开始创建您的第一篇文章'}
                </p>
                {!searchTerm && (
                  <div className="mt-6">
                    <Link
                      href="/dashboard/posts/new"
                      prefetch={true}
                      className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    >
                      <svg className="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      写新文章
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              filteredPosts.map((post) => (
                <div key={post.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg font-medium text-gray-900">
                          <Link
                            href={`/posts/${post.slug}`}
                            prefetch={true}
                            className="hover:text-blue-600"
                          >
                            {post.title}
                          </Link>
                        </h3>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          post.published 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {post.published ? '已发布' : '草稿'}
                        </span>
                      </div>
                      
                      {post.excerpt && (
                        <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}
                      
                      <div className="mt-3 flex items-center space-x-4 text-sm text-gray-500">
                        <span>
                          {new Date(post.created_at).toLocaleDateString('zh-CN')}
                        </span>
                        {post.updated_at !== post.created_at && (
                          <span>
                            更新于 {new Date(post.updated_at).toLocaleDateString('zh-CN')}
                          </span>
                        )}
                        {post.categories.length > 0 && (
                          <div className="flex space-x-1">
                            {post.categories.map((category) => (
                              <span
                                key={category.id}
                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                              >
                                {category.name}
                              </span>
                            ))}
                          </div>
                        )}
                        {post.tags.length > 0 && (
                          <div className="flex space-x-1">
                            {post.tags.map((tag) => (
                              <span
                                key={tag.id}
                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
                                style={{
                                  backgroundColor: `${tag.color}20`,
                                  color: tag.color
                                }}
                              >
                                #{tag.name}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="ml-4 flex items-center space-x-2">
                      <Link
                        href={`/dashboard/posts/${post.id}/edit`}
                        prefetch={true}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        编辑
                      </Link>
                      <span className="text-gray-300">|</span>
                      <button 
                        onClick={() => handleDeletePost(post.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        删除
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
