"use client"

import { motion } from "framer-motion"
import { 
  BookOpen, 
  Calculator, 
  Calendar, 
  Bell,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  Target,
  Award
} from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const stats = [
  { label: "Enrolled Courses", value: "6", change: "+2 this semester", icon: BookOpen, gradient: "from-blue-500 to-indigo-600" },
  { label: "Current GPA", value: "3.65", change: "+0.15 from last", icon: Calculator, gradient: "from-emerald-500 to-teal-500" },
  { label: "Classes Today", value: "3", change: "Next in 45 min", icon: Calendar, gradient: "from-orange-500 to-red-500" },
  { label: "Pending Tasks", value: "5", change: "2 due today", icon: Target, gradient: "from-primary to-accent" },
]

const courses = [
  { name: "Data Structures & Algorithms", code: "CS301", progress: 75, grade: "A", color: "from-blue-500 to-indigo-600" },
  { name: "Database Systems", code: "CS302", progress: 60, grade: "B+", color: "from-emerald-500 to-teal-500" },
  { name: "Software Engineering", code: "CS303", progress: 85, grade: "A-", color: "from-orange-500 to-amber-500" },
  { name: "Computer Networks", code: "CS304", progress: 45, grade: "B", color: "from-primary to-accent" },
]

const schedule = [
  { time: "8:00 AM", subject: "Data Structures", room: "Room 204", status: "completed", professor: "Dr. Alemu" },
  { time: "10:00 AM", subject: "Database Systems", room: "Lab 3", status: "current", professor: "Prof. Kebede" },
  { time: "2:00 PM", subject: "Software Engineering", room: "Room 102", status: "upcoming", professor: "Dr. Hailu" },
]

const notifications = [
  { type: "warning", message: "Assignment deadline: CS301 Project due tomorrow", time: "2 hours ago" },
  { type: "success", message: "Your grade for Database Quiz has been posted", time: "5 hours ago" },
  { type: "info", message: "New study materials uploaded for CS303", time: "1 day ago" },
]

const quickActions = [
  { label: "Calculate GPA", href: "/dashboard/gpa", icon: Calculator, color: "from-emerald-500 to-teal-500" },
  { label: "AI Assistant", href: "/dashboard/ai", icon: Sparkles, color: "from-primary to-accent" },
  { label: "Order Food", href: "/dashboard/food", icon: Clock, color: "from-orange-500 to-red-500" },
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <DashboardHeader 
        title="Welcome back, Abebe!" 
        subtitle="Here's what's happening with your studies today."
      />

      <div className="flex-1 p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="relative overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                      <p className="text-4xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.change}</p>
                    </div>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <stat.icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </CardContent>
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient} opacity-50`} />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Card className="border-border/50 bg-gradient-to-r from-primary/5 via-background to-accent/5">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Quick Actions</h3>
                    <p className="text-sm text-muted-foreground">Jump to your most used features</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((action) => (
                    <Link key={action.label} href={action.href}>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="gap-2 border-border/50 hover:border-primary/50 hover:bg-primary/5"
                      >
                        <action.icon className="w-4 h-4" />
                        {action.label}
                      </Button>
                    </Link>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Courses Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="lg:col-span-2"
          >
            <Card className="border-border/50 h-full">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    Course Progress
                  </CardTitle>
                  <Link href="/dashboard/courses">
                    <Button variant="ghost" size="sm" className="text-primary gap-1">
                      View All
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                {courses.map((course, index) => (
                  <motion.div 
                    key={course.code}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                    className="group p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 border border-border/50 hover:border-primary/20 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center`}>
                          <BookOpen className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground group-hover:text-primary transition-colors">{course.name}</p>
                          <p className="text-xs text-muted-foreground">{course.code}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="font-bold text-sm px-3 py-1">
                        {course.grade}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4">
                      <Progress value={course.progress} className="flex-1 h-2" />
                      <span className="text-sm font-medium text-muted-foreground min-w-[3rem] text-right">
                        {course.progress}%
                      </span>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Today's Schedule */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            <Card className="border-border/50 h-full">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  {"Today's Schedule"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {schedule.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                    className={`relative p-4 rounded-2xl transition-all duration-300 ${
                      item.status === "current" 
                        ? "bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/30 shadow-lg shadow-primary/10" 
                        : "bg-muted/30 border border-border/50 hover:border-primary/20"
                    }`}
                  >
                    {item.status === "current" && (
                      <div className="absolute -left-px top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full" />
                    )}
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 p-2 rounded-xl ${
                        item.status === "completed" ? "bg-emerald-500/10 text-emerald-500" :
                        item.status === "current" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                      }`}>
                        {item.status === "completed" ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <Clock className="w-5 h-5" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-foreground truncate">{item.subject}</p>
                          {item.status === "current" && (
                            <Badge className="bg-primary text-primary-foreground text-[10px] px-2">Live</Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{item.time} - {item.room}</p>
                        <p className="text-xs text-muted-foreground/70">{item.professor}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Notifications & Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.8 }}
          >
            <Card className="border-border/50">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <Bell className="w-5 h-5 text-white" />
                    </div>
                    Recent Notifications
                  </CardTitle>
                  <Link href="/dashboard/notifications">
                    <Button variant="ghost" size="sm" className="text-primary gap-1">
                      View All
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {notifications.map((notification, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 border border-border/50 hover:border-primary/20 transition-all duration-300 cursor-pointer"
                    >
                      <div className={`p-2 rounded-xl ${
                        notification.type === "success" ? "bg-emerald-500/10 text-emerald-500" :
                        notification.type === "warning" ? "bg-amber-500/10 text-amber-500" : "bg-primary/10 text-primary"
                      }`}>
                        {notification.type === "warning" ? (
                          <AlertCircle className="w-5 h-5" />
                        ) : notification.type === "success" ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <Bell className="w-5 h-5" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.9 }}
          >
            <Card className="border-border/50 bg-gradient-to-br from-amber-500/5 via-background to-orange-500/5">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  Your Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Dean's List", icon: "🏆", unlocked: true },
                    { label: "Perfect Week", icon: "⭐", unlocked: true },
                    { label: "Quiz Master", icon: "🎯", unlocked: true },
                    { label: "Early Bird", icon: "🌅", unlocked: false },
                    { label: "Bookworm", icon: "📚", unlocked: false },
                    { label: "Team Player", icon: "🤝", unlocked: false },
                  ].map((achievement, index) => (
                    <motion.div
                      key={achievement.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 1 + index * 0.05 }}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 ${
                        achievement.unlocked 
                          ? "bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/30" 
                          : "bg-muted/30 border-border/50 opacity-50"
                      }`}
                    >
                      <span className="text-3xl mb-2">{achievement.icon}</span>
                      <span className="text-xs font-medium text-center text-foreground">{achievement.label}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
