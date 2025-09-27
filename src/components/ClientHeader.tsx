'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import AuthModal from './AuthModal'
import SearchBar from './SearchBar'
import ThemeToggle from './ThemeToggle'
import Link from 'next/link'

export default function ClientHeader() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <>
      <div className="flex-1 max-w-lg mx-4">
        <SearchBar />
      </div>

      <nav className="hidden md:flex space-x-8">
        <Link href="/" prefetch={true} className="text-gray-700 hover:text-gray-900">
          首页
        </Link>
        <Link href="/posts" prefetch={true} className="text-gray-700 hover:text-gray-900">
          文章
        </Link>
        <Link href="/categories" prefetch={true} className="text-gray-700 hover:text-gray-900">
          分类
        </Link>
        <Link href="/tags" prefetch={true} className="text-gray-700 hover:text-gray-900">
          标签
        </Link>
        <Link href="/about" prefetch={true} className="text-gray-700 hover:text-gray-900">
          关于
        </Link>
      </nav>

      <div className="flex items-center space-x-4">
        <ThemeToggle />
        
        {user ? (
          <div className="flex items-center space-x-4">
            <Link
              href="/dashboard"
              prefetch={true}
              className="text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              管理
            </Link>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {user.email}
            </span>
            <button
              onClick={handleSignOut}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
            >
              退出
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            登录/注册
          </button>
        )}
      </div>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  )
}
