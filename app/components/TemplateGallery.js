'use client'
import { useState, useEffect } from 'react'

const defaultTemplates = [
  {
    id: 1,
    name: 'Modern Frame',
    preview: '/templates/template1.png',
    description: 'Clean modern frame with shadow effects',
    type: 'frame',
    applyMode: 'frame'
  },
  {
    id: 2,
    name: 'Vintage Overlay',
    preview: '/templates/template2.png',
    description: 'Vintage texture overlay',
    type: 'overlay',
    applyMode: 'overlay',
    opacity: 0.6
  },
  {
    id: 3,
    name: 'Watermark Style',
    preview: '/templates/template3.png',
    description: 'Subtle watermark in corner',
    type: 'watermark',
    applyMode: 'overlay'
  },
  {
    id: 4,
    name: 'Elegant Border',
    preview: '/templates/template4.png',
    description: 'Elegant border frame',
    type: 'frame',
    applyMode: 'frame'
  }
]

export default function TemplateGallery({ onTemplateSelect, selectedTemplate }) {

  // ✅ Initialize templates using lazy initializer
  const [templates, setTemplates] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTemplates = localStorage.getItem('customTemplates')
      if (savedTemplates) {
        try {
          const customTemplates = JSON.parse(savedTemplates)
          return [...defaultTemplates, ...customTemplates]
        } catch (error) {
          console.error('Error loading custom templates:', error)
        }
      }
    }
    return defaultTemplates
  })

  return (
    <section className="templates-section">
      <h2>Choose a Template</h2>
      <div className="templates-grid">
        {templates.map(template => (
          <div
            key={template.id}
            className={`template-card ${
              selectedTemplate?.id === template.id ? 'active' : ''
            }`}
            onClick={() => onTemplateSelect(template)}
          >
            <div className="template-preview">
              <img
                src={template.preview}
                alt={template.name}
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'block'
                }}
              />
              <div className="template-placeholder" style={{ display: 'none' }}>
                <span>Template Preview</span>
                <small>{template.type || 'frame'}</small>
              </div>
            </div>
            <div className="template-info">
              <h3>{template.name}</h3>
              <p>{template.description}</p>
              <div className="template-meta">
                <span className="template-type">{template.type || 'frame'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
