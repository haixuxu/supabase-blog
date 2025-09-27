export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">测试页面</h1>
        <p className="text-gray-600">如果你能看到这个页面，说明基本功能正常。</p>
        <div className="mt-8">
          <a href="/" className="text-blue-600 hover:text-blue-800">返回首页</a>
        </div>
      </div>
    </div>
  )
}
