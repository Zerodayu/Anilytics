"use client"

import * as React from "react"
import {
  IconCamera,
  IconChartBar,
  IconLayoutDashboard,
  IconFileAi,
  IconFileDescription,
  IconHelp,
  IconInnerShadowTop,
  IconListDetails,
  IconSearch,
  IconSettings,
} from "@tabler/icons-react"
import { useRouter } from "next/navigation"

import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function AppSidebar({ setCurrentView, currentView, ...props }: React.ComponentProps<typeof Sidebar> & {
  setCurrentView: (view: 'dashboard' | 'batch' | 'history') => void,
  currentView: 'dashboard' | 'batch' | 'history'
}) {
  const data = {
    user: {
    name: "anilystic",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },

    navMain: [
      {
        title: "Dashboard",
        value: "dashboard",
        icon: IconLayoutDashboard,
      },
      {
        title: "Batch List",
        value: "batch",
        icon: IconListDetails,
      },
      {
        title: "Detail & History",
        value: "history",
        icon: IconChartBar,
      },
    ],

    navSecondary: [
      {
        title: "Settings",
        url: "#",
        icon: IconSettings,
      },
      {
        title: "Get Help",
        url: "#",
        icon: IconHelp,
      },
      {
        title: "Search",
        url: "#",
        icon: IconSearch,
      },
    ],
  }

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5 pointer-events-none"
            >
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">AniLytics.</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} setCurrentView={setCurrentView} currentView={currentView} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
