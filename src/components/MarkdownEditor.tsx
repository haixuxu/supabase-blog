'use client'

import { useState, useEffect } from 'react'
import MarkdownRenderer from './MarkdownRenderer'

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  showPreview?: boolean
}

export default function MarkdownEditor({ 
  value, 
  onChange, 
  placeholder = '请输入 Markdown 内容...',
  className = '',
  showPreview = true
}: MarkdownEditorProps) {
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit')

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value)
  }

  const insertMarkdown = (before: string, after: string = '') => {
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end)
    const newText = value.substring(0, start) + before + selectedText + after + value.substring(end)
    
    onChange(newText)
    
    // 设置光标位置
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + before.length, end + before.length)
    }, 0)
  }

  const toolbarButtons = [
    { label: '粗体', action: () => insertMarkdown('**', '**'), icon: 'B' },
    { label: '斜体', action: () => insertMarkdown('*', '*'), icon: 'I' },
    { label: '代码', action: () => insertMarkdown('`', '`'), icon: '</>' },
    { label: '链接', action: () => insertMarkdown('[链接文本](', ')'), icon: '🔗' },
    { label: '图片', action: () => insertMarkdown('![图片描述](', ')'), icon: '🖼️' },
    { label: '标题', action: () => insertMarkdown('## ', ''), icon: 'H' },
    { label: '列表', action: () => insertMarkdown('- ', ''), icon: '•' },
    { label: '引用', action: () => insertMarkdown('> ', ''), icon: '❝' },
  ]

  return (
    <div className={`border border-gray-300 rounded-lg overflow-hidden ${className}`}>
      {/* 工具栏 */}
      <div className="bg-gray-50 border-b border-gray-200 p-3">
        <div className="flex flex-wrap gap-2 mb-3">
          {toolbarButtons.map((button, index) => (
            <button
              key={index}
              onClick={button.action}
              className="px-3 py-1 text-sm bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors"
              title={button.label}
            >
              {button.icon}
            </button>
          ))}
        </div>
        
        {showPreview && (
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('edit')}
              className={`px-4 py-2 text-sm font-medium ${
                activeTab === 'edit'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              编辑
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-4 py-2 text-sm font-medium ${
                activeTab === 'preview'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              预览
            </button>
          </div>
        )}
      </div>

      {/* 编辑器内容 */}
      <div className="relative">
        {activeTab === 'edit' ? (
          <textarea
            value={value}
            onChange={handleTextareaChange}
            placeholder={placeholder}
            className="w-full h-96 p-4 border-0 resize-none focus:outline-none font-mono text-sm"
            style={{ minHeight: '400px' }}
          />
        ) : (
          <div className="p-4 min-h-96">
            <MarkdownRenderer content={value || '*暂无内容*'} />
          </div>
        )}
      </div>

      {/* 底部信息 */}
      <div className="bg-gray-50 px-4 py-2 text-xs text-gray-500 border-t border-gray-200">
        {activeTab === 'edit' && (
          <div className="flex justify-between">
            <span>支持 Markdown 语法</span>
            <span>{value.length} 字符</span>
          </div>
        )}
        {activeTab === 'preview' && (
          <span>实时预览</span>
        )}
      </div>
    </div>
  )
}
