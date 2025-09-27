'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

interface PageView {
  id: string
  post_id: string
  ip_address: string
  user_agent: string
  referer: string
  created_at: string
}

interface AnalyticsProps {
  postId: string
}

export default function Analytics({ postId }: AnalyticsProps) {
  const [views, setViews] = useState<PageView[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 记录页面访问
    const recordView = async () => {
      try {
        await supabase
          .from('page_views')
          .insert({
            post_id: postId,
            ip_address: '127.0.0.1', // 在实际应用中，应该从请求中获取真实IP
            user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
            referer: typeof document !== 'undefined' ? document.referrer : ''
          })
      } catch (error) {
        console.error('Error recording page view:', error)
      }
    }

    recordView()
  }, [postId])

  useEffect(() => {
    // 获取访问统计（仅认证用户可见）
    const fetchViews = async () => {
      const { data, error } = await supabase
        .from('page_views')
        .select('*')
        .eq('post_id', postId)
        .order('created_at', { ascending: false })
        .limit(10)

      if (error) {
        console.error('Error fetching views:', error)
      } else {
        setViews(data || [])
      }
      setLoading(false)
    }

    fetchViews()
  }, [postId])

  if (loading) {
    return (
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-2"></div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
        访问统计
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        总访问量: {views.length}
      </p>
      {views.length > 0 && (
        <div className="mt-2 text-xs text-gray-500 dark:text-gray-500">
          最近访问: {new Date(views[0].created_at).toLocaleString('zh-CN')}
        </div>
      )}
    </div>
  )
}
