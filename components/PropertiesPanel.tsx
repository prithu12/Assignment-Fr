'use client'

import { useEditor } from './EditorContext'
import { useState, useEffect } from 'react'

export default function PropertiesPanel() {
  const { selectedElement, triggerRefresh } = useEditor()
  const [properties, setProperties] = useState<any>({})
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (selectedElement) {
      console.log('PropertiesPanel: Element selected, updating properties')
      const el = selectedElement.element
      const props: any = {
        tagName: el.tagName.toLowerCase(),
        textContent: el.textContent || '',
        left: el.style.left || `${el.offsetLeft}px`,
        top: el.style.top || `${el.offsetTop}px`,
        width: el.style.width || `${el.offsetWidth}px`,
        height: el.style.height || `${el.offsetHeight}px`,
        fontSize: el.style.fontSize || window.getComputedStyle(el).fontSize,
        color: el.style.color || window.getComputedStyle(el).color,
        fontWeight: el.style.fontWeight || window.getComputedStyle(el).fontWeight,
      }

      if (el.tagName === 'IMG') {
        props.src = (el as HTMLImageElement).src
        props.alt = (el as HTMLImageElement).alt
      }

      console.log('PropertiesPanel: Properties loaded:', props)
      setProperties(props)
    } else {
      console.log('PropertiesPanel: No element selected')
      setProperties({})
    }
  }, [selectedElement])

  if (!selectedElement) {
    return (
      <div className="w-80 bg-white border-l border-gray-300 p-4">
        <h3 className="text-lg font-semibold mb-4">Properties</h3>
        <p className="text-gray-500 text-sm">No element selected</p>
      </div>
    )
  }

  const handlePropertyChange = (key: string, value: string) => {
    const el = selectedElement.element

    console.log('PropertiesPanel: Changing property:', key, '=', value)

    if (key === 'textContent' && !isEditing) {
      console.log('PropertiesPanel: Text edit blocked (not in edit mode)')
      return
    }

    if (key === 'textContent') {
      el.textContent = value
    } else if (key === 'src' && el.tagName === 'IMG') {
      (el as HTMLImageElement).src = value
    } else if (key === 'alt' && el.tagName === 'IMG') {
      (el as HTMLImageElement).alt = value
    } else {
      el.style[key as any] = value
    }

    setProperties({ ...properties, [key]: value })
    triggerRefresh()
    console.log('PropertiesPanel: Property changed successfully')
  }

  const handleDoubleClick = () => {
    setIsEditing(true)
  }

  const handleBlur = () => {
    setIsEditing(false)
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      handlePropertyChange('src', result)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="w-80 bg-white border-l border-gray-300 p-4 overflow-y-auto">
      <h3 className="text-lg font-semibold mb-4">Properties</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Element Type</label>
          <div className="px-3 py-2 bg-gray-100 rounded text-sm">{properties.tagName}</div>
        </div>

        {/* Text Content */}
        {selectedElement.type !== 'img' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Text Content
              <span className="text-xs text-gray-500 ml-2">(Double-click to edit)</span>
            </label>
            {isEditing ? (
              <textarea
                value={properties.textContent}
                onChange={(e) => handlePropertyChange('textContent', e.target.value)}
                onBlur={handleBlur}
                autoFocus
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                rows={3}
              />
            ) : (
              <div
                onDoubleClick={handleDoubleClick}
                className="px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm cursor-pointer hover:bg-gray-100"
              >
                {properties.textContent || '(empty)'}
              </div>
            )}
          </div>
        )}

        {/* Image Properties */}
        {selectedElement.type === 'img' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image Source</label>
              <input
                type="text"
                value={properties.src || ''}
                onChange={(e) => handlePropertyChange('src', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Alt Text</label>
              <input
                type="text"
                value={properties.alt || ''}
                onChange={(e) => handlePropertyChange('alt', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              />
            </div>
          </>
        )}

        {/* Position */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Left</label>
            <input
              type="text"
              value={properties.left}
              onChange={(e) => handlePropertyChange('left', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Top</label>
            <input
              type="text"
              value={properties.top}
              onChange={(e) => handlePropertyChange('top', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
            />
          </div>
        </div>

        {/* Size */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Width</label>
            <input
              type="text"
              value={properties.width}
              onChange={(e) => handlePropertyChange('width', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Height</label>
            <input
              type="text"
              value={properties.height}
              onChange={(e) => handlePropertyChange('height', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
            />
          </div>
        </div>

        {/* Text Styling */}
        {selectedElement.type !== 'img' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Font Size</label>
              <input
                type="text"
                value={properties.fontSize}
                onChange={(e) => handlePropertyChange('fontSize', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                placeholder="16px"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={properties.color?.startsWith('#') ? properties.color : '#000000'}
                  onChange={(e) => handlePropertyChange('color', e.target.value)}
                  className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={properties.color}
                  onChange={(e) => handlePropertyChange('color', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm"
                  placeholder="#000000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Font Weight</label>
              <select
                value={properties.fontWeight}
                onChange={(e) => handlePropertyChange('fontWeight', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
                <option value="lighter">Lighter</option>
                <option value="100">100</option>
                <option value="200">200</option>
                <option value="300">300</option>
                <option value="400">400</option>
                <option value="500">500</option>
                <option value="600">600</option>
                <option value="700">700</option>
                <option value="800">800</option>
                <option value="900">900</option>
              </select>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
