'use client'

import { ContentProvider } from '@/lib/content-context'
import { Sidebar } from '@/components/sidebar'
import { ReactNode } from 'react'

export default function ClientShell({ children }: { children: ReactNode }) {
  return (
    <ContentProvider>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-slate-50">
          {children}
        </main>
      </div>
    </ContentProvider>
  )
}
