'use client'

import { useEditor } from './EditorContext'
import { useEffect, useRef } from 'react'
import Draggable from 'react-draggable'

export default function Canvas() {
  const { stageRef, htmlContent, selectedElement, setSelectedElement, refreshTrigger } = useEditor()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!stageRef.current || !htmlContent) return

    console.log('Canvas: Importing HTML, length:', htmlContent.length)
    
    const stage = stageRef.current.querySelector('.editable-stage')
    if (!stage) {
      console.error('Canvas: Stage element not found!')
      return
    }

    // Clear previous content
    stage.innerHTML = ''

    // Parse and inject HTML
    const tempDiv = document.createElement('div')
    tempDiv.innerHTML = htmlContent

    // Extract and apply styles first
    const styles = tempDiv.querySelectorAll('style')
    console.log('Canvas: Found', styles.length, 'style tags')
    styles.forEach(style => {
      const newStyle = document.createElement('style')
      newStyle.textContent = style.textContent
      stage.appendChild(newStyle)
    })

    // Extract body content if full HTML is provided
    const bodyContent = tempDiv.querySelector('body')?.innerHTML || htmlContent
    
    // Create a temporary container for parsing
    const contentDiv = document.createElement('div')
    contentDiv.innerHTML = bodyContent

    // Find the main content container
    const posterDiv = contentDiv.querySelector('.poster, .poster-container, [style*="720"]')
    
    if (posterDiv) {
      console.log('Canvas: Found poster container, importing children')
      // Copy all children from the poster div
      Array.from(posterDiv.children).forEach(child => {
        stage.appendChild(child.cloneNode(true))
      })
    } else {
      console.log('Canvas: No poster container, importing all body content')
      // Copy all children from body content
      Array.from(contentDiv.children).forEach(child => {
        if (child.tagName !== 'STYLE') {
          stage.appendChild(child.cloneNode(true))
        }
      })
    }

    console.log('Canvas: HTML import complete, stage children:', stage.children.length)

    // Make all elements selectable
    makeElementsSelectable(stage as HTMLElement)

  }, [htmlContent, stageRef])

  const makeElementsSelectable = (container: HTMLElement) => {
    const elements = container.querySelectorAll('*')
    elements.forEach((el) => {
      if (el.tagName !== 'STYLE' && el.tagName !== 'SCRIPT') {
        el.setAttribute('data-editable', 'true')
      }
    })
  }

  const handleElementClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
    const target = e.target as HTMLElement

    console.log('Element clicked:', target.tagName, 'Has data-editable:', target.hasAttribute('data-editable'))

    if (target.classList.contains('editable-stage')) {
      console.log('Clicked on stage, deselecting')
      setSelectedElement(null)
      return
    }

    if (target.hasAttribute('data-editable')) {
      const elementData = {
        id: generateId(target),
        element: target,
        type: target.tagName.toLowerCase(),
      }
      console.log('Element selected:', elementData.type, elementData.id)
      setSelectedElement(elementData)
    }
  }

  const generateId = (element: HTMLElement): string => {
    if (!element.id) {
      element.id = `element-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    }
    return element.id
  }

  const handleDrag = (e: any, data: any) => {
    if (selectedElement?.element) {
      selectedElement.element.style.left = `${data.x}px`
      selectedElement.element.style.top = `${data.y}px`
    }
  }

  return (
    <div className="relative bg-white shadow-2xl" style={{ width: 720, height: 720 }}>
      <div
        ref={stageRef}
        onClick={handleElementClick}
        className="w-full h-full relative overflow-hidden"
        style={{ width: 720, height: 720 }}
      >
        <div
          className="editable-stage w-full h-full relative"
          style={{ width: 720, height: 720 }}
        />
      </div>

      {selectedElement && (
        <div
          className="absolute border-2 border-blue-500 pointer-events-none"
          style={{
            left: selectedElement.element.offsetLeft,
            top: selectedElement.element.offsetTop,
            width: selectedElement.element.offsetWidth,
            height: selectedElement.element.offsetHeight,
          }}
        />
      )}
    </div>
  )
}
