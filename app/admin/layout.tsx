"use client"

import { AdminSidebar } from "@/components/admin/sidebar"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      <main className="ml-[280px] min-h-screen transition-all duration-300">
        {children}
      </main>
    </div>
  )
}
