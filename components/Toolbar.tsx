'use client'

import { useEditor } from './EditorContext'
import { useState, useRef, useEffect } from 'react'

export default function Toolbar() {
  const { setHtmlContent, selectedElement, setSelectedElement, stageRef, triggerRefresh } = useEditor()
  const [showImportModal, setShowImportModal] = useState(false)
  const [pastedHtml, setPastedHtml] = useState('')
  const [clickCount, setClickCount] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [DOMPurify, setDOMPurify] = useState<any>(null)

  useEffect(() => {
    // Import DOMPurify only on client side
    import('dompurify').then((module) => {
      setDOMPurify(module.default)
      console.log('DOMPurify loaded successfully')
    })
  }, [])

  useEffect(() => {
    console.log('Import modal state:', showImportModal)
  }, [showImportModal])

  const sanitizeHtml = (html: string) => {
    if (typeof window !== 'undefined' && DOMPurify) {
      return DOMPurify.sanitize(html)
    }
    return html
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) {
      console.log('No file selected')
      return
    }

    console.log('File selected:', file.name, 'Size:', file.size, 'bytes')
    
    try {
      const text = await file.text()
      console.log('File read successfully, length:', text.length)
      
      const sanitized = sanitizeHtml(text)
      console.log('HTML sanitized, setting content')
      
      setHtmlContent(sanitized)
      setShowImportModal(false)
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      
      console.log('HTML imported successfully!')
    } catch (error) {
      console.error('Error reading file:', error)
      alert('Error reading file. Please try again.')
    }
  }

  const handlePasteHtml = () => {
    if (!pastedHtml.trim()) {
      console.log('No HTML content to import')
      return
    }
    
    console.log('Importing pasted HTML, length:', pastedHtml.length)
    const sanitized = sanitizeHtml(pastedHtml)
    console.log('HTML sanitized, setting content')
    
    setHtmlContent(sanitized)
    setPastedHtml('')
    setShowImportModal(false)
    console.log('HTML imported successfully!')
  }

  const handleAddText = () => {
    if (!stageRef.current) return

    const newText = document.createElement('p')
    newText.textContent = 'New Text'
    newText.style.position = 'absolute'
    newText.style.left = '50px'
    newText.style.top = '50px'
    newText.style.fontSize = '16px'
    newText.style.color = '#000000'
    newText.setAttribute('data-editable', 'true')

    const stage = stageRef.current.querySelector('.editable-stage')
    if (stage) {
      stage.appendChild(newText)
      triggerRefresh()
    }
  }

  const handleAddImage = () => {
    if (!stageRef.current) return

    const newImg = document.createElement('img')
    newImg.src = 'https://via.placeholder.com/150'
    newImg.alt = 'Placeholder'
    newImg.style.position = 'absolute'
    newImg.style.left = '100px'
    newImg.style.top = '100px'
    newImg.style.width = '150px'
    newImg.style.height = '150px'
    newImg.setAttribute('data-editable', 'true')

    const stage = stageRef.current.querySelector('.editable-stage')
    if (stage) {
      stage.appendChild(newImg)
      triggerRefresh()
    }
  }

  const handleDelete = () => {
    if (selectedElement?.element) {
      selectedElement.element.remove()
      setSelectedElement(null)
      triggerRefresh()
    }
  }

  const handleExport = () => {
    if (!stageRef.current) return

    const stage = stageRef.current.querySelector('.editable-stage')
    if (!stage) return

    const clone = stage.cloneNode(true) as HTMLElement
    
    // Remove selection indicators
    clone.querySelectorAll('.selection-outline').forEach(el => el.remove())

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta data-generated-by="editable-html-poster" />
  <title>Exported Poster</title>
  <style>
    body { margin: 0; padding: 0; }
    .poster-container {
      width: 720px;
      height: 720px;
      position: relative;
      overflow: hidden;
    }
  </style>
</head>
<body>
  <div class="poster-container">
    ${clone.innerHTML}
  </div>
</body>
</html>`

    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'poster.html'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      {/* Main Toolbar */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 border-b border-indigo-700 shadow-lg">
        {/* Header Section */}
        <div className="px-6 py-3 border-b border-indigo-500 bg-black bg-opacity-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white bg-opacity-20 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">HTML MAKER</h1>
                <p className="text-indigo-200 text-xs">Visual HTML Poster Editor • 720×720</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-green-500 bg-opacity-20 text-green-100 text-xs font-semibold rounded-full border border-green-400">
                ● Live
              </span>
              <span className="text-indigo-200 text-sm hidden sm:block">Ready to create</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-6 py-4 flex items-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={() => {
              console.log('Import button clicked, current modal state:', showImportModal)
              setClickCount(prev => prev + 1)
              setShowImportModal(true)
              console.log('Modal state set to true, click count:', clickCount + 1)
            }}
            className="px-5 py-2.5 bg-white text-indigo-600 rounded-lg hover:bg-indigo-50 transition-all duration-200 font-semibold shadow-md hover:shadow-lg flex items-center gap-2"
            style={{ zIndex: 1 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            Import HTML {clickCount > 0 && <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">{clickCount}</span>}
          </button>

          <div className="h-8 w-px bg-indigo-400 hidden sm:block"></div>

          <button
            type="button"
            onClick={handleAddText}
            className="px-4 py-2.5 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Text
          </button>

          <button
            type="button"
            onClick={handleAddImage}
            className="px-4 py-2.5 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Image
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={!selectedElement}
            className="px-4 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 font-medium shadow-md hover:shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-50 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete
          </button>

          <button
            type="button"
            onClick={handleExport}
            className="ml-auto px-5 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-semibold shadow-md hover:shadow-lg flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export HTML
          </button>
        </div>
      </div>

      {showImportModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-[9999] animate-fadeIn"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              console.log('Modal backdrop clicked, closing')
              setShowImportModal(false)
            }
          }}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl p-8 max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">Import HTML</h2>
                  <p className="text-sm text-gray-500">Upload a file or paste your HTML code</p>
                </div>
              </div>
              <button
                onClick={() => setShowImportModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Upload Section */}
            <div className="mb-6">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Upload HTML File
              </label>
              <div className="relative">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".html,.htm"
                  onChange={handleFileUpload}
                  className="block w-full text-sm text-gray-600 file:mr-4 file:py-3 file:px-6 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 file:cursor-pointer cursor-pointer border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-indigo-400 transition-colors"
                  title="Upload HTML file"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">Supported formats: .html, .htm</p>
            </div>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 bg-white text-sm font-medium text-gray-500">OR</span>
              </div>
            </div>

            {/* Paste Section */}
            <div className="mb-6">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Paste HTML Content
              </label>
              <textarea
                value={pastedHtml}
                onChange={(e) => setPastedHtml(e.target.value)}
                placeholder="Paste your HTML code here... 
Example:
<div class=&quot;poster&quot; style=&quot;width:720px;height:720px&quot;>
  <h1>Your Title</h1>
</div>"
                className="w-full h-56 border-2 border-gray-300 rounded-lg p-4 font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none"
              />
              <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-gray-500">
                  {pastedHtml.length > 0 ? `${pastedHtml.length} characters` : 'No content yet'}
                </p>
                {pastedHtml.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setPastedHtml('')}
                    className="text-xs text-red-600 hover:text-red-700 font-medium"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  setShowImportModal(false)
                  setPastedHtml('')
                }}
                className="px-6 py-2.5 border-2 border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handlePasteHtml}
                disabled={!pastedHtml.trim()}
                className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                Import HTML
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
