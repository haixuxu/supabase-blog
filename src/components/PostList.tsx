import { PostWithDetails } from '@/types/database'
import PostCard from './PostCard'

interface PostListProps {
  posts: PostWithDetails[]
}

export default function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">暂无文章</h3>
        <p className="text-gray-600 dark:text-gray-400">还没有发布任何文章，请稍后再来查看。</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}
