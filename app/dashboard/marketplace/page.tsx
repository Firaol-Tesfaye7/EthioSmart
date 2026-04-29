"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Store, 
  Search, 
  Star, 
  MapPin, 
  Clock,
  Code,
  Pencil,
  BookOpen,
  Camera,
  Music,
  Laptop,
  MessageSquare,
  Plus,
  Filter,
  Briefcase
} from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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

const categories = [
  { value: "all", label: "All Services", icon: Store },
  { value: "coding", label: "Coding & Tech", icon: Code },
  { value: "tutoring", label: "Tutoring", icon: BookOpen },
  { value: "design", label: "Design", icon: Pencil },
  { value: "photography", label: "Photography", icon: Camera },
  { value: "music", label: "Music", icon: Music },
]

const services = [
  {
    id: "1",
    title: "Web Development",
    description: "Build responsive websites and web applications using React, Next.js, and modern technologies",
    provider: "Dawit Tadesse",
    initials: "DT",
    university: "AAU",
    category: "coding",
    price: "500-2000",
    rating: 4.9,
    reviews: 24,
    completedJobs: 45,
    responseTime: "< 1 hour",
    skills: ["React", "Next.js", "Node.js", "TypeScript"],
  },
  {
    id: "2",
    title: "Math Tutoring",
    description: "Expert tutoring in Calculus, Linear Algebra, and Statistics for university students",
    provider: "Sara Mengistu",
    initials: "SM",
    university: "ASTU",
    category: "tutoring",
    price: "100-300",
    rating: 4.8,
    reviews: 52,
    completedJobs: 120,
    responseTime: "< 2 hours",
    skills: ["Calculus", "Statistics", "Linear Algebra"],
  },
  {
    id: "3",
    title: "Logo & Brand Design",
    description: "Create stunning logos and brand identities for your startup or project",
    provider: "Abel Hailu",
    initials: "AH",
    university: "Unity",
    category: "design",
    price: "800-3000",
    rating: 4.7,
    reviews: 18,
    completedJobs: 32,
    responseTime: "< 3 hours",
    skills: ["Illustrator", "Photoshop", "Figma", "Branding"],
  },
  {
    id: "4",
    title: "Mobile App Development",
    description: "Build cross-platform mobile apps with React Native and Flutter",
    provider: "Yonas Bekele",
    initials: "YB",
    university: "AAU",
    category: "coding",
    price: "1500-5000",
    rating: 4.9,
    reviews: 15,
    completedJobs: 22,
    responseTime: "< 2 hours",
    skills: ["React Native", "Flutter", "Firebase"],
  },
  {
    id: "5",
    title: "Physics Tutoring",
    description: "Clear explanations of physics concepts from mechanics to quantum physics",
    provider: "Meron Assefa",
    initials: "MA",
    university: "HU",
    category: "tutoring",
    price: "150-400",
    rating: 4.6,
    reviews: 38,
    completedJobs: 85,
    responseTime: "< 1 hour",
    skills: ["Mechanics", "Thermodynamics", "Electromagnetism"],
  },
  {
    id: "6",
    title: "Event Photography",
    description: "Professional photography for events, portraits, and product shoots",
    provider: "Helen Girma",
    initials: "HG",
    university: "AAU",
    category: "photography",
    price: "1000-4000",
    rating: 4.8,
    reviews: 29,
    completedJobs: 48,
    responseTime: "< 4 hours",
    skills: ["Portrait", "Event", "Product", "Editing"],
  },
  {
    id: "7",
    title: "UI/UX Design",
    description: "Design beautiful and user-friendly interfaces for web and mobile apps",
    provider: "Kidist Tesfaye",
    initials: "KT",
    university: "AASTU",
    category: "design",
    price: "600-2500",
    rating: 4.7,
    reviews: 21,
    completedJobs: 35,
    responseTime: "< 2 hours",
    skills: ["Figma", "UI Design", "UX Research", "Prototyping"],
  },
  {
    id: "8",
    title: "Music Production",
    description: "Create beats, mix tracks, and produce professional-quality music",
    provider: "Biniam Solomon",
    initials: "BS",
    university: "Unity",
    category: "music",
    price: "500-2000",
    rating: 4.5,
    reviews: 12,
    completedJobs: 18,
    responseTime: "< 6 hours",
    skills: ["FL Studio", "Mixing", "Mastering", "Beat Making"],
  },
]

const jobs = [
  {
    id: "1",
    title: "Need a Website for My Startup",
    description: "Looking for a developer to build a landing page and dashboard for an e-commerce project",
    budget: "2000-3000 ETB",
    postedBy: "Tech Startup",
    postedTime: "2 hours ago",
    category: "coding",
    applications: 5,
  },
  {
    id: "2",
    title: "Chemistry Tutor Needed",
    description: "Need help with Organic Chemistry for upcoming exams. 2-3 sessions per week.",
    budget: "200 ETB/hour",
    postedBy: "Medical Student",
    postedTime: "5 hours ago",
    category: "tutoring",
    applications: 8,
  },
  {
    id: "3",
    title: "Logo Design for Club",
    description: "Looking for a designer to create a modern logo for our university coding club",
    budget: "800-1200 ETB",
    postedBy: "CS Department",
    postedTime: "1 day ago",
    category: "design",
    applications: 12,
  },
  {
    id: "4",
    title: "Graduation Photo Session",
    description: "Need a photographer for graduation photos for a group of 10 students",
    budget: "1500-2000 ETB",
    postedBy: "Class of 2024",
    postedTime: "2 days ago",
    category: "photography",
    applications: 7,
  },
]

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("services")

  const filteredServices = services.filter((service) => {
    const matchesCategory = selectedCategory === "all" || service.category === selectedCategory
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const filteredJobs = jobs.filter((job) => {
    const matchesCategory = selectedCategory === "all" || job.category === selectedCategory
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader 
        title="Student Marketplace" 
        subtitle="Find services or post your skills"
      />

      <div className="flex-1 p-6 space-y-6">
        {/* Search and Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search services or providers..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-primary to-accent">
                  <Plus className="w-4 h-4 mr-2" />
                  Post Service
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Post Your Service</DialogTitle>
                  <DialogDescription>
                    Share your skills and start earning
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Service Title</Label>
                    <Input id="title" placeholder="e.g., Web Development" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="Describe your service..." />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.slice(1).map((cat) => (
                            <SelectItem key={cat.value} value={cat.value}>
                              {cat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">Price Range (ETB)</Label>
                      <Input id="price" placeholder="e.g., 500-1000" />
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-primary to-accent">
                    Post Service
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="services" className="gap-2">
              <Store className="w-4 h-4" />
              Services ({filteredServices.length})
            </TabsTrigger>
            <TabsTrigger value="jobs" className="gap-2">
              <Briefcase className="w-4 h-4" />
              Job Listings ({filteredJobs.length})
            </TabsTrigger>
          </TabsList>

          {/* Services Tab */}
          <TabsContent value="services" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4 mb-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground">
                            {service.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground truncate">{service.title}</h3>
                          <p className="text-sm text-muted-foreground">{service.provider}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              {service.university}
                            </Badge>
                            <div className="flex items-center text-sm">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400 mr-1" />
                              {service.rating} ({service.reviews})
                            </div>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {service.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {service.skills.slice(0, 3).map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {service.skills.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{service.skills.length - 3}
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {service.responseTime}
                        </div>
                        <div>{service.completedJobs} jobs done</div>
                      </div>

                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-primary">{service.price} ETB</p>
                        <Button size="sm" className="bg-gradient-to-r from-primary to-accent">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Contact
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {filteredServices.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Store className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">No services found</p>
                <p className="text-sm">Try a different search or category</p>
              </div>
            )}
          </TabsContent>

          {/* Jobs Tab */}
          <TabsContent value="jobs" className="mt-6">
            <div className="space-y-4">
              {filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg">{job.title}</h3>
                            <Badge>{job.category}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {job.description}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <span className="font-medium text-primary">{job.budget}</span>
                            <span>Posted by {job.postedBy}</span>
                            <span>{job.postedTime}</span>
                            <span>{job.applications} applications</span>
                          </div>
                        </div>
                        <Button className="bg-gradient-to-r from-primary to-accent whitespace-nowrap">
                          Apply Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Briefcase className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">No jobs found</p>
                <p className="text-sm">Try a different search or category</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
