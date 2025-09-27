'use client'

import { usePathname } from 'next/navigation'
import Header from '@/components/Header'

export default function ConditionalHeader() {
  const pathname = usePathname()
  
  // 如果是管理端页面，不显示 Header
  if (pathname.startsWith('/dashboard')) {
    return null
  }
  
  // 其他页面显示 Header
  return <Header />
}
