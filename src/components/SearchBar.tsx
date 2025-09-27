'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { PostWithDetails } from '@/types/database'
import { getPublishedPosts } from '@/lib/blog'

interface SearchBarProps {
  onResults?: (results: PostWithDetails[]) => void
  placeholder?: string
}

export default function SearchBar({ onResults, placeholder = "搜索文章..." }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<PostWithDetails[]>([])
  const [loading, setLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (query.length > 2) {
      setLoading(true)
      const searchPosts = async () => {
        const allPosts = await getPublishedPosts()
        const filtered = allPosts.filter(post => 
          post.title.toLowerCase().includes(query.toLowerCase()) ||
          post.excerpt?.toLowerCase().includes(query.toLowerCase()) ||
          post.content.toLowerCase().includes(query.toLowerCase())
        )
        setResults(filtered)
        setLoading(false)
        onResults?.(filtered)
      }
      searchPosts()
    } else {
      setResults([])
      onResults?.([])
    }
  }, [query, onResults])

  const handleResultClick = (slug: string) => {
    setShowResults(false)
    setQuery('')
    router.push(`/posts/${slug}`)
  }

  return (
    <div className="relative">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowResults(true)}
          onBlur={() => setTimeout(() => setShowResults(false), 200)}
          placeholder={placeholder}
          className="w-full px-4 py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        {loading && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
          </div>
        )}
      </div>

      {showResults && query.length > 2 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-96 overflow-y-auto">
          {results.length === 0 ? (
            <div className="px-4 py-3 text-gray-500 text-sm">
              {loading ? '搜索中...' : '没有找到相关文章'}
            </div>
          ) : (
            <div className="py-1">
              {results.map((post) => (
                <button
                  key={post.id}
                  onClick={() => handleResultClick(post.slug)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 focus:outline-none focus:bg-gray-50"
                >
                  <div className="font-medium text-gray-900 truncate">
                    {post.title}
                  </div>
                  {post.excerpt && (
                    <div className="text-sm text-gray-600 truncate mt-1">
                      {post.excerpt}
                    </div>
                  )}
                  <div className="text-xs text-gray-500 mt-1">
                    {new Date(post.created_at).toLocaleDateString('zh-CN')}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
