'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

interface ImageUploadProps {
  onImageSelect: (url: string) => void
  currentImage?: string
}

export default function ImageUpload({ onImageSelect, currentImage }: ImageUploadProps) {
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)

  const handleFileSelect = async (file: File) => {
    if (file.type.startsWith('image/')) {
      setUploading(true)
      try {
        // 检查文件大小 (10MB 限制)
        if (file.size > 10 * 1024 * 1024) {
          alert('文件大小不能超过 10MB')
          setUploading(false)
          return
        }

        // 生成唯一的文件名
        const fileExt = file.name.split('.').pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
        const filePath = `blog-images/${fileName}`

        // 首先检查存储桶是否存在
        const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets()
        
        if (bucketsError) {
          console.error('Error checking buckets:', bucketsError)
          alert('无法访问存储服务，请检查配置')
          return
        }

        const imagesBucket = buckets?.find(bucket => bucket.name === 'images')
        if (!imagesBucket) {
          console.error('Images bucket not found, using fallback method')
          // 使用 base64 作为备用方案
          const reader = new FileReader()
          reader.onload = (e) => {
            const base64 = e.target?.result as string
            onImageSelect(base64)
          }
          reader.readAsDataURL(file)
          setUploading(false)
          return
        }

        // 上传到 Supabase Storage
        const { data, error } = await supabase.storage
          .from('images')
          .upload(filePath, file)

        if (error) {
          console.error('Error uploading image:', error)
          if (error.message.includes('not found')) {
            alert('存储桶不存在，请联系管理员创建 images 存储桶')
          } else {
            alert(`图片上传失败: ${error.message}`)
          }
          return
        }

        // 获取公开URL
        const { data: { publicUrl } } = supabase.storage
          .from('images')
          .getPublicUrl(filePath)

        onImageSelect(publicUrl)
      } catch (error) {
        console.error('Error uploading image:', error)
        alert('图片上传失败，请重试')
      } finally {
        setUploading(false)
      }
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
            disabled={uploading}
            className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-700 disabled:opacity-50"
          >
            ×
          </button>
        </div>
      ) : (
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragOver
              ? 'border-blue-500 bg-blue-50'
              : uploading
              ? 'border-yellow-500 bg-yellow-50'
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
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <div className="text-sm text-gray-600">上传中...</div>
              </>
            ) : (
              <>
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
                      disabled={uploading}
                    />
                  </label>
                </div>
                <p className="text-xs text-gray-500">
                  PNG, JPG, GIF 最大 10MB
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
