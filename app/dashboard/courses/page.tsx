"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  BookOpen, Clock, Users, FileText, Play, Plus, Search, Filter, X, CheckCircle,
  Video, Download, File, Image, ChevronRight, ArrowLeft, PlayCircle, Pause,
  Lock, CheckCircle2, Circle, FileType, Presentation, Link2
} from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const enrolledCourses = [
  {
    id: 1,
    name: "Data Structures & Algorithms",
    code: "CS301",
    instructor: "Dr. Mulugeta Bekele",
    progress: 75,
    credits: 3,
    schedule: "Mon, Wed, Fri - 8:00 AM",
    students: 45,
    status: "In Progress",
    thumbnail: "/api/placeholder/400/200",
    modules: [
      {
        id: 1,
        title: "Introduction to Data Structures",
        completed: true,
        lessons: [
          { id: 1, title: "What are Data Structures?", type: "video", duration: "15:30", completed: true },
          { id: 2, title: "Why Study Data Structures?", type: "video", duration: "12:45", completed: true },
          { id: 3, title: "Module 1 Quiz", type: "quiz", questions: 10, completed: true },
        ]
      },
      {
        id: 2,
        title: "Arrays and Linked Lists",
        completed: true,
        lessons: [
          { id: 4, title: "Arrays Fundamentals", type: "video", duration: "22:15", completed: true },
          { id: 5, title: "Dynamic Arrays", type: "video", duration: "18:30", completed: true },
          { id: 6, title: "Singly Linked Lists", type: "video", duration: "25:00", completed: true },
          { id: 7, title: "Doubly Linked Lists", type: "video", duration: "20:10", completed: true },
          { id: 8, title: "Practice Problems", type: "assignment", completed: true },
        ]
      },
      {
        id: 3,
        title: "Stacks and Queues",
        completed: true,
        lessons: [
          { id: 9, title: "Stack Implementation", type: "video", duration: "19:45", completed: true },
          { id: 10, title: "Stack Applications", type: "video", duration: "16:20", completed: true },
          { id: 11, title: "Queue Fundamentals", type: "video", duration: "21:00", completed: true },
          { id: 12, title: "Module 3 Quiz", type: "quiz", questions: 15, completed: true },
        ]
      },
      {
        id: 4,
        title: "Trees and Binary Trees",
        completed: false,
        lessons: [
          { id: 13, title: "Introduction to Trees", type: "video", duration: "17:30", completed: true },
          { id: 14, title: "Binary Tree Traversals", type: "video", duration: "24:15", completed: false },
          { id: 15, title: "Binary Search Trees", type: "video", duration: "28:00", completed: false },
          { id: 16, title: "AVL Trees", type: "video", duration: "32:45", completed: false },
          { id: 17, title: "Tree Assignment", type: "assignment", completed: false },
        ]
      },
      {
        id: 5,
        title: "Graphs and Graph Algorithms",
        completed: false,
        lessons: [
          { id: 18, title: "Graph Representations", type: "video", duration: "20:00", completed: false, locked: true },
          { id: 19, title: "BFS and DFS", type: "video", duration: "26:30", completed: false, locked: true },
          { id: 20, title: "Shortest Path Algorithms", type: "video", duration: "35:00", completed: false, locked: true },
        ]
      },
    ],
    materials: [
      { id: 1, name: "Course Syllabus.pdf", type: "pdf", size: "245 KB", date: "Jan 15, 2024" },
      { id: 2, name: "Lecture Slides - Week 1.pptx", type: "pptx", size: "3.2 MB", date: "Jan 15, 2024" },
      { id: 3, name: "Lecture Slides - Week 2.pptx", type: "pptx", size: "4.1 MB", date: "Jan 22, 2024" },
      { id: 4, name: "Lecture Slides - Week 3.pptx", type: "pptx", size: "3.8 MB", date: "Jan 29, 2024" },
      { id: 5, name: "Assignment 1 - Arrays.pdf", type: "pdf", size: "156 KB", date: "Jan 20, 2024" },
      { id: 6, name: "Assignment 2 - Linked Lists.pdf", type: "pdf", size: "189 KB", date: "Feb 3, 2024" },
      { id: 7, name: "Textbook Chapter 1-3.pdf", type: "pdf", size: "12.5 MB", date: "Jan 15, 2024" },
      { id: 8, name: "Practice Problems Set 1.pdf", type: "pdf", size: "320 KB", date: "Jan 25, 2024" },
      { id: 9, name: "Code Examples.zip", type: "zip", size: "1.8 MB", date: "Feb 1, 2024" },
      { id: 10, name: "Video Recording - Live Session.mp4", type: "video", size: "856 MB", date: "Feb 5, 2024" },
    ]
  },
  {
    id: 2,
    name: "Database Systems",
    code: "CS302",
    instructor: "Dr. Hana Tesfaye",
    progress: 60,
    credits: 3,
    schedule: "Tue, Thu - 10:00 AM",
    students: 38,
    status: "In Progress",
    thumbnail: "/api/placeholder/400/200",
    modules: [
      {
        id: 1,
        title: "Introduction to Databases",
        completed: true,
        lessons: [
          { id: 1, title: "Database Concepts", type: "video", duration: "20:00", completed: true },
          { id: 2, title: "DBMS Overview", type: "video", duration: "18:30", completed: true },
        ]
      },
      {
        id: 2,
        title: "Relational Model",
        completed: true,
        lessons: [
          { id: 3, title: "Relational Data Model", type: "video", duration: "25:00", completed: true },
          { id: 4, title: "Keys and Constraints", type: "video", duration: "22:15", completed: true },
        ]
      },
      {
        id: 3,
        title: "SQL Fundamentals",
        completed: false,
        lessons: [
          { id: 5, title: "SELECT Statements", type: "video", duration: "28:00", completed: true },
          { id: 6, title: "JOINs and Subqueries", type: "video", duration: "32:00", completed: false },
        ]
      },
    ],
    materials: [
      { id: 1, name: "Database Syllabus.pdf", type: "pdf", size: "198 KB", date: "Jan 16, 2024" },
      { id: 2, name: "ER Diagram Examples.pdf", type: "pdf", size: "2.1 MB", date: "Jan 23, 2024" },
      { id: 3, name: "SQL Cheatsheet.pdf", type: "pdf", size: "450 KB", date: "Feb 1, 2024" },
    ]
  },
  {
    id: 3,
    name: "Software Engineering",
    code: "CS303",
    instructor: "Dr. Samuel Girma",
    progress: 85,
    credits: 4,
    schedule: "Mon, Wed - 2:00 PM",
    students: 52,
    status: "In Progress",
    thumbnail: "/api/placeholder/400/200",
    modules: [
      {
        id: 1,
        title: "Software Development Life Cycle",
        completed: true,
        lessons: [
          { id: 1, title: "SDLC Models", type: "video", duration: "24:00", completed: true },
          { id: 2, title: "Agile Methodology", type: "video", duration: "28:30", completed: true },
        ]
      },
    ],
    materials: [
      { id: 1, name: "SE Course Outline.pdf", type: "pdf", size: "220 KB", date: "Jan 15, 2024" },
      { id: 2, name: "UML Diagrams Guide.pdf", type: "pdf", size: "5.2 MB", date: "Jan 28, 2024" },
    ]
  },
  {
    id: 4,
    name: "Computer Networks",
    code: "CS304",
    instructor: "Dr. Meron Assefa",
    progress: 45,
    credits: 3,
    schedule: "Tue, Thu - 4:00 PM",
    students: 41,
    status: "In Progress",
    thumbnail: "/api/placeholder/400/200",
    modules: [
      {
        id: 1,
        title: "Network Fundamentals",
        completed: true,
        lessons: [
          { id: 1, title: "Introduction to Networks", type: "video", duration: "18:00", completed: true },
        ]
      },
    ],
    materials: [
      { id: 1, name: "Networking Basics.pdf", type: "pdf", size: "3.5 MB", date: "Jan 17, 2024" },
    ]
  },
  {
    id: 5,
    name: "Operating Systems",
    code: "CS305",
    instructor: "Dr. Yonas Tadesse",
    progress: 30,
    credits: 3,
    schedule: "Fri - 10:00 AM",
    students: 35,
    status: "In Progress",
    thumbnail: "/api/placeholder/400/200",
    modules: [
      {
        id: 1,
        title: "OS Introduction",
        completed: true,
        lessons: [
          { id: 1, title: "What is an OS?", type: "video", duration: "15:00", completed: true },
        ]
      },
    ],
    materials: [
      { id: 1, name: "OS Concepts.pdf", type: "pdf", size: "4.8 MB", date: "Jan 19, 2024" },
    ]
  },
  {
    id: 6,
    name: "Artificial Intelligence",
    code: "CS401",
    instructor: "Dr. Abeba Haile",
    progress: 20,
    credits: 3,
    schedule: "Wed, Fri - 12:00 PM",
    students: 28,
    status: "In Progress",
    thumbnail: "/api/placeholder/400/200",
    modules: [
      {
        id: 1,
        title: "AI Foundations",
        completed: false,
        lessons: [
          { id: 1, title: "History of AI", type: "video", duration: "22:00", completed: true },
          { id: 2, title: "AI Applications", type: "video", duration: "19:30", completed: false },
        ]
      },
    ],
    materials: [
      { id: 1, name: "AI Introduction.pdf", type: "pdf", size: "2.9 MB", date: "Jan 20, 2024" },
    ]
  },
]

const availableCourses = [
  {
    id: 101,
    name: "Machine Learning",
    code: "CS402",
    instructor: "Dr. Kidist Mekonnen",
    credits: 3,
    schedule: "Mon, Wed - 10:00 AM",
    students: 32,
    department: "Computer Science",
    prerequisites: "CS301, CS401",
    description: "Introduction to machine learning algorithms, neural networks, and deep learning concepts.",
  },
  {
    id: 102,
    name: "Cyber Security",
    code: "CS403",
    instructor: "Dr. Tadesse Alemu",
    credits: 3,
    schedule: "Tue, Thu - 2:00 PM",
    students: 25,
    department: "Computer Science",
    prerequisites: "CS304",
    description: "Learn about network security, cryptography, and ethical hacking principles.",
  },
  {
    id: 103,
    name: "Mobile App Development",
    code: "CS404",
    instructor: "Dr. Frehiwot Tadesse",
    credits: 3,
    schedule: "Mon, Fri - 4:00 PM",
    students: 40,
    department: "Computer Science",
    prerequisites: "CS303",
    description: "Build native and cross-platform mobile applications using modern frameworks.",
  },
]

const getFileIcon = (type: string) => {
  switch (type) {
    case "pdf":
      return <FileText className="w-5 h-5 text-red-500" />
    case "pptx":
      return <Presentation className="w-5 h-5 text-orange-500" />
    case "video":
    case "mp4":
      return <Video className="w-5 h-5 text-blue-500" />
    case "zip":
      return <File className="w-5 h-5 text-yellow-500" />
    case "image":
      return <Image className="w-5 h-5 text-green-500" />
    default:
      return <FileType className="w-5 h-5 text-gray-500" />
  }
}

const getLessonIcon = (type: string, completed: boolean, locked?: boolean) => {
  if (locked) return <Lock className="w-4 h-4 text-muted-foreground" />
  if (type === "video") return <PlayCircle className="w-4 h-4 text-primary" />
  if (type === "quiz") return <FileText className="w-4 h-4 text-accent" />
  if (type === "assignment") return <File className="w-4 h-4 text-orange-500" />
  return <Circle className="w-4 h-4" />
}

export default function CoursesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("all")
  const [selectedCourse, setSelectedCourse] = useState<typeof availableCourses[0] | null>(null)
  const [enrolledIds, setEnrolledIds] = useState<number[]>([])
  const [viewingCourse, setViewingCourse] = useState<typeof enrolledCourses[0] | null>(null)
  const [activeTab, setActiveTab] = useState("content")
  const [expandedModules, setExpandedModules] = useState<number[]>([])
  const [currentLesson, setCurrentLesson] = useState<any>(null)

  const filteredCourses = availableCourses.filter((course) => {
    const matchesSearch = 
      course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDepartment = selectedDepartment === "all" || course.department === selectedDepartment
    return matchesSearch && matchesDepartment
  })

  const handleEnroll = (courseId: number) => {
    setEnrolledIds([...enrolledIds, courseId])
  }

  const toggleModule = (moduleId: number) => {
    setExpandedModules(prev => 
      prev.includes(moduleId) 
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    )
  }

  // Course Detail View
  if (viewingCourse) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <DashboardHeader 
          title={viewingCourse.name} 
          subtitle={viewingCourse.code}
        />

        <div className="flex-1 p-6">
          {/* Back Button */}
          <Button 
            variant="ghost" 
            className="mb-4"
            onClick={() => {
              setViewingCourse(null)
              setCurrentLesson(null)
            }}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Courses
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Side - Course Content / Materials */}
            <div className="lg:col-span-2 space-y-6">
              {/* Lesson Player (when a lesson is selected) */}
              <AnimatePresence mode="wait">
                {currentLesson && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <Card className="overflow-hidden">
                      <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                            <PlayCircle className="w-10 h-10 text-primary" />
                          </div>
                          <h3 className="text-xl font-semibold">{currentLesson.title}</h3>
                          <p className="text-muted-foreground mt-1">
                            {currentLesson.type === "video" && `Duration: ${currentLesson.duration}`}
                            {currentLesson.type === "quiz" && `${currentLesson.questions} Questions`}
                            {currentLesson.type === "assignment" && "Assignment"}
                          </p>
                          <Button className="mt-4 bg-gradient-to-r from-primary to-accent">
                            {currentLesson.type === "video" && (
                              <>
                                <Play className="w-4 h-4 mr-2" />
                                Play Video
                              </>
                            )}
                            {currentLesson.type === "quiz" && (
                              <>
                                <FileText className="w-4 h-4 mr-2" />
                                Start Quiz
                              </>
                            )}
                            {currentLesson.type === "assignment" && (
                              <>
                                <File className="w-4 h-4 mr-2" />
                                View Assignment
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold">{currentLesson.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              {currentLesson.type.charAt(0).toUpperCase() + currentLesson.type.slice(1)}
                            </p>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setCurrentLesson(null)}
                          >
                            <X className="w-4 h-4 mr-2" />
                            Close
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="content" className="flex items-center gap-2">
                    <Play className="w-4 h-4" />
                    Course Content
                  </TabsTrigger>
                  <TabsTrigger value="materials" className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Materials
                  </TabsTrigger>
                </TabsList>

                {/* Course Content Tab */}
                <TabsContent value="content" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>Course Modules</span>
                        <Badge variant="secondary">
                          {viewingCourse.modules.filter(m => m.completed).length}/{viewingCourse.modules.length} Completed
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="divide-y">
                        {viewingCourse.modules.map((module, index) => (
                          <div key={module.id}>
                            {/* Module Header */}
                            <button
                              className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                              onClick={() => toggleModule(module.id)}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  module.completed 
                                    ? "bg-green-500/20 text-green-500" 
                                    : "bg-primary/20 text-primary"
                                }`}>
                                  {module.completed ? (
                                    <CheckCircle2 className="w-5 h-5" />
                                  ) : (
                                    <span className="font-semibold text-sm">{index + 1}</span>
                                  )}
                                </div>
                                <div className="text-left">
                                  <h4 className="font-medium">{module.title}</h4>
                                  <p className="text-sm text-muted-foreground">
                                    {module.lessons.length} lessons
                                  </p>
                                </div>
                              </div>
                              <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${
                                expandedModules.includes(module.id) ? "rotate-90" : ""
                              }`} />
                            </button>

                            {/* Lessons List */}
                            <AnimatePresence>
                              {expandedModules.includes(module.id) && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <div className="bg-muted/30 border-t">
                                    {module.lessons.map((lesson: any) => (
                                      <button
                                        key={lesson.id}
                                        className={`w-full p-3 pl-16 flex items-center justify-between hover:bg-muted/50 transition-colors ${
                                          lesson.locked ? "opacity-50 cursor-not-allowed" : ""
                                        } ${currentLesson?.id === lesson.id ? "bg-primary/10" : ""}`}
                                        onClick={() => !lesson.locked && setCurrentLesson(lesson)}
                                        disabled={lesson.locked}
                                      >
                                        <div className="flex items-center gap-3">
                                          {lesson.completed ? (
                                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                                          ) : (
                                            getLessonIcon(lesson.type, lesson.completed, lesson.locked)
                                          )}
                                          <div className="text-left">
                                            <p className="text-sm font-medium">{lesson.title}</p>
                                            <p className="text-xs text-muted-foreground">
                                              {lesson.type === "video" && lesson.duration}
                                              {lesson.type === "quiz" && `${lesson.questions} questions`}
                                              {lesson.type === "assignment" && "Assignment"}
                                            </p>
                                          </div>
                                        </div>
                                        {lesson.locked ? (
                                          <Badge variant="outline" className="text-xs">
                                            <Lock className="w-3 h-3 mr-1" />
                                            Locked
                                          </Badge>
                                        ) : lesson.completed ? (
                                          <Badge className="bg-green-500/10 text-green-600 text-xs">
                                            Completed
                                          </Badge>
                                        ) : (
                                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                                        )}
                                      </button>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Materials Tab */}
                <TabsContent value="materials" className="mt-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>Course Materials</span>
                        <Badge variant="secondary">
                          {viewingCourse.materials.length} Files
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="divide-y">
                        {viewingCourse.materials.map((material: any) => (
                          <motion.div
                            key={material.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors cursor-pointer group"
                          >
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                                {getFileIcon(material.type)}
                              </div>
                              <div>
                                <h4 className="font-medium group-hover:text-primary transition-colors">
                                  {material.name}
                                </h4>
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                  <span>{material.size}</span>
                                  <span>-</span>
                                  <span>{material.date}</span>
                                </div>
                              </div>
                            </div>
                            <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                              <Download className="w-4 h-4" />
                            </Button>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Download All Button */}
                  <div className="mt-4">
                    <Button variant="outline" className="w-full">
                      <Download className="w-4 h-4 mr-2" />
                      Download All Materials
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right Side - Course Info */}
            <div className="space-y-6">
              {/* Course Progress Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Your Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-center">
                    <div className="relative w-32 h-32">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="currentColor"
                          strokeWidth="12"
                          fill="none"
                          className="text-muted"
                        />
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="url(#progressGradient)"
                          strokeWidth="12"
                          fill="none"
                          strokeLinecap="round"
                          strokeDasharray={`${viewingCourse.progress * 3.52} 352`}
                        />
                        <defs>
                          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="hsl(var(--primary))" />
                            <stop offset="100%" stopColor="hsl(var(--accent))" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-bold">{viewingCourse.progress}%</span>
                      </div>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Completed Modules</span>
                      <span className="font-medium">
                        {viewingCourse.modules.filter(m => m.completed).length}/{viewingCourse.modules.length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Total Lessons</span>
                      <span className="font-medium">
                        {viewingCourse.modules.reduce((acc, m) => acc + m.lessons.length, 0)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Materials</span>
                      <span className="font-medium">{viewingCourse.materials.length} files</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Course Details Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Course Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Instructor</p>
                      <p className="font-medium">{viewingCourse.instructor}</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Schedule</p>
                      <p className="font-medium">{viewingCourse.schedule}</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Credits</p>
                      <p className="font-medium">{viewingCourse.credits} Credit Hours</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Classmates</p>
                      <p className="font-medium">{viewingCourse.students} Students</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Links */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <Link2 className="w-4 h-4 mr-2" />
                    Course Syllabus
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-2" />
                    Discussion Forum
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Assignments
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Main Courses List View
  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader 
        title="My Courses" 
        subtitle="View and manage your enrolled courses"
      />

      <div className="flex-1 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Currently Enrolled</p>
              <p className="text-xl font-bold">{enrolledCourses.length} Courses</p>
            </div>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                <Plus className="w-4 h-4 mr-2" />
                Add Course
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[85vh] overflow-hidden flex flex-col">
              <DialogHeader>
                <DialogTitle className="text-2xl flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                    <Plus className="w-5 h-5 text-primary" />
                  </div>
                  Add New Course
                </DialogTitle>
                <DialogDescription>
                  Browse and enroll in available courses for the current semester
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search courses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="w-full sm:w-48">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <ScrollArea className="flex-1">
                <div className="space-y-3 pr-4">
                  {filteredCourses.map((course) => {
                    const isEnrolled = enrolledIds.includes(course.id)
                    return (
                      <motion.div
                        key={course.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-xl border hover:border-primary/50 transition-all"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="secondary">{course.code}</Badge>
                              <Badge className="bg-primary/10 text-primary">{course.credits} Credits</Badge>
                              {isEnrolled && (
                                <Badge className="bg-green-500/10 text-green-600">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Enrolled
                                </Badge>
                              )}
                            </div>
                            <h4 className="font-semibold">{course.name}</h4>
                            <p className="text-sm text-muted-foreground">{course.instructor}</p>
                            <p className="text-sm text-muted-foreground mt-2">{course.description}</p>
                          </div>
                          <Button
                            size="sm"
                            disabled={isEnrolled}
                            onClick={() => handleEnroll(course.id)}
                            className={isEnrolled ? "bg-green-500/20 text-green-600" : "bg-gradient-to-r from-primary to-accent"}
                          >
                            {isEnrolled ? (
                              <>
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Enrolled
                              </>
                            ) : (
                              <>
                                <Plus className="w-4 h-4 mr-1" />
                                Enroll
                              </>
                            )}
                          </Button>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </ScrollArea>
            </DialogContent>
          </Dialog>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrolledCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-all group cursor-pointer"
                onClick={() => setViewingCourse(course)}
              >
                <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-primary/30" />
                  </div>
                  <Badge className="absolute top-3 left-3 bg-white/90 text-foreground">
                    {course.code}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                    {course.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{course.instructor}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{course.schedule.split(" - ")[1]}</span>
                    </div>
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-primary to-accent"
                      onClick={(e) => {
                        e.stopPropagation()
                        setViewingCourse(course)
                      }}
                    >
                      Continue
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
