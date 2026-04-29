"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calculator, Plus, Trash2, Award, Target, GraduationCap, Sparkles, BookOpen, X, Search, Clock, Users } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

const gradePoints: Record<string, number> = {
  "A+": 4.0,
  "A": 4.0,
  "A-": 3.7,
  "B+": 3.3,
  "B": 3.0,
  "B-": 2.7,
  "C+": 2.3,
  "C": 2.0,
  "C-": 1.7,
  "D+": 1.3,
  "D": 1.0,
  "F": 0.0,
}

const gradeColors: Record<string, string> = {
  "A+": "from-emerald-500 to-teal-500",
  "A": "from-emerald-500 to-teal-500",
  "A-": "from-emerald-500 to-teal-500",
  "B+": "from-blue-500 to-indigo-600",
  "B": "from-blue-500 to-indigo-600",
  "B-": "from-blue-500 to-indigo-600",
  "C+": "from-amber-500 to-orange-500",
  "C": "from-amber-500 to-orange-500",
  "C-": "from-amber-500 to-orange-500",
  "D+": "from-red-500 to-rose-500",
  "D": "from-red-500 to-rose-500",
  "F": "from-red-600 to-red-700",
}

interface Course {
  id: string
  name: string
  credits: number
  grade: string
}

interface AvailableCourse {
  id: string
  code: string
  name: string
  credits: number
  department: string
  instructor: string
  schedule: string
  students: number
}

const availableCourses: AvailableCourse[] = [
  { id: "cs101", code: "CS 101", name: "Introduction to Programming", credits: 3, department: "Computer Science", instructor: "Dr. Abebe Kebede", schedule: "MWF 9:00 AM", students: 45 },
  { id: "cs201", code: "CS 201", name: "Data Structures & Algorithms", credits: 4, department: "Computer Science", instructor: "Dr. Tigist Haile", schedule: "TTh 10:30 AM", students: 38 },
  { id: "cs301", code: "CS 301", name: "Database Systems", credits: 3, department: "Computer Science", instructor: "Dr. Yonas Tesfaye", schedule: "MWF 11:00 AM", students: 32 },
  { id: "cs401", code: "CS 401", name: "Software Engineering", credits: 4, department: "Computer Science", instructor: "Dr. Sara Mohammed", schedule: "TTh 2:00 PM", students: 28 },
  { id: "cs501", code: "CS 501", name: "Computer Networks", credits: 3, department: "Computer Science", instructor: "Dr. Daniel Assefa", schedule: "MWF 1:00 PM", students: 35 },
  { id: "math201", code: "MATH 201", name: "Calculus II", credits: 4, department: "Mathematics", instructor: "Prof. Alemayehu Girma", schedule: "MWF 8:00 AM", students: 50 },
  { id: "math301", code: "MATH 301", name: "Linear Algebra", credits: 3, department: "Mathematics", instructor: "Dr. Hiwot Tadesse", schedule: "TTh 9:00 AM", students: 42 },
  { id: "phys101", code: "PHYS 101", name: "Physics I", credits: 4, department: "Physics", instructor: "Dr. Bekele Worku", schedule: "MWF 10:00 AM", students: 55 },
  { id: "eng101", code: "ENG 101", name: "Technical Writing", credits: 3, department: "English", instructor: "Prof. Meron Alemu", schedule: "TTh 11:00 AM", students: 40 },
  { id: "stat201", code: "STAT 201", name: "Probability & Statistics", credits: 3, department: "Statistics", instructor: "Dr. Fasil Demeke", schedule: "MWF 2:00 PM", students: 48 },
]

const departments = ["All Departments", "Computer Science", "Mathematics", "Physics", "English", "Statistics"]

export default function GPACalculatorPage() {
  const [courses, setCourses] = useState<Course[]>([
    { id: "1", name: "Data Structures & Algorithms", credits: 3, grade: "A" },
    { id: "2", name: "Database Systems", credits: 3, grade: "B+" },
    { id: "3", name: "Software Engineering", credits: 4, grade: "A-" },
    { id: "4", name: "Computer Networks", credits: 3, grade: "B" },
  ])
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments")
  const [selectedCourse, setSelectedCourse] = useState<AvailableCourse | null>(null)
  const [selectedGrade, setSelectedGrade] = useState("A")

  const filteredCourses = availableCourses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDept = selectedDepartment === "All Departments" || course.department === selectedDepartment
    const notAlreadyAdded = !courses.some(c => c.name === course.name)
    return matchesSearch && matchesDept && notAlreadyAdded
  })

  const addCourseFromModal = () => {
    if (selectedCourse) {
      const newCourse: Course = {
        id: Date.now().toString(),
        name: selectedCourse.name,
        credits: selectedCourse.credits,
        grade: selectedGrade,
      }
      setCourses([...courses, newCourse])
      setSelectedCourse(null)
      setSelectedGrade("A")
      setIsAddModalOpen(false)
    }
  }

  const addCustomCourse = () => {
    const newCourse: Course = {
      id: Date.now().toString(),
      name: "",
      credits: 3,
      grade: "A",
    }
    setCourses([...courses, newCourse])
    setIsAddModalOpen(false)
  }

  const removeCourse = (id: string) => {
    setCourses(courses.filter((course) => course.id !== id))
  }

  const updateCourse = (id: string, field: keyof Course, value: string | number) => {
    setCourses(
      courses.map((course) =>
        course.id === id ? { ...course, [field]: value } : course
      )
    )
  }

  const calculateGPA = () => {
    if (courses.length === 0) return 0

    let totalPoints = 0
    let totalCredits = 0

    courses.forEach((course) => {
      if (course.grade && course.credits) {
        totalPoints += gradePoints[course.grade] * course.credits
        totalCredits += course.credits
      }
    })

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00"
  }

  const getGPAStatus = (gpa: number) => {
    if (gpa >= 3.7) return { label: "Excellent", color: "text-emerald-500", bg: "bg-emerald-500/10", gradient: "from-emerald-500 to-teal-500" }
    if (gpa >= 3.3) return { label: "Very Good", color: "text-blue-500", bg: "bg-blue-500/10", gradient: "from-blue-500 to-indigo-600" }
    if (gpa >= 3.0) return { label: "Good", color: "text-primary", bg: "bg-primary/10", gradient: "from-primary to-accent" }
    if (gpa >= 2.5) return { label: "Satisfactory", color: "text-amber-500", bg: "bg-amber-500/10", gradient: "from-amber-500 to-orange-500" }
    return { label: "Needs Improvement", color: "text-red-500", bg: "bg-red-500/10", gradient: "from-red-500 to-rose-500" }
  }

  const gpa = parseFloat(calculateGPA())
  const status = getGPAStatus(gpa)
  const totalCredits = courses.reduce((sum, course) => sum + (course.credits || 0), 0)
  const gpaPercentage = (gpa / 4.0) * 100

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <DashboardHeader 
        title="GPA Calculator" 
        subtitle="Calculate and track your Grade Point Average"
      />

      <div className="flex-1 p-6 space-y-6">
        {/* Main GPA Display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="relative overflow-hidden border-border/50 bg-gradient-to-br from-primary/5 via-card to-accent/5">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <CardContent className="relative p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                {/* GPA Circle */}
                <div className="flex flex-col items-center lg:items-start">
                  <div className="relative">
                    <svg className="w-48 h-48" viewBox="0 0 200 200">
                      <circle
                        cx="100"
                        cy="100"
                        r="85"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="12"
                        className="text-muted/30"
                      />
                      <motion.circle
                        cx="100"
                        cy="100"
                        r="85"
                        fill="none"
                        stroke="url(#gpaGradient)"
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray={`${gpaPercentage * 5.34} 534`}
                        transform="rotate(-90 100 100)"
                        initial={{ strokeDasharray: "0 534" }}
                        animate={{ strokeDasharray: `${gpaPercentage * 5.34} 534` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                      <defs>
                        <linearGradient id="gpaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="var(--primary)" />
                          <stop offset="100%" stopColor="var(--accent)" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-5xl font-bold text-foreground">{calculateGPA()}</span>
                      <span className="text-sm text-muted-foreground mt-1">out of 4.0</span>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 lg:col-span-2">
                  {[
                    { label: "Total Courses", value: courses.length, icon: BookOpen, gradient: "from-blue-500 to-indigo-600" },
                    { label: "Total Credits", value: totalCredits, icon: Target, gradient: "from-emerald-500 to-teal-500" },
                    { label: "Academic Status", value: status.label, icon: Award, gradient: status.gradient, isStatus: true },
                    { label: "Semester", value: "Fall 2024", icon: GraduationCap, gradient: "from-orange-500 to-amber-500" },
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
                      className="p-4 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <stat.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                          <p className={`text-xl font-bold ${stat.isStatus ? status.color : "text-foreground"}`}>
                            {stat.value}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Course Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card className="border-border/50">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Calculator className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle>Your Courses</CardTitle>
                    <CardDescription>Add your courses and grades to calculate GPA</CardDescription>
                  </div>
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    onClick={() => setIsAddModalOpen(true)} 
                    className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/25"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Course
                  </Button>
                </motion.div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {/* Header */}
                <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  <div className="col-span-5">Course Name</div>
                  <div className="col-span-2">Credits</div>
                  <div className="col-span-3">Grade</div>
                  <div className="col-span-2">Points</div>
                </div>

                {/* Course rows */}
                <AnimatePresence mode="popLayout">
                  {courses.map((course, index) => (
                    <motion.div
                      key={course.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 border border-border/50 hover:border-primary/20 transition-all duration-300 group"
                    >
                      <div className="col-span-1 md:col-span-5 flex items-center gap-3">
                        <div className={`hidden md:flex w-10 h-10 rounded-xl bg-gradient-to-br ${gradeColors[course.grade] || "from-muted to-muted"} items-center justify-center flex-shrink-0`}>
                          <BookOpen className="w-5 h-5 text-white" />
                        </div>
                        <Input
                          placeholder="Course name"
                          value={course.name}
                          onChange={(e) => updateCourse(course.id, "name", e.target.value)}
                          className="bg-background border-border/50 focus:border-primary"
                        />
                      </div>
                      <div className="col-span-1 md:col-span-2">
                        <Select
                          value={course.credits.toString()}
                          onValueChange={(value) => updateCourse(course.id, "credits", parseInt(value))}
                        >
                          <SelectTrigger className="bg-background border-border/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[1, 2, 3, 4, 5, 6].map((credit) => (
                              <SelectItem key={credit} value={credit.toString()}>
                                {credit} {credit === 1 ? "Credit" : "Credits"}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="col-span-1 md:col-span-3">
                        <Select
                          value={course.grade}
                          onValueChange={(value) => updateCourse(course.id, "grade", value)}
                        >
                          <SelectTrigger className="bg-background border-border/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.keys(gradePoints).map((grade) => (
                              <SelectItem key={grade} value={grade}>
                                <div className="flex items-center gap-2">
                                  <Badge variant="secondary" className="font-bold">{grade}</Badge>
                                  <span className="text-muted-foreground text-sm">({gradePoints[grade].toFixed(1)})</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="col-span-1 md:col-span-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-primary">
                            {(gradePoints[course.grade] * course.credits).toFixed(1)}
                          </span>
                          <span className="text-xs text-muted-foreground">pts</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeCourse(course.id)}
                          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {courses.length === 0 && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                      <Calculator className="w-10 h-10 text-primary/50" />
                    </div>
                    <p className="text-foreground font-medium mb-1">No courses added yet</p>
                    <p className="text-sm text-muted-foreground mb-4">Click &quot;Add Course&quot; to get started</p>
                    <Button onClick={() => setIsAddModalOpen(true)} variant="outline" className="gap-2">
                      <Plus className="w-4 h-4" />
                      Add Your First Course
                    </Button>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Grade Scale Reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Card className="border-border/50">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle>Grade Scale Reference</CardTitle>
                  <CardDescription>Standard 4.0 GPA scale</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {Object.entries(gradePoints).map(([grade, points], index) => (
                  <motion.div
                    key={grade}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, delay: 0.5 + index * 0.03 }}
                    className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/30 hover:bg-muted/50 transition-all duration-300"
                  >
                    <Badge variant="secondary" className="font-bold text-sm">{grade}</Badge>
                    <span className="text-sm font-semibold text-muted-foreground">{points.toFixed(1)}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Add Course Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Plus className="w-5 h-5 text-white" />
              </div>
              Add Course to GPA Calculator
            </DialogTitle>
            <DialogDescription>
              Search for a course or add a custom one
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 overflow-hidden flex flex-col gap-4">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Course Selection or Details */}
            {!selectedCourse ? (
              <div className="flex-1 overflow-y-auto space-y-2 pr-2">
                {filteredCourses.map((course) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setSelectedCourse(course)}
                    className="p-4 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-primary/5 cursor-pointer transition-all duration-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                          <BookOpen className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="secondary" className="text-xs font-semibold">{course.code}</Badge>
                            <Badge variant="outline" className="text-xs">{course.credits} Credits</Badge>
                          </div>
                          <h4 className="font-semibold text-foreground">{course.name}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{course.instructor}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {course.schedule}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <Users className="w-3 h-3" />
                          {course.students} students
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {filteredCourses.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">No courses found matching your search</p>
                    <Button onClick={addCustomCourse} variant="outline" className="gap-2">
                      <Plus className="w-4 h-4" />
                      Add Custom Course
                    </Button>
                  </div>
                )}

                {/* Custom Course Option */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.01 }}
                  onClick={addCustomCourse}
                  className="p-4 rounded-xl border border-dashed border-border hover:border-primary/50 hover:bg-primary/5 cursor-pointer transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                      <Plus className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Add Custom Course</h4>
                      <p className="text-sm text-muted-foreground">Enter course details manually</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ) : (
              /* Selected Course Details */
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 flex flex-col"
              >
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setSelectedCourse(null)}
                  className="self-start mb-4 gap-2"
                >
                  <X className="w-4 h-4" />
                  Back to courses
                </Button>

                <Card className="flex-1 border-primary/20 bg-primary/5">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-primary/20 text-primary hover:bg-primary/30">{selectedCourse.code}</Badge>
                          <Badge variant="outline">{selectedCourse.credits} Credits</Badge>
                        </div>
                        <h3 className="text-xl font-bold text-foreground">{selectedCourse.name}</h3>
                        <p className="text-muted-foreground">{selectedCourse.department}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="p-4 rounded-xl bg-background border border-border/50">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Instructor</p>
                        <p className="font-semibold">{selectedCourse.instructor}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-background border border-border/50">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Schedule</p>
                        <p className="font-semibold">{selectedCourse.schedule}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-background border border-border/50">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Enrolled Students</p>
                        <p className="font-semibold">{selectedCourse.students}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-background border border-border/50">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Credit Hours</p>
                        <p className="font-semibold">{selectedCourse.credits}</p>
                      </div>
                    </div>

                    {/* Grade Selection */}
                    <div className="mb-6">
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Select Your Grade (or expected grade)
                      </label>
                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                        {Object.keys(gradePoints).map((grade) => (
                          <Button
                            key={grade}
                            variant={selectedGrade === grade ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedGrade(grade)}
                            className={selectedGrade === grade ? "bg-gradient-to-r from-primary to-accent" : ""}
                          >
                            {grade}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <Button 
                      onClick={addCourseFromModal}
                      className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/25"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Course with Grade {selectedGrade}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
