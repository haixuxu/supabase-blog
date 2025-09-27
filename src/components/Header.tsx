import Link from 'next/link'
import ClientHeader from './ClientHeader'

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" prefetch={true} className="text-2xl font-bold text-gray-900">
              我的博客
            </Link>
          </div>

          <ClientHeader />
        </div>
      </div>
    </header>
  )
}
