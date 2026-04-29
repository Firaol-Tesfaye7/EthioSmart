"use client"

import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { CartProvider } from "@/contexts/cart-context"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <DashboardSidebar />
        <main className="ml-[280px] min-h-screen transition-all duration-300">
          {children}
        </main>
      </div>
    </CartProvider>
  )
}
