export default function DebugPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">调试页面</h1>
        <p className="text-gray-600 mb-4">如果你能看到这个页面，说明基本功能正常。</p>
        <div className="space-y-2">
          <div>时间: {new Date().toLocaleString()}</div>
          <div>环境: {process.env.NODE_ENV}</div>
          <div>Supabase URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? '已配置' : '未配置'}</div>
        </div>
        <div className="mt-8">
          <a href="/" className="text-blue-600 hover:text-blue-800">返回首页</a>
        </div>
      </div>
    </div>
  )
}
