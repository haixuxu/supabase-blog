'use client'

import { useState } from 'react'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import MarkdownEditor from '@/components/MarkdownEditor'

const sampleMarkdown = `# Markdown 测试页面

这是一个 **Markdown** 测试页面，展示博客的 Markdown 功能。

## 功能特性

- ✅ **粗体文本**
- ✅ *斜体文本*
- ✅ \`行内代码\`
- ✅ [链接](https://example.com)
- ✅ 图片支持
- ✅ 表格支持
- ✅ 代码块支持

## 代码示例

\`\`\`javascript
function hello() {
  console.log("Hello, Markdown!");
}
\`\`\`

## 表格示例

| 功能 | 状态 | 说明 |
|------|------|------|
| 粗体 | ✅ | 支持 **text** |
| 斜体 | ✅ | 支持 *text* |
| 代码 | ✅ | 支持 \`code\` |
| 链接 | ✅ | 支持 [text](url) |

## 引用

> 这是一个引用块
> 可以包含多行内容

## 列表

1. 有序列表项 1
2. 有序列表项 2
3. 有序列表项 3

- 无序列表项 1
- 无序列表项 2
- 无序列表项 3

---

**测试完成！** 所有 Markdown 功能都正常工作。
`

export default function TestMarkdownPage() {
  const [markdown, setMarkdown] = useState(sampleMarkdown)

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Markdown 功能测试</h1>
          <p className="text-gray-600">测试博客的 Markdown 渲染和编辑功能</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 编辑器 */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">编辑器</h2>
            <MarkdownEditor
              value={markdown}
              onChange={setMarkdown}
              placeholder="输入 Markdown 内容..."
              className="h-96"
            />
          </div>

          {/* 预览 */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">预览</h2>
            <div className="bg-white rounded-lg shadow p-6 h-96 overflow-y-auto">
              <MarkdownRenderer content={markdown} />
            </div>
          </div>
        </div>

        {/* 功能说明 */}
        <div className="mt-12 bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">支持的功能</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h3 className="font-medium text-gray-700">基础格式</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 标题 (H1-H6)</li>
                <li>• 粗体 **text**</li>
                <li>• 斜体 *text*</li>
                <li>• 删除线 ~~text~~</li>
                <li>• 行内代码 `code`</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-gray-700">列表和引用</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 有序列表</li>
                <li>• 无序列表</li>
                <li>• 引用块 > text</li>
                <li>• 分割线 ---</li>
                <li>• 任务列表</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-gray-700">高级功能</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 代码块 ```</li>
                <li>• 表格</li>
                <li>• 链接 [text](url)</li>
                <li>• 图片 ![alt](url)</li>
                <li>• 语法高亮</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
