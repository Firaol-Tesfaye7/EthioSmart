"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { 
  GraduationCap, 
  Calculator, 
  Calendar, 
  BookOpen, 
  Trophy, 
  Target,
  Clock,
  TrendingUp,
  Users,
  FileText,
  Award,
  ChevronRight,
  Star,
  Zap
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

const features = [
  {
    title: "GPA Calculator",
    description: "Calculate your semester and cumulative GPA with our intelligent calculator",
    icon: Calculator,
    href: "/dashboard/gpa",
    color: "from-blue-500 to-cyan-500",
    stats: "3.75 Current GPA"
  },
  {
    title: "My Courses",
    description: "Track your enrolled courses, assignments, and academic progress",
    icon: BookOpen,
    href: "/dashboard/courses",
    color: "from-emerald-500 to-teal-500",
    stats: "6 Active Courses"
  },
  {
    title: "Timetable",
    description: "View and manage your class schedule with smart reminders",
    icon: Calendar,
    href: "/dashboard/timetable",
    color: "from-orange-500 to-amber-500",
    stats: "Next: Data Structures"
  },
  {
    title: "Study Resources",
    description: "Access lecture notes, past exams, and study materials",
    icon: FileText,
    href: "/dashboard/resources",
    color: "from-pink-500 to-rose-500",
    stats: "120+ Resources"
  }
]

const achievements = [
  { title: "Dean's List", icon: Trophy, earned: true },
  { title: "Perfect Attendance", icon: Star, earned: true },
  { title: "Top 10%", icon: Award, earned: false },
  { title: "Study Streak", icon: Zap, earned: true }
]

const upcomingClasses = [
  { name: "Data Structures", time: "09:00 AM", room: "Room 301", professor: "Dr. Alemayehu" },
  { name: "Database Systems", time: "11:00 AM", room: "Lab 102", professor: "Prof. Kebede" },
  { name: "Software Engineering", time: "02:00 PM", room: "Room 205", professor: "Dr. Tadesse" }
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

export default function EducationPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-8 md:p-12 mb-8">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,white)]" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
              Academic Excellence
            </Badge>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-white mb-3"
          >
            Education Hub
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl mb-6"
          >
            Track your academic journey, manage courses, and achieve your educational goals with powerful tools designed for Ethiopian students.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-5 py-3">
              <p className="text-white/70 text-sm">Current GPA</p>
              <p className="text-white text-2xl font-bold">3.75</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-5 py-3">
              <p className="text-white/70 text-sm">Credits Earned</p>
              <p className="text-white text-2xl font-bold">87/120</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-5 py-3">
              <p className="text-white/70 text-sm">Semester</p>
              <p className="text-white text-2xl font-bold">4th Year</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Feature Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
      >
        {features.map((feature) => (
          <motion.div key={feature.title} variants={item}>
            <Link href={feature.href}>
              <Card className="group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <feature.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground mb-3">
                        {feature.description}
                      </p>
                      <Badge variant="secondary" className="font-medium">
                        {feature.stats}
                      </Badge>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Today&apos;s Schedule
              </CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/timetable">View All</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingClasses.map((cls, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="w-16 text-center">
                    <p className="text-sm font-semibold text-primary">{cls.time}</p>
                  </div>
                  <div className="w-1 h-12 bg-gradient-to-b from-primary to-accent rounded-full" />
                  <div className="flex-1">
                    <p className="font-semibold">{cls.name}</p>
                    <p className="text-sm text-muted-foreground">{cls.room} - {cls.professor}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Join
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                    achievement.earned 
                      ? "bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30" 
                      : "bg-muted/50 opacity-50"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    achievement.earned 
                      ? "bg-gradient-to-br from-amber-400 to-orange-500" 
                      : "bg-muted"
                  }`}>
                    <achievement.icon className={`w-5 h-5 ${achievement.earned ? "text-white" : "text-muted-foreground"}`} />
                  </div>
                  <span className={`font-medium ${achievement.earned ? "text-foreground" : "text-muted-foreground"}`}>
                    {achievement.title}
                  </span>
                  {achievement.earned && (
                    <Badge className="ml-auto bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300">
                      Earned
                    </Badge>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Academic Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-6"
      >
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              Degree Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Overall Progress</span>
                  <span className="text-sm text-muted-foreground">87 / 120 Credits</span>
                </div>
                <Progress value={72.5} className="h-3" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30">
                  <p className="text-sm text-muted-foreground mb-1">Core Courses</p>
                  <p className="text-2xl font-bold text-blue-600">45/50</p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30">
                  <p className="text-sm text-muted-foreground mb-1">Major Courses</p>
                  <p className="text-2xl font-bold text-emerald-600">32/40</p>
                </div>
                <div className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-950/30">
                  <p className="text-sm text-muted-foreground mb-1">Electives</p>
                  <p className="text-2xl font-bold text-orange-600">10/20</p>
                </div>
                <div className="p-4 rounded-2xl bg-violet-50 dark:bg-violet-950/30">
                  <p className="text-sm text-muted-foreground mb-1">Projects</p>
                  <p className="text-2xl font-bold text-violet-600">0/10</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
