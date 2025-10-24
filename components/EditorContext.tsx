'use client'

import React, { createContext, useContext, useState, useRef, ReactNode } from 'react'

export interface ElementData {
  id: string
  element: HTMLElement
  type: string
}

interface EditorContextType {
  selectedElement: ElementData | null
  setSelectedElement: (element: ElementData | null) => void
  stageRef: React.RefObject<HTMLDivElement>
  htmlContent: string
  setHtmlContent: (html: string) => void
  refreshTrigger: number
  triggerRefresh: () => void
}

const EditorContext = createContext<EditorContextType | undefined>(undefined)

export function EditorProvider({ children }: { children: ReactNode }) {
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(null)
  const [htmlContent, setHtmlContent] = useState<string>('')
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)

  const triggerRefresh = () => setRefreshTrigger(prev => prev + 1)

  return (
    <EditorContext.Provider
      value={{
        selectedElement,
        setSelectedElement,
        stageRef,
        htmlContent,
        setHtmlContent,
        refreshTrigger,
        triggerRefresh,
      }}
    >
      {children}
    </EditorContext.Provider>
  )
}

export function useEditor() {
  const context = useContext(EditorContext)
  if (context === undefined) {
    throw new Error('useEditor must be used within an EditorProvider')
  }
  return context
}
