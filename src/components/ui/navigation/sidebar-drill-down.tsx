"use client"

import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
} from "@/components/ui/sidebar"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

type MenuItem = {
  id: string
  label: string
  children?: MenuItem[]
}

const data: MenuItem[] = [
  {
    id: "settings",
    label: "Settings",
    children: [
      { id: "profile", label: "Profile" },
      {
        id: "account",
        label: "Account",
        children: [
          { id: "password", label: "Change Password" },
          { id: "security", label: "Security" },
        ],
      },
      { id: "notifications", label: "Notifications" },
    ],
  },
  {
    id: "billing",
    label: "Billing",
    children: [
      { id: "plans", label: "Plans" },
      { id: "invoices", label: "Invoices" },
    ],
  },
  { id: "help", label: "Help" },
]

export function AppSidebar() {
  const [stack, setStack] = useState<MenuItem[][]>([data])
  const current = stack[stack.length - 1]
  const canGoBack = stack.length > 1

  const push = (item: MenuItem) => {
    if (item.children?.length) {
      setStack((prev) => [...prev, item.children!])
    }
  }

  const pop = () => {
    if (canGoBack) {
      setStack((prev) => prev.slice(0, -1))
    }
  }

  return (
    <Sidebar side="right">
      <SidebarHeader className="border-b">
        <div className="flex h-12 items-center px-2">
          {canGoBack ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={pop}
              className="h-8 gap-2 px-2"
            >
              <ChevronLeft className="size-4" />
              Back
            </Button>
          ) : (
            <span className="px-2 text-sm font-medium">Menu</span>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {current.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => push(item)}
                    className="justify-between"
                  >
                    <span>{item.label}</span>
                    {item.children && (
                      <ChevronRight className="size-4 opacity-50" />
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  )
}

// Cách dùng trong layout
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1">{children}</main>
    </SidebarProvider>
  )
}
