'use client'

import { useAuth } from '@/hooks/useAuth'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { memo, useMemo, useCallback } from 'react'

interface AdminLayoutProps {
  children: React.ReactNode
}

// 导航菜单组件，使用 memo 避免不必要的重新渲染
const NavigationMenu = memo(({ 
  navigation, 
  isActive, 
  user 
}: { 
  navigation: Array<{name: string, href: string, icon: string}>, 
  isActive: (href: string) => boolean,
  user: any 
}) => {
  return (
    <>
      {/* Logo */}
      <div className="flex items-center mb-8">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mr-3">
          <span className="text-white font-bold text-lg">B</span>
        </div>
        <h1 className="text-xl font-bold text-gray-900">博客管理</h1>
      </div>

      {/* 导航菜单 */}
      <nav className="space-y-2">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            prefetch={true}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive(item.href)
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </>
  )
})

NavigationMenu.displayName = 'NavigationMenu'

// 用户信息组件，使用 memo 避免不必要的重新渲染
const UserInfo = memo(({ user, signOut }: { user: any, signOut: () => Promise<void> }) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200/50">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-medium">
            {user.email?.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-gray-900 truncate">
            {user.email}
          </div>
        </div>
      </div>
      
      {/* 查看网站按钮 */}
      <Link
        href="/"
        prefetch={true}
        className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors mb-2"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
        <span>查看网站</span>
      </Link>
      
      {/* 退出按钮 */}
      <button
        onClick={signOut}
        className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        <span>退出登录</span>
      </button>
    </div>
  )
})

UserInfo.displayName = 'UserInfo'

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { user, loading, signOut } = useAuth()
  const pathname = usePathname()

  // 使用 useMemo 缓存导航数据，避免每次重新创建
  const navigation = useMemo(() => [
    { name: '概览', href: '/dashboard', icon: '📊' },
    { name: '文章', href: '/dashboard/posts', icon: '📝' },
    { name: '写文章', href: '/dashboard/posts/new', icon: '✍️' },
    { name: '分类', href: '/dashboard/categories', icon: '📁' },
    { name: '标签', href: '/dashboard/tags', icon: '🏷️' }
  ], [])

  // 使用 useMemo 缓存 isActive 函数，只在 pathname 变化时重新创建
  const isActive = useMemo(() => (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard'
    }
    return pathname.startsWith(href)
  }, [pathname])

  // 使用 useCallback 缓存 signOut 函数，避免不必要的重新渲染
  const handleSignOut = useCallback(async () => {
    await signOut()
  }, [signOut])

  // 显示加载状态
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white font-bold text-xl">B</span>
          </div>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    )
  }

  // 用户未登录
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center bg-white rounded-2xl shadow-xl p-8 max-w-md mx-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">请先登录</h1>
          <p className="text-gray-600">您需要登录才能访问管理后台</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="flex">
        {/* 侧边栏导航 */}
        <div className="w-64 bg-white/80 backdrop-blur-sm shadow-lg border-r border-gray-200/50 min-h-screen sticky top-0">
          <div className="p-6">
            <NavigationMenu 
              navigation={navigation} 
              isActive={isActive} 
              user={user} 
            />
          </div>

          <UserInfo user={user} signOut={handleSignOut} />
        </div>

        {/* 主要内容区域 */}
        <div className="flex-1">
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
