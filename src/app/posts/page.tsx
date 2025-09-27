import { getPublishedPosts } from '@/lib/blog'
import PostListWithPagination from '@/components/PostListWithPagination'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '所有文章 - 我的博客',
  description: '探索我们的所有文章内容，涵盖技术、生活、学习等各个方面',
  openGraph: {
    title: '所有文章 - 我的博客',
    description: '探索我们的所有文章内容，涵盖技术、生活、学习等各个方面',
    type: 'website',
  },
}

export default async function PostsPage() {
  // 服务端获取数据
  const posts = await getPublishedPosts()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">所有文章</h1>
          <p className="text-gray-600 dark:text-gray-400">探索我们的所有文章内容</p>
        </div>

        <PostListWithPagination posts={posts} />
      </div>
    </div>
  )
}
