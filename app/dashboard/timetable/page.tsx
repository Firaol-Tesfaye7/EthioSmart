"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Plus, 
  Trash2, 
  Edit2, 
  GraduationCap,
  Sparkles,
  ChevronRight,
  BookOpen,
  Coffee,
  Dumbbell,
  Moon,
  Sun,
  Utensils,
  CheckCircle2,
  Wand2,
  X,
  RefreshCw,
  Download,
  Share2,
  Library,
  Briefcase,
  Users,
  Globe,
  Heart,
  Music,
  Bed,
  Bus,
  Shirt,
  PenLine
} from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
const timeSlots = ["5:00 AM", "6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM"]

const colorOptions = [
  { name: "Blue", value: "from-blue-500 to-indigo-600", bg: "bg-blue-500" },
  { name: "Green", value: "from-emerald-500 to-teal-500", bg: "bg-emerald-500" },
  { name: "Orange", value: "from-orange-500 to-red-500", bg: "bg-orange-500" },
  { name: "Purple", value: "from-primary to-accent", bg: "bg-primary" },
  { name: "Pink", value: "from-pink-500 to-rose-500", bg: "bg-pink-500" },
  { name: "Amber", value: "from-amber-500 to-orange-500", bg: "bg-amber-500" },
  { name: "Cyan", value: "from-cyan-500 to-blue-500", bg: "bg-cyan-500" },
  { name: "Slate", value: "from-slate-500 to-gray-600", bg: "bg-slate-500" },
  { name: "Rose", value: "from-rose-400 to-red-500", bg: "bg-rose-400" },
  { name: "Teal", value: "from-teal-400 to-cyan-500", bg: "bg-teal-400" },
]

const iconOptions = [
  { name: "Book", value: "book", icon: BookOpen },
  { name: "Coffee", value: "coffee", icon: Coffee },
  { name: "Gym", value: "dumbbell", icon: Dumbbell },
  { name: "Moon", value: "moon", icon: Moon },
  { name: "Food", value: "utensils", icon: Utensils },
  { name: "Star", value: "sparkles", icon: Sparkles },
  { name: "Library", value: "library", icon: Library },
  { name: "Work", value: "briefcase", icon: Briefcase },
  { name: "People", value: "users", icon: Users },
  { name: "Globe", value: "globe", icon: Globe },
  { name: "Heart", value: "heart", icon: Heart },
  { name: "Music", value: "music", icon: Music },
  { name: "Sleep", value: "bed", icon: Bed },
  { name: "Travel", value: "bus", icon: Bus },
]

// These would come from the courses page (enrolled courses)
const enrolledCourses = [
  { id: "1", code: "CS301", name: "Data Structures & Algorithms", instructor: "Dr. Abebe Kebede", schedule: [
    { day: "Monday", time: "9:00 AM", duration: 2, room: "Block A, Room 201" },
    { day: "Wednesday", time: "9:00 AM", duration: 2, room: "Block A, Room 201" },
    { day: "Friday", time: "10:00 AM", duration: 1, room: "Lab 3" },
  ]},
  { id: "2", code: "CS302", name: "Database Management Systems", instructor: "Prof. Sara Tadesse", schedule: [
    { day: "Tuesday", time: "10:00 AM", duration: 2, room: "Block B, Room 105" },
    { day: "Thursday", time: "10:00 AM", duration: 2, room: "Block B, Room 105" },
  ]},
  { id: "3", code: "CS303", name: "Computer Networks", instructor: "Dr. Yonas Hailu", schedule: [
    { day: "Monday", time: "2:00 PM", duration: 2, room: "Block C, Room 301" },
    { day: "Wednesday", time: "2:00 PM", duration: 1, room: "Lab 5" },
  ]},
  { id: "4", code: "CS304", name: "Software Engineering", instructor: "Dr. Meron Assefa", schedule: [
    { day: "Tuesday", time: "8:00 AM", duration: 2, room: "Block A, Room 102" },
    { day: "Thursday", time: "8:00 AM", duration: 2, room: "Block A, Room 102" },
  ]},
  { id: "5", code: "MATH201", name: "Discrete Mathematics", instructor: "Prof. Daniel Girma", schedule: [
    { day: "Friday", time: "8:00 AM", duration: 2, room: "Block D, Room 201" },
  ]},
]

interface ScheduleItem {
  id: string
  day: string
  time: string
  duration: number
  title: string
  subtitle: string
  location: string
  color: string
  type: "course" | "personal"
  icon?: string
}

interface PersonalActivity {
  id: string
  name: string
  icon: string
  description: string
  defaultTime: string
  defaultDuration: number
  color: string
  enabled: boolean
  customTime?: string
  daysOfWeek: string[]
  isCustom?: boolean
}

interface CustomActivity {
  name: string
  description: string
  icon: string
  time: string
  duration: string
  color: string
  daysOfWeek: string[]
}

export default function TimetablePage() {
  const [hasSetup, setHasSetup] = useState(false)
  const [schedule, setSchedule] = useState<ScheduleItem[]>([])
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [showPreferencesDialog, setShowPreferencesDialog] = useState(false)
  const [selectedItem, setSelectedItem] = useState<ScheduleItem | null>(null)
  const [quickAddSlot, setQuickAddSlot] = useState<{ day: string; time: string } | null>(null)
  const [showCustomActivityForm, setShowCustomActivityForm] = useState(false)
  
  // Custom activity form
  const [customActivity, setCustomActivity] = useState<CustomActivity>({
    name: "",
    description: "",
    icon: "sparkles",
    time: "6:00 PM",
    duration: "1",
    color: colorOptions[0].value,
    daysOfWeek: ["Monday"]
  })

  // Personal activities preferences
  const [personalActivities, setPersonalActivities] = useState<PersonalActivity[]>([
    { 
      id: "breakfast", 
      name: "Breakfast", 
      icon: "coffee", 
      description: "Start your day with energy",
      defaultTime: "7:00 AM", 
      defaultDuration: 1, 
      color: "from-amber-400 to-orange-500",
      enabled: false,
      daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
    },
    { 
      id: "lunch", 
      name: "Lunch Break", 
      icon: "utensils", 
      description: "Midday meal and rest",
      defaultTime: "12:00 PM", 
      defaultDuration: 1, 
      color: "from-green-400 to-emerald-500",
      enabled: false,
      daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
    },
    { 
      id: "dinner", 
      name: "Dinner", 
      icon: "utensils", 
      description: "Evening meal",
      defaultTime: "7:00 PM", 
      defaultDuration: 1, 
      color: "from-orange-400 to-red-500",
      enabled: false,
      daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    },
    { 
      id: "study", 
      name: "Study Time", 
      icon: "book", 
      description: "Focused learning sessions",
      defaultTime: "6:00 PM", 
      defaultDuration: 2, 
      color: "from-blue-400 to-indigo-500",
      enabled: false,
      daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
    },
    { 
      id: "exercise", 
      name: "Exercise / Gym", 
      icon: "dumbbell", 
      description: "Stay fit and healthy",
      defaultTime: "6:00 AM", 
      defaultDuration: 1, 
      color: "from-rose-400 to-pink-500",
      enabled: false,
      daysOfWeek: ["Monday", "Wednesday", "Friday"]
    },
    { 
      id: "prayer", 
      name: "Prayer / Meditation", 
      icon: "moon", 
      description: "Spiritual wellness",
      defaultTime: "5:30 AM", 
      defaultDuration: 1, 
      color: "from-purple-400 to-violet-500",
      enabled: false,
      daysOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    },
    { 
      id: "club", 
      name: "Club Activity", 
      icon: "sparkles", 
      description: "Extracurricular activities",
      defaultTime: "4:00 PM", 
      defaultDuration: 2, 
      color: "from-cyan-400 to-blue-500",
      enabled: false,
      daysOfWeek: ["Tuesday", "Thursday"]
    },
    { 
      id: "library", 
      name: "Library Time", 
      icon: "library", 
      description: "Research and reading",
      defaultTime: "3:00 PM", 
      defaultDuration: 2, 
      color: "from-teal-400 to-cyan-500",
      enabled: false,
      daysOfWeek: ["Monday", "Wednesday", "Friday"]
    },
    { 
      id: "parttime", 
      name: "Part-time Job", 
      icon: "briefcase", 
      description: "Work schedule",
      defaultTime: "5:00 PM", 
      defaultDuration: 3, 
      color: "from-slate-500 to-gray-600",
      enabled: false,
      daysOfWeek: ["Saturday"]
    },
    { 
      id: "tutoring", 
      name: "Tutoring Session", 
      icon: "users", 
      description: "Give or receive tutoring",
      defaultTime: "4:00 PM", 
      defaultDuration: 1, 
      color: "from-indigo-400 to-purple-500",
      enabled: false,
      daysOfWeek: ["Monday", "Wednesday"]
    },
    { 
      id: "social", 
      name: "Social Time", 
      icon: "users", 
      description: "Friends and family",
      defaultTime: "6:00 PM", 
      defaultDuration: 2, 
      color: "from-yellow-400 to-amber-500",
      enabled: false,
      daysOfWeek: ["Friday", "Saturday"]
    },
  ])

  // New item form state
  const [newItem, setNewItem] = useState({
    title: "",
    subtitle: "",
    day: "",
    time: "",
    duration: "1",
    location: "",
    color: colorOptions[0].value,
    type: "personal" as "course" | "personal"
  })

  const toggleActivity = (activityId: string) => {
    setPersonalActivities(prev => 
      prev.map(activity => 
        activity.id === activityId 
          ? { ...activity, enabled: !activity.enabled }
          : activity
      )
    )
  }

  const updateActivityTime = (activityId: string, time: string) => {
    setPersonalActivities(prev => 
      prev.map(activity => 
        activity.id === activityId 
          ? { ...activity, customTime: time }
          : activity
      )
    )
  }

  const updateActivityDays = (activityId: string, day: string) => {
    setPersonalActivities(prev => 
      prev.map(activity => {
        if (activity.id !== activityId) return activity
        const newDays = activity.daysOfWeek.includes(day)
          ? activity.daysOfWeek.filter(d => d !== day)
          : [...activity.daysOfWeek, day]
        return { ...activity, daysOfWeek: newDays }
      })
    )
  }

  const deleteCustomActivity = (activityId: string) => {
    setPersonalActivities(prev => prev.filter(a => a.id !== activityId))
  }

  const addCustomActivity = () => {
    if (!customActivity.name || customActivity.daysOfWeek.length === 0) return

    const newActivity: PersonalActivity = {
      id: `custom-${Date.now()}`,
      name: customActivity.name,
      icon: customActivity.icon,
      description: customActivity.description || "Custom activity",
      defaultTime: customActivity.time,
      defaultDuration: parseInt(customActivity.duration),
      color: customActivity.color,
      enabled: true,
      daysOfWeek: customActivity.daysOfWeek,
      isCustom: true
    }

    setPersonalActivities(prev => [...prev, newActivity])
    setCustomActivity({
      name: "",
      description: "",
      icon: "sparkles",
      time: "6:00 PM",
      duration: "1",
      color: colorOptions[0].value,
      daysOfWeek: ["Monday"]
    })
    setShowCustomActivityForm(false)
  }

  const toggleCustomActivityDay = (day: string) => {
    setCustomActivity(prev => ({
      ...prev,
      daysOfWeek: prev.daysOfWeek.includes(day)
        ? prev.daysOfWeek.filter(d => d !== day)
        : [...prev.daysOfWeek, day]
    }))
  }

  const generateSchedule = () => {
    const newSchedule: ScheduleItem[] = []
    
    // Add ALL enrolled courses automatically
    enrolledCourses.forEach((course, index) => {
      course.schedule.forEach((slot, slotIndex) => {
        newSchedule.push({
          id: `course-${course.id}-${slotIndex}`,
          day: slot.day,
          time: slot.time,
          duration: slot.duration,
          title: course.name,
          subtitle: course.code,
          location: slot.room,
          color: colorOptions[index % colorOptions.length].value,
          type: "course"
        })
      })
    })

    // Add enabled personal activities
    personalActivities.filter(a => a.enabled).forEach((activity) => {
      activity.daysOfWeek.forEach((day, index) => {
        newSchedule.push({
          id: `${activity.id}-${index}`,
          day,
          time: activity.customTime || activity.defaultTime,
          duration: activity.defaultDuration,
          title: activity.name,
          subtitle: activity.description,
          location: "",
          color: activity.color,
          type: "personal",
          icon: activity.icon
        })
      })
    })

    setSchedule(newSchedule)
    setHasSetup(true)
    setShowPreferencesDialog(false)
  }

  const handleAddItem = () => {
    if (!newItem.title || !newItem.day || !newItem.time) return
    
    const item: ScheduleItem = {
      id: Date.now().toString(),
      day: newItem.day,
      time: newItem.time,
      duration: parseInt(newItem.duration),
      title: newItem.title,
      subtitle: newItem.subtitle,
      location: newItem.location,
      color: newItem.color,
      type: newItem.type
    }
    
    setSchedule([...schedule, item])
    setNewItem({
      title: "",
      subtitle: "",
      day: "",
      time: "",
      duration: "1",
      location: "",
      color: colorOptions[0].value,
      type: "personal"
    })
    setShowAddDialog(false)
    setQuickAddSlot(null)
  }

  const handleDeleteItem = () => {
    if (!selectedItem) return
    setSchedule(schedule.filter(s => s.id !== selectedItem.id))
    setSelectedItem(null)
    setShowDeleteDialog(false)
  }

  const getScheduleForSlot = (day: string, time: string) => {
    return schedule.find((s) => s.day === day && s.time === time)
  }

  const getIconComponent = (iconName?: string) => {
    switch (iconName) {
      case "utensils": return Utensils
      case "book": return BookOpen
      case "dumbbell": return Dumbbell
      case "coffee": return Coffee
      case "moon": return Moon
      case "sparkles": return Sparkles
      case "library": return Library
      case "briefcase": return Briefcase
      case "users": return Users
      case "globe": return Globe
      case "heart": return Heart
      case "music": return Music
      case "bed": return Bed
      case "bus": return Bus
      case "shirt": return Shirt
      default: return GraduationCap
    }
  }

  // Setup Screen - Ask about personal activities
  if (!hasSetup) {
    return (
      <div className="flex flex-col min-h-screen">
        <DashboardHeader 
          title="Class Timetable" 
          subtitle="Set up your weekly schedule"
        />

        <div className="flex-1 p-6 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-3xl"
          >
            <Card className="border-0 shadow-2xl overflow-hidden">
              {/* Header with gradient */}
              <div className="bg-gradient-to-r from-primary to-accent p-6 text-white">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Calendar className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Generate Your Timetable</h2>
                    <p className="text-white/80">Your {enrolledCourses.length} enrolled courses will be included automatically</p>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Enrolled Courses Preview */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    Your Enrolled Courses
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {enrolledCourses.map(course => (
                      <Badge key={course.id} variant="secondary" className="px-3 py-1">
                        {course.code} - {course.name}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    These courses are from your enrolled courses page and will be added automatically
                  </p>
                </div>

                <div className="border-t pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-primary" />
                        Add Personal Activities (Optional)
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Select activities you want to include in your timetable
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 max-h-[300px] overflow-y-auto pr-2 mb-4">
                    {personalActivities.map((activity) => {
                      const IconComponent = getIconComponent(activity.icon)
                      return (
                        <motion.div
                          key={activity.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            activity.enabled
                              ? "border-primary bg-primary/5"
                              : "border-border"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activity.color} flex items-center justify-center text-white`}>
                                <IconComponent className="w-5 h-5" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="font-medium">{activity.name}</p>
                                  {activity.isCustom && (
                                    <Badge variant="outline" className="text-xs">Custom</Badge>
                                  )}
                                </div>
                                <p className="text-xs text-muted-foreground">{activity.description}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {activity.isCustom && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-destructive hover:text-destructive"
                                  onClick={() => deleteCustomActivity(activity.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              )}
                              <Switch
                                checked={activity.enabled}
                                onCheckedChange={() => toggleActivity(activity.id)}
                              />
                            </div>
                          </div>

                          {/* Expanded options when enabled */}
                          <AnimatePresence>
                            {activity.enabled && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-4 pt-4 border-t space-y-3">
                                  <div className="flex items-center gap-3">
                                    <Label className="text-sm w-16">Time:</Label>
                                    <Select 
                                      value={activity.customTime || activity.defaultTime}
                                      onValueChange={(value) => updateActivityTime(activity.id, value)}
                                    >
                                      <SelectTrigger className="w-32 h-8">
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        {timeSlots.map(time => (
                                          <SelectItem key={time} value={time}>{time}</SelectItem>
                                        ))}
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div>
                                    <Label className="text-sm">Days:</Label>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                      {days.map(day => (
                                        <Badge
                                          key={day}
                                          variant={activity.daysOfWeek.includes(day) ? "default" : "outline"}
                                          className="cursor-pointer"
                                          onClick={() => updateActivityDays(activity.id, day)}
                                        >
                                          {day.slice(0, 3)}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      )
                    })}
                  </div>

                  {/* Others - Add Custom Activity */}
                  <div className="border-t pt-4">
                    <AnimatePresence>
                      {!showCustomActivityForm ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <Button
                            variant="outline"
                            className="w-full border-dashed border-2 h-14"
                            onClick={() => setShowCustomActivityForm(true)}
                          >
                            <Plus className="w-5 h-5 mr-2" />
                            Add Other Activity (Custom)
                          </Button>
                        </motion.div>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="border-2 border-primary rounded-xl p-4 bg-primary/5"
                        >
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-semibold flex items-center gap-2">
                              <PenLine className="w-4 h-4 text-primary" />
                              Create Custom Activity
                            </h4>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => setShowCustomActivityForm(false)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>

                          <div className="space-y-4">
                            {/* Activity Name */}
                            <div>
                              <Label className="text-sm font-medium">Activity Name *</Label>
                              <Input
                                placeholder="e.g., Guitar Practice, Study Group, Yoga..."
                                value={customActivity.name}
                                onChange={(e) => setCustomActivity(prev => ({ ...prev, name: e.target.value }))}
                                className="mt-1"
                              />
                            </div>

                            {/* Description */}
                            <div>
                              <Label className="text-sm font-medium">Description (Optional)</Label>
                              <Input
                                placeholder="Brief description of this activity"
                                value={customActivity.description}
                                onChange={(e) => setCustomActivity(prev => ({ ...prev, description: e.target.value }))}
                                className="mt-1"
                              />
                            </div>

                            {/* Icon Selection */}
                            <div>
                              <Label className="text-sm font-medium">Choose Icon</Label>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {iconOptions.map(option => {
                                  const Icon = option.icon
                                  return (
                                    <button
                                      key={option.value}
                                      onClick={() => setCustomActivity(prev => ({ ...prev, icon: option.value }))}
                                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                                        customActivity.icon === option.value
                                          ? "bg-primary text-white"
                                          : "bg-muted hover:bg-muted/80"
                                      }`}
                                    >
                                      <Icon className="w-5 h-5" />
                                    </button>
                                  )
                                })}
                              </div>
                            </div>

                            {/* Time and Duration */}
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label className="text-sm font-medium">Time *</Label>
                                <Select 
                                  value={customActivity.time}
                                  onValueChange={(value) => setCustomActivity(prev => ({ ...prev, time: value }))}
                                >
                                  <SelectTrigger className="mt-1">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {timeSlots.map(time => (
                                      <SelectItem key={time} value={time}>{time}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label className="text-sm font-medium">Duration (hours)</Label>
                                <Select 
                                  value={customActivity.duration}
                                  onValueChange={(value) => setCustomActivity(prev => ({ ...prev, duration: value }))}
                                >
                                  <SelectTrigger className="mt-1">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {[1, 2, 3, 4].map(h => (
                                      <SelectItem key={h} value={h.toString()}>{h} hour{h > 1 ? "s" : ""}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            {/* Color Selection */}
                            <div>
                              <Label className="text-sm font-medium">Color</Label>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {colorOptions.map(color => (
                                  <button
                                    key={color.value}
                                    onClick={() => setCustomActivity(prev => ({ ...prev, color: color.value }))}
                                    className={`w-8 h-8 rounded-full ${color.bg} transition-all ${
                                      customActivity.color === color.value
                                        ? "ring-2 ring-offset-2 ring-primary"
                                        : ""
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>

                            {/* Days Selection */}
                            <div>
                              <Label className="text-sm font-medium">Days of the Week *</Label>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {days.map(day => (
                                  <Badge
                                    key={day}
                                    variant={customActivity.daysOfWeek.includes(day) ? "default" : "outline"}
                                    className="cursor-pointer px-3 py-1"
                                    onClick={() => toggleCustomActivityDay(day)}
                                  >
                                    {day}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            {/* Add Button */}
                            <div className="flex gap-2 pt-2">
                              <Button
                                variant="outline"
                                className="flex-1"
                                onClick={() => setShowCustomActivityForm(false)}
                              >
                                Cancel
                              </Button>
                              <Button
                                className="flex-1 bg-gradient-to-r from-primary to-accent"
                                onClick={addCustomActivity}
                                disabled={!customActivity.name || customActivity.daysOfWeek.length === 0}
                              >
                                <Plus className="w-4 h-4 mr-2" />
                                Add Activity
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Generate Button */}
                <div className="mt-6 pt-6 border-t">
                  <Button 
                    className="w-full h-12 bg-gradient-to-r from-primary to-accent text-white font-semibold"
                    onClick={generateSchedule}
                  >
                    <Wand2 className="w-5 h-5 mr-2" />
                    Generate My Timetable
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-2">
                    You can always modify your timetable later
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    )
  }

  // Main Timetable View
  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader 
        title="Class Timetable" 
        subtitle="Your weekly schedule"
      />

      <div className="flex-1 p-6 overflow-auto">
        {/* Action Buttons */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="px-3 py-1">
              <Calendar className="w-3 h-3 mr-1" />
              {schedule.filter(s => s.type === "course").length} Classes
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              <Sparkles className="w-3 h-3 mr-1" />
              {schedule.filter(s => s.type === "personal").length} Personal
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => {
              setHasSetup(false)
            }}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Regenerate
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button 
              size="sm"
              className="bg-gradient-to-r from-primary to-accent"
              onClick={() => setShowAddDialog(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Activity
            </Button>
          </div>
        </div>

        {/* Timetable Grid */}
        <Card className="border-0 shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="bg-gradient-to-r from-primary/10 to-accent/10">
                  <th className="p-4 text-left font-semibold text-sm w-20">Time</th>
                  {days.map(day => (
                    <th key={day} className="p-4 text-center font-semibold text-sm">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((time, timeIndex) => (
                  <tr key={time} className={timeIndex % 2 === 0 ? "bg-muted/30" : ""}>
                    <td className="p-2 text-sm font-medium text-muted-foreground border-r">
                      {time}
                    </td>
                    {days.map(day => {
                      const item = getScheduleForSlot(day, time)
                      if (item) {
                        const IconComponent = getIconComponent(item.icon)
                        return (
                          <td key={`${day}-${time}`} className="p-1">
                            <motion.div
                              initial={{ scale: 0.9, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className={`bg-gradient-to-br ${item.color} rounded-xl p-3 text-white cursor-pointer hover:shadow-lg transition-shadow h-full min-h-[80px]`}
                              onClick={() => {
                                setSelectedItem(item)
                                setShowDeleteDialog(true)
                              }}
                            >
                              <div className="flex items-start gap-2">
                                {item.type === "personal" ? (
                                  <IconComponent className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                ) : (
                                  <GraduationCap className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                )}
                                <div className="min-w-0">
                                  <p className="font-semibold text-sm truncate">{item.title}</p>
                                  <p className="text-xs text-white/80 truncate">{item.subtitle}</p>
                                  {item.location && (
                                    <div className="flex items-center gap-1 mt-1">
                                      <MapPin className="w-3 h-3" />
                                      <span className="text-xs truncate">{item.location}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          </td>
                        )
                      }
                      return (
                        <td 
                          key={`${day}-${time}`} 
                          className="p-1"
                        >
                          <div 
                            className="h-full min-h-[80px] rounded-xl border-2 border-dashed border-transparent hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer flex items-center justify-center"
                            onClick={() => {
                              setQuickAddSlot({ day, time })
                              setNewItem(prev => ({ ...prev, day, time }))
                              setShowAddDialog(true)
                            }}
                          >
                            <Plus className="w-4 h-4 text-muted-foreground/30" />
                          </div>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Legend */}
        <div className="flex items-center gap-6 mt-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4" />
            <span>Course/Class</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Personal Activity</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded border-2 border-dashed border-muted-foreground/30" />
            <span>Click to add</span>
          </div>
        </div>
      </div>

      {/* Add Activity Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Activity</DialogTitle>
            <DialogDescription>
              Add a custom activity to your timetable
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label>Activity Name *</Label>
              <Input
                placeholder="e.g., Study Group, Gym..."
                value={newItem.title}
                onChange={(e) => setNewItem(prev => ({ ...prev, title: e.target.value }))}
                className="mt-1"
              />
            </div>

            <div>
              <Label>Description</Label>
              <Input
                placeholder="Optional description"
                value={newItem.subtitle}
                onChange={(e) => setNewItem(prev => ({ ...prev, subtitle: e.target.value }))}
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Day *</Label>
                <Select 
                  value={newItem.day}
                  onValueChange={(value) => setNewItem(prev => ({ ...prev, day: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select day" />
                  </SelectTrigger>
                  <SelectContent>
                    {days.map(day => (
                      <SelectItem key={day} value={day}>{day}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Time *</Label>
                <Select 
                  value={newItem.time}
                  onValueChange={(value) => setNewItem(prev => ({ ...prev, time: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map(time => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Duration</Label>
                <Select 
                  value={newItem.duration}
                  onValueChange={(value) => setNewItem(prev => ({ ...prev, duration: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4].map(h => (
                      <SelectItem key={h} value={h.toString()}>{h} hour{h > 1 ? "s" : ""}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Location</Label>
                <Input
                  placeholder="Optional"
                  value={newItem.location}
                  onChange={(e) => setNewItem(prev => ({ ...prev, location: e.target.value }))}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label>Color</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {colorOptions.map(color => (
                  <button
                    key={color.value}
                    onClick={() => setNewItem(prev => ({ ...prev, color: color.value }))}
                    className={`w-8 h-8 rounded-full ${color.bg} transition-all ${
                      newItem.color === color.value
                        ? "ring-2 ring-offset-2 ring-primary"
                        : ""
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button 
              className="flex-1 bg-gradient-to-r from-primary to-accent"
              onClick={handleAddItem}
              disabled={!newItem.title || !newItem.day || !newItem.time}
            >
              Add Activity
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {selectedItem?.type === "course" ? "Course Details" : "Activity Details"}
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3">
                <div className={`p-4 rounded-xl bg-gradient-to-br ${selectedItem?.color} text-white`}>
                  <p className="font-bold text-lg">{selectedItem?.title}</p>
                  <p className="text-white/80">{selectedItem?.subtitle}</p>
                  {selectedItem?.location && (
                    <div className="flex items-center gap-1 mt-2">
                      <MapPin className="w-4 h-4" />
                      <span>{selectedItem.location}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="w-4 h-4" />
                    <span>{selectedItem?.time} ({selectedItem?.duration} hour{(selectedItem?.duration || 0) > 1 ? "s" : ""})</span>
                  </div>
                </div>
                {selectedItem?.type === "personal" && (
                  <p className="text-sm">Do you want to remove this activity from your timetable?</p>
                )}
                {selectedItem?.type === "course" && (
                  <p className="text-sm text-muted-foreground">This is an enrolled course and cannot be deleted from the timetable. Go to Courses to manage your enrollments.</p>
                )}
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Close</AlertDialogCancel>
            {selectedItem?.type === "personal" && (
              <AlertDialogAction
                onClick={handleDeleteItem}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Remove
              </AlertDialogAction>
            )}
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
