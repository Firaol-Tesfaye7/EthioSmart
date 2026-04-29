"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  GraduationCap, 
  LayoutDashboard, 
  BookOpen, 
  Calculator, 
  Calendar,
  Bell,
  Bot,
  UtensilsCrossed,
  Store,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShoppingCart,
  User,
  ClipboardList,
  Heart
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", badge: null },
  { icon: User, label: "My Account", href: "/dashboard/account", badge: null },
  { icon: GraduationCap, label: "Education", href: "/dashboard/education", badge: null },
  { icon: BookOpen, label: "My Courses", href: "/dashboard/courses", badge: "6" },
  { icon: Calculator, label: "GPA Calculator", href: "/dashboard/gpa", badge: null },
  { icon: Calendar, label: "Timetable", href: "/dashboard/timetable", badge: null },
  { icon: UtensilsCrossed, label: "Food & Delivery", href: "/dashboard/food/home", badge: null },
  { icon: ShoppingCart, label: "My Cart", href: "/dashboard/food/cart", badge: "3" },
  { icon: ClipboardList, label: "My Orders", href: "/dashboard/orders", badge: "2" },
  { icon: Store, label: "Marketplace", href: "/dashboard/marketplace/home", badge: null },
  { icon: Heart, label: "Wishlist", href: "/dashboard/wishlist", badge: "4" },
  { icon: Bot, label: "AI Tools", href: "/dashboard/ai/home", badge: "New" },
  { icon: Bell, label: "Notifications", href: "/dashboard/notifications", badge: "5" },
]

const bottomItems = [
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 88 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border flex flex-col z-40"
    >
      {/* Logo */}
      <div className="h-20 flex items-center justify-between px-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sidebar-primary to-accent flex items-center justify-center flex-shrink-0 shadow-lg shadow-sidebar-primary/20"
          >
            <GraduationCap className="w-6 h-6 text-sidebar-primary-foreground" />
          </motion.div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-xl font-bold text-sidebar-foreground">
                  EthioSmart
                </span>
                <p className="text-[10px] text-sidebar-foreground/60">Student Platform</p>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground h-9 w-9 rounded-xl"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 overflow-y-auto">
        <AnimatePresence>
          {!collapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs font-semibold text-sidebar-foreground/40 uppercase tracking-wider px-3 mb-3"
            >
              Main Menu
            </motion.p>
          )}
        </AnimatePresence>
        <ul className="space-y-1.5">
          {menuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group",
                    isActive
                      ? "bg-gradient-to-r from-sidebar-primary to-sidebar-primary/80 text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/20"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )}
                >
                  <div className={cn(
                    "flex items-center justify-center w-9 h-9 rounded-xl transition-all",
                    isActive 
                      ? "bg-white/20" 
                      : "bg-sidebar-accent/50 group-hover:bg-sidebar-accent"
                  )}>
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1 flex items-center justify-between"
                      >
                        <span className="font-medium text-sm">
                          {item.label}
                        </span>
                        {item.badge && (
                          <Badge 
                            variant={item.badge === "New" ? "default" : "secondary"}
                            className={cn(
                              "text-[10px] px-2 py-0.5",
                              item.badge === "New" 
                                ? "bg-accent text-accent-foreground" 
                                : isActive 
                                  ? "bg-white/20 text-white" 
                                  : "bg-sidebar-accent"
                            )}
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="p-3 border-t border-sidebar-border">
        {/* Upgrade card */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mb-3 p-4 rounded-2xl bg-gradient-to-br from-sidebar-primary/20 to-accent/20 border border-sidebar-primary/20"
            >
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-sidebar-primary" />
                <span className="text-sm font-semibold text-sidebar-foreground">Upgrade to Pro</span>
              </div>
              <p className="text-xs text-sidebar-foreground/60 mb-3">
                Get unlimited AI assistance and premium features
              </p>
              <Button 
                size="sm" 
                className="w-full h-8 text-xs bg-gradient-to-r from-sidebar-primary to-accent hover:shadow-lg"
              >
                Upgrade Now
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        <ul className="space-y-1.5">
          {bottomItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )}
                >
                  <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-sidebar-accent/50">
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="font-medium text-sm"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              </li>
            )
          })}
          <li>
            <Link
              href="/"
              className="flex items-center gap-3 px-3 py-3 rounded-xl text-sidebar-foreground/70 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200"
            >
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-sidebar-accent/50">
                <LogOut className="w-5 h-5 flex-shrink-0" />
              </div>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-medium text-sm"
                  >
                    Logout
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </li>
        </ul>
      </div>
    </motion.aside>
  )
}
