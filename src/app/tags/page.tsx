import { Tag } from '@/types/database'
import { getTags } from '@/lib/blog'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '文章标签 - 我的博客',
  description: '浏览所有文章标签，快速找到您感兴趣的内容',
  openGraph: {
    title: '文章标签 - 我的博客',
    description: '浏览所有文章标签，快速找到您感兴趣的内容',
    type: 'website',
  },
}

export default async function TagsPage() {
  // 服务端获取数据
  const tags = await getTags()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">文章标签</h1>
          <p className="text-gray-600 dark:text-gray-400">浏览所有文章标签</p>
        </div>

        {tags.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">暂无标签</h3>
            <p className="text-gray-600 dark:text-gray-400">还没有创建任何标签。</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-4">
            {tags.map((tag) => (
              <div
                key={tag.id}
                className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium hover:shadow-md transition-shadow cursor-pointer"
                style={{
                  backgroundColor: `${tag.color}20`,
                  color: tag.color,
                  border: `1px solid ${tag.color}40`
                }}
              >
                #{tag.name}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
