'use client'

import { EditorProvider } from '@/components/EditorContext'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import Toolbar from '@/components/Toolbar'
import Canvas from '@/components/Canvas'
import PropertiesPanel from '@/components/PropertiesPanel'

export default function Home() {
  return (
    <ErrorBoundary>
      <EditorProvider>
        <div className="flex flex-col h-screen bg-gray-100">
          <Toolbar />
          <div className="flex flex-1 overflow-hidden">
            <div className="flex-1 flex items-center justify-center p-8">
              <Canvas />
            </div>
            <PropertiesPanel />
          </div>
        </div>
      </EditorProvider>
    </ErrorBoundary>
  )
}
