import { getPublishedPosts } from '@/lib/blog'
import PostListWithPagination from '@/components/PostListWithPagination'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '我的博客 - 分享技术见解、生活感悟和学习心得',
  description: '欢迎来到我的博客，在这里分享技术见解、生活感悟和学习心得。我们一起成长，一起探索。',
  openGraph: {
    title: '我的博客 - 分享技术见解、生活感悟和学习心得',
    description: '欢迎来到我的博客，在这里分享技术见解、生活感悟和学习心得。我们一起成长，一起探索。',
    type: 'website',
  },
}

export default async function Home() {
  // 服务端获取数据
  const posts = await getPublishedPosts()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            欢迎来到我的博客
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            分享技术见解、生活感悟和学习心得。在这里，我们一起成长，一起探索。
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">最新文章</h2>
          <PostListWithPagination posts={posts} />
        </div>
      </div>
    </div>
  )
}