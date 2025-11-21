'use client'
import { useState } from 'react'
import ImageUpload from './components/ImageUpload'
import TemplateGallery from './components/TemplateGallery'
import TemplatePreview from './components/TemplatePreview'
import TemplateManager from './components/TemplateManager'

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState(null)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [showTemplateManager, setShowTemplateManager] = useState(false)

  return (
    <div className="container">
      <header className="header">
        <h1>Image Template Application</h1>
        <p>Upload images and apply beautiful templates</p>
      </header>

      <main className="main-content">
        <ImageUpload onImageUpload={setUploadedImage} />
        
        {uploadedImage && (
          <>
            <TemplateGallery 
              onTemplateSelect={setSelectedTemplate}
              selectedTemplate={selectedTemplate}
            />
            
            <TemplatePreview 
              image={uploadedImage}
              template={selectedTemplate}
            />
          </>
        )}

        <div className="manager-section">
          <button 
            className="btn btn-secondary"
            onClick={() => setShowTemplateManager(!showTemplateManager)}
          >
            {showTemplateManager ? 'Hide' : 'Manage'} Templates
          </button>
          
          {showTemplateManager && <TemplateManager />}
        </div>
      </main>
    </div>
  )
}