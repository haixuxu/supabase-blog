'use client'

import { useState } from 'react'

interface ImageUploadProps {
  onImageSelect: (url: string) => void
  currentImage?: string
}

export default function ImageUpload({ onImageSelect, currentImage }: ImageUploadProps) {
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)

  const handleFileSelect = (file: File) => {
    if (file.type.startsWith('image/')) {
      // 这里应该上传到 Supabase Storage
      // 为了演示，我们使用一个占位符URL
      const placeholderUrl = `https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=${encodeURIComponent(file.name)}`
      onImageSelect(placeholderUrl)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700">
        封面图片
      </label>
      
      {currentImage ? (
        <div className="relative">
          <img
            src={currentImage}
            alt="封面图片"
            className="w-full h-48 object-cover rounded-lg border"
          />
          <button
            type="button"
            onClick={() => onImageSelect('')}
            className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-700"
          >
            ×
          </button>
        </div>
      ) : (
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragOver
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <div className="space-y-2">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="text-sm text-gray-600">
              <label className="relative cursor-pointer">
                <span className="font-medium text-blue-600 hover:text-blue-500">
                  点击上传
                </span>
                或拖拽图片到此处
                <input
                  type="file"
                  className="sr-only"
                  accept="image/*"
                  onChange={handleFileInput}
                />
              </label>
            </div>
            <p className="text-xs text-gray-500">
              PNG, JPG, GIF 最大 10MB
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
