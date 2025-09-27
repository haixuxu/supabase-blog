import Link from 'next/link'
import { PostWithDetails } from '@/types/database'

interface PostCardProps {
  post: PostWithDetails
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {post.cover_image_url && (
        <div className="aspect-video overflow-hidden">
          <img
            src={post.cover_image_url}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {post.categories.map((category) => (
            <span
              key={category.id}
              className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
            >
              {category.name}
            </span>
          ))}
        </div>

        <h2 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
          <Link
            href={`/posts/${post.slug}`}
            className="hover:text-blue-600 transition-colors"
            prefetch={false}
          >
            {post.title}
          </Link>
        </h2>

        {post.excerpt && (
          <p className="text-gray-600 mb-4 line-clamp-3">
            {post.excerpt}
          </p>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag.id}
              className="inline-block text-xs px-2 py-1 rounded"
              style={{ 
                backgroundColor: `${tag.color}20`,
                color: tag.color
              }}
            >
              #{tag.name}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <time dateTime={post.created_at}>
            {new Date(post.created_at).toLocaleDateString('zh-CN')}
          </time>
          <Link
            href={`/posts/${post.slug}`}
            className="text-blue-600 hover:text-blue-800 font-medium"
            prefetch={false}
          >
            阅读更多 →
          </Link>
        </div>
      </div>
    </article>
  )
}
