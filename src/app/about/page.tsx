export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">关于这个博客系统</h1>
          
          <div className="prose max-w-none">
            <h2>技术栈</h2>
            <p>这个博客系统使用了以下现代化技术栈构建：</p>
            <ul>
              <li><strong>前端：</strong>Next.js 14 + React + TypeScript + Tailwind CSS</li>
              <li><strong>后端：</strong>Supabase (PostgreSQL + Auth + Storage)</li>
              <li><strong>部署：</strong>支持 Vercel 一键部署</li>
            </ul>

            <h2>主要功能</h2>
            <ul>
              <li>✅ 用户注册和登录系统</li>
              <li>✅ 文章的创建、编辑、删除</li>
              <li>✅ 文章分类和标签管理</li>
              <li>✅ 响应式设计，支持移动端</li>
              <li>✅ 现代化的UI界面</li>
              <li>✅ 图片上传功能</li>
              <li>✅ 文章草稿和发布状态</li>
              <li>✅ 安全的权限控制</li>
            </ul>

            <h2>如何使用</h2>
            <ol>
              <li>点击右上角的"登录/注册"按钮创建账户</li>
              <li>登录后可以访问"管理"页面</li>
              <li>在管理页面可以创建、编辑、删除文章</li>
              <li>为文章选择合适的分类和标签</li>
              <li>设置文章为草稿或立即发布</li>
            </ol>

            <h2>开发说明</h2>
            <p>这个项目展示了如何使用 Supabase 和 Next.js 构建一个完整的博客系统。所有代码都是开源的，您可以自由使用和修改。</p>

            <h2>特色功能</h2>
            <ul>
              <li><strong>实时数据：</strong>基于 Supabase 的实时数据库</li>
              <li><strong>类型安全：</strong>完整的 TypeScript 类型定义</li>
              <li><strong>性能优化：</strong>服务端渲染和静态生成</li>
              <li><strong>安全可靠：</strong>Row Level Security 策略</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
