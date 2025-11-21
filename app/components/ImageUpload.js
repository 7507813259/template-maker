'use client'
import { useState, useRef } from 'react'

export default function ImageUpload({ onImageUpload }) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    if (file) {
      handleFile(file)
    }
  }

  const handleFile = (file) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        onImageUpload({
          url: e.target.result,
          name: file.name,
          file: file
        })
      }
      reader.readAsDataURL(file)
    } else {
      alert('Please upload an image file')
    }
  }

  return (
    <section className="upload-section">
      <h2>Upload Your Image</h2>
      <div 
        className={`upload-area ${isDragging ? 'active' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="upload-icon">
          📁
        </div>
        <p>Drag & drop your image here or click to browse</p>
        <p className="upload-hint">Supports: JPG, PNG, WebP</p>
      </div>
      
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInput}
        accept="image/*"
        style={{ display: 'none' }}
      />
    </section>
  )
}