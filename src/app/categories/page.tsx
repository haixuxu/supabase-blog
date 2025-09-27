import { Category } from '@/types/database'
import { getCategories } from '@/lib/blog'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '文章分类 - 我的博客',
  description: '浏览所有文章分类，找到您感兴趣的内容',
  openGraph: {
    title: '文章分类 - 我的博客',
    description: '浏览所有文章分类，找到您感兴趣的内容',
    type: 'website',
  },
}

export default async function CategoriesPage() {
  // 服务端获取数据
  const categories = await getCategories()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">文章分类</h1>
          <p className="text-gray-600 dark:text-gray-400">浏览所有文章分类</p>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">暂无分类</h3>
            <p className="text-gray-600 dark:text-gray-400">还没有创建任何分类。</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <div key={category.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {category.name}
                </h3>
                {category.description && (
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {category.description}
                  </p>
                )}
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  创建时间：{new Date(category.created_at).toLocaleDateString('zh-CN')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
