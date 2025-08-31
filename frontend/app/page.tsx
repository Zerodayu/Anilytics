"use client";

import { AppSidebar } from "@/components/app-sidebar"
import { Dashboard } from "@/components/Dashboard"
import { Batchlist } from "@/components/Batchlist"
import { History } from "@/components/History"
import { SiteHeader } from "@/components/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { useState } from "react"

export default function Page() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'batch' | 'history'>('dashboard')

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'batch':
        return <Batchlist />
      case 'history':
        return <History />
      default:
        return <Dashboard />
    }
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" setCurrentView={setCurrentView} currentView={currentView} />
      <SidebarInset>
        <SiteHeader />
        <section>
          {renderContent()}
        </section>
      </SidebarInset>
    </SidebarProvider>
  )
}
