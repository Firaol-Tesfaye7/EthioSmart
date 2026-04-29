"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  BookOpen, 
  Search, 
  Plus,
  MoreVertical,
  Users,
  Clock,
  Edit,
  Trash2,
  Eye
} from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const courses = [
  { id: 1, code: "CS301", name: "Data Structures & Algorithms", instructor: "Dr. Mulugeta Bekele", department: "Computer Science", students: 45, credits: 3, status: "Active" },
  { id: 2, code: "CS302", name: "Database Systems", instructor: "Dr. Hana Tesfaye", department: "Computer Science", students: 38, credits: 3, status: "Active" },
  { id: 3, code: "CS303", name: "Software Engineering", instructor: "Dr. Samuel Girma", department: "Computer Science", students: 52, credits: 4, status: "Active" },
  { id: 4, code: "CS304", name: "Computer Networks", instructor: "Dr. Meron Assefa", department: "Computer Science", students: 41, credits: 3, status: "Active" },
  { id: 5, code: "CS305", name: "Operating Systems", instructor: "Dr. Yonas Tadesse", department: "Computer Science", students: 35, credits: 3, status: "Active" },
  { id: 6, code: "CS401", name: "Artificial Intelligence", instructor: "Dr. Abeba Haile", department: "Computer Science", students: 28, credits: 3, status: "Active" },
  { id: 7, code: "EE201", name: "Circuit Analysis", instructor: "Dr. Kebede Alemu", department: "Electrical Engineering", students: 55, credits: 4, status: "Active" },
  { id: 8, code: "ME101", name: "Engineering Mechanics", instructor: "Dr. Tigist Woldemariam", department: "Mechanical Engineering", students: 62, credits: 3, status: "Archived" },
]

const stats = [
  { label: "Total Courses", value: "156", icon: BookOpen, color: "from-blue-500 to-indigo-600" },
  { label: "Active Courses", value: "142", icon: BookOpen, color: "from-emerald-500 to-teal-500" },
  { label: "Total Enrollments", value: "12,458", icon: Users, color: "from-orange-500 to-red-500" },
  { label: "Avg. Credits", value: "3.2", icon: Clock, color: "from-primary to-accent" },
]

export default function ManageCoursesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDepartment = departmentFilter === "all" || course.department === departmentFilter
    return matchesSearch && matchesDepartment
  })

  const departments = [...new Set(courses.map(c => c.department))]

  return (
    <div className="flex flex-col min-h-screen">
      <AdminHeader 
        title="Manage Courses" 
        subtitle="View and manage all platform courses"
      />

      <div className="flex-1 p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Courses Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  All Courses ({filteredCourses.length})
                </CardTitle>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search courses..."
                      className="pl-9"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-primary to-accent">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Course
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Add New Course</DialogTitle>
                        <DialogDescription>
                          Create a new course for the platform
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="code">Course Code</Label>
                            <Input id="code" placeholder="e.g., CS401" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="credits">Credits</Label>
                            <Input id="credits" type="number" placeholder="3" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="name">Course Name</Label>
                          <Input id="name" placeholder="e.g., Machine Learning" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="instructor">Instructor</Label>
                          <Input id="instructor" placeholder="e.g., Dr. John Doe" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="department">Department</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select department" />
                            </SelectTrigger>
                            <SelectContent>
                              {departments.map((dept) => (
                                <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea id="description" placeholder="Course description..." />
                        </div>
                        <Button className="w-full bg-gradient-to-r from-primary to-accent">
                          Create Course
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Course Name</TableHead>
                    <TableHead>Instructor</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Students</TableHead>
                    <TableHead>Credits</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCourses.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell className="font-medium">{course.code}</TableCell>
                      <TableCell>{course.name}</TableCell>
                      <TableCell>{course.instructor}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{course.department}</Badge>
                      </TableCell>
                      <TableCell>{course.students}</TableCell>
                      <TableCell>{course.credits}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            course.status === "Active" 
                              ? "border-emerald-500 text-emerald-500" 
                              : "border-muted-foreground text-muted-foreground"
                          }
                        >
                          {course.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit Course
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete Course
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
