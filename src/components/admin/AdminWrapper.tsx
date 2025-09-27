'use client'

import AdminLayout from './AdminLayout'

interface AdminWrapperProps {
  children: React.ReactNode
}

export default function AdminWrapper({ children }: AdminWrapperProps) {
  return (
    <AdminLayout>
      {children}
    </AdminLayout>
  )
}
