import { notFound } from 'next/navigation'
import { getPostBySlug } from '@/lib/blog'
import Link from 'next/link'
import Comments from '@/components/Comments'
import Analytics from '@/components/Analytics'
import { Metadata } from 'next'

interface PostPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: '文章未找到',
      description: '您访问的文章不存在'
    }
  }

  return {
    title: `${post.title} - 我的博客`,
    description: post.excerpt || post.title,
    openGraph: {
      title: post.title,
      description: post.excerpt || post.title,
      type: 'article',
      publishedTime: post.created_at,
      modifiedTime: post.updated_at,
      authors: [post.author_id || ''],
      images: post.cover_image_url ? [post.cover_image_url] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt || post.title,
      images: post.cover_image_url ? [post.cover_image_url] : [],
    }
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          {post.cover_image_url && (
            <div className="aspect-video overflow-hidden">
              <img
                src={post.cover_image_url}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {post.categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full hover:bg-blue-200 transition-colors"
                >
                  {category.name}
                </Link>
              ))}
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {post.title}
            </h1>

            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="inline-block text-sm px-3 py-1 rounded"
                  style={{ 
                    backgroundColor: `${tag.color}20`,
                    color: tag.color
                  }}
                >
                  #{tag.name}
                </span>
              ))}
            </div>

            <div className="text-sm text-gray-500 mb-8">
              <time dateTime={post.created_at}>
                发布时间：{new Date(post.created_at).toLocaleDateString('zh-CN')}
              </time>
              {post.updated_at !== post.created_at && (
                <span className="ml-4">
                  更新时间：{new Date(post.updated_at).toLocaleDateString('zh-CN')}
                </span>
              )}
            </div>

            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </article>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            ← 返回首页
          </Link>
        </div>

        {/* 统计信息 */}
        <div className="mt-8">
          <Analytics postId={post.id} />
        </div>

        {/* 评论区域 */}
        <div className="mt-12">
          <Comments postId={post.id} />
        </div>
      </div>
    </div>
  )
}
