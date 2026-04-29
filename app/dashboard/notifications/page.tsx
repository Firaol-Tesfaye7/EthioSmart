"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bell, CheckCircle2, AlertCircle, Info, Trash2, CheckCheck } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Notification {
  id: string
  type: "info" | "success" | "warning" | "error"
  title: string
  message: string
  time: string
  read: boolean
}

const initialNotifications: Notification[] = [
  { id: "1", type: "warning", title: "Assignment Deadline", message: "CS301 Project submission deadline is tomorrow at 11:59 PM", time: "2 hours ago", read: false },
  { id: "2", type: "success", title: "Grade Posted", message: "Your grade for Database Systems Quiz 3 has been posted: A", time: "5 hours ago", read: false },
  { id: "3", type: "info", title: "Class Cancelled", message: "Operating Systems class on Friday has been cancelled", time: "1 day ago", read: false },
  { id: "4", type: "warning", title: "Attendance Warning", message: "Your attendance in CS304 is below 75%. Please improve.", time: "2 days ago", read: true },
  { id: "5", type: "success", title: "Registration Complete", message: "You have been successfully registered for Spring 2025 semester", time: "3 days ago", read: true },
  { id: "6", type: "info", title: "Library Notice", message: "Book 'Data Structures in C' is due for return in 3 days", time: "4 days ago", read: true },
  { id: "7", type: "error", title: "Payment Failed", message: "Your tuition payment could not be processed. Please try again.", time: "5 days ago", read: true },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="w-5 h-5 text-emerald-500" />
      case "warning":
        return <AlertCircle className="w-5 h-5 text-amber-500" />
      case "error":
        return <AlertCircle className="w-5 h-5 text-red-500" />
      default:
        return <Info className="w-5 h-5 text-primary" />
    }
  }

  const NotificationCard = ({ notification }: { notification: Notification }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={`p-4 rounded-xl border transition-colors ${
        notification.read 
          ? "bg-muted/30 border-border" 
          : "bg-primary/5 border-primary/20"
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="mt-0.5">{getIcon(notification.type)}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-foreground">{notification.title}</h4>
            {!notification.read && (
              <Badge variant="secondary" className="text-xs">New</Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{notification.message}</p>
          <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
        </div>
        <div className="flex items-center gap-2">
          {!notification.read && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => markAsRead(notification.id)}
              className="text-muted-foreground hover:text-primary"
            >
              <CheckCheck className="w-4 h-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => deleteNotification(notification.id)}
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  )

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader 
        title="Notifications" 
        subtitle={`You have ${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`}
      />

      <div className="flex-1 p-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                All Notifications
              </CardTitle>
              {unreadCount > 0 && (
                <Button variant="outline" size="sm" onClick={markAllAsRead}>
                  <CheckCheck className="w-4 h-4 mr-2" />
                  Mark all as read
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList className="mb-4">
                <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
                <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-3">
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <NotificationCard key={notification.id} notification={notification} />
                  ))
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No notifications</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="unread" className="space-y-3">
                {notifications.filter((n) => !n.read).length > 0 ? (
                  notifications
                    .filter((n) => !n.read)
                    .map((notification) => (
                      <NotificationCard key={notification.id} notification={notification} />
                    ))
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <CheckCircle2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>All caught up!</p>
                    <p className="text-sm">No unread notifications</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
