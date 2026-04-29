"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  BookOpen, 
  Calendar,
  Clock,
  ShoppingBag,
  UtensilsCrossed,
  Heart,
  Star,
  Edit2,
  Camera,
  CheckCircle2,
  TrendingUp,
  Award,
  Target
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

// Mock user data
const userData = {
  name: "Abebe Kebede",
  email: "abebe.kebede@aau.edu.et",
  phone: "+251 912 345 678",
  location: "Addis Ababa, Ethiopia",
  university: "Addis Ababa University",
  department: "Computer Science",
  year: "3rd Year",
  studentId: "AAU/2021/CS/1234",
  gpa: 3.65,
  joinedDate: "September 2021",
  avatar: null
}

// Mock enrolled courses
const enrolledCourses = [
  { id: 1, code: "CS301", name: "Data Structures & Algorithms", progress: 75, instructor: "Dr. Tesfaye", credits: 4 },
  { id: 2, code: "CS302", name: "Database Systems", progress: 60, instructor: "Prof. Mekdes", credits: 3 },
  { id: 3, code: "CS303", name: "Software Engineering", progress: 45, instructor: "Dr. Alemayehu", credits: 4 },
  { id: 4, code: "CS304", name: "Computer Networks", progress: 80, instructor: "Prof. Sara", credits: 3 },
  { id: 5, code: "MATH301", name: "Discrete Mathematics", progress: 90, instructor: "Dr. Haile", credits: 3 },
  { id: 6, code: "CS305", name: "Operating Systems", progress: 35, instructor: "Dr. Yonas", credits: 4 },
]

// Mock food orders
const recentFoodOrders = [
  { id: "FO-001", restaurant: "Addis Kitchen", items: ["Doro Wot", "Injera"], total: 185, status: "Delivered", date: "Today" },
  { id: "FO-002", restaurant: "Campus Cafe", items: ["Coffee", "Sandwich"], total: 75, status: "Delivered", date: "Yesterday" },
  { id: "FO-003", restaurant: "Habesha Bites", items: ["Tibs", "Shiro"], total: 220, status: "Pending", date: "2 days ago" },
]

// Mock marketplace orders
const marketplaceOrders = [
  { id: "MP-001", item: "Introduction to Algorithms Textbook", seller: "Dawit M.", price: 450, status: "Approved", date: "3 days ago" },
  { id: "MP-002", item: "Scientific Calculator", seller: "Sara T.", price: 800, status: "Pending Approval", date: "Today" },
]

// Mock wishlist
const wishlistItems = [
  { id: 1, title: "MacBook Pro 2020", price: 45000, seller: "Tech Store" },
  { id: 2, title: "Database Systems Book", price: 350, seller: "Yonas B." },
  { id: 3, title: "Wireless Mouse", price: 650, seller: "Electronics Hub" },
  { id: 4, title: "Programming Hoodie", price: 800, seller: "Campus Fashion" },
]

// Stats
const stats = [
  { label: "Courses Enrolled", value: "6", icon: BookOpen, color: "from-blue-500 to-indigo-600" },
  { label: "Current GPA", value: "3.65", icon: TrendingUp, color: "from-emerald-500 to-green-600" },
  { label: "Orders Placed", value: "12", icon: ShoppingBag, color: "from-orange-500 to-red-600" },
  { label: "Wishlist Items", value: "4", icon: Heart, color: "from-pink-500 to-rose-600" },
]

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      {/* Header */}
      <div className="relative overflow-hidden border-b bg-gradient-to-r from-primary/10 via-accent/10 to-primary/5">
        <div className="absolute inset-0 bg-grid-white/5" />
        <div className="relative px-8 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="relative group">
              <Avatar className="w-28 h-28 border-4 border-background shadow-xl">
                <AvatarImage src={userData.avatar || undefined} />
                <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-3xl text-white font-bold">
                  {userData.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-4 h-4" />
              </button>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-3xl font-bold">{userData.name}</h1>
                <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Verified Student
                </Badge>
              </div>
              <p className="text-muted-foreground mb-3">{userData.studentId}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4" />
                  {userData.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4" />
                  {userData.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {userData.location}
                </span>
              </div>
            </div>

            {/* Edit Profile */}
            <Link href="/dashboard/settings">
              <Button variant="outline" className="rounded-xl gap-2">
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-lg overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-muted/50 p-1 rounded-xl">
            <TabsTrigger value="overview" className="rounded-lg">Overview</TabsTrigger>
            <TabsTrigger value="courses" className="rounded-lg">My Courses</TabsTrigger>
            <TabsTrigger value="orders" className="rounded-lg">Orders</TabsTrigger>
            <TabsTrigger value="wishlist" className="rounded-lg">Wishlist</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Academic Info */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    Academic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-muted-foreground">University</span>
                    <span className="font-medium">{userData.university}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-muted-foreground">Department</span>
                    <span className="font-medium">{userData.department}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-muted-foreground">Year</span>
                    <span className="font-medium">{userData.year}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-muted-foreground">Current GPA</span>
                    <span className="font-bold text-primary text-lg">{userData.gpa}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground">Joined</span>
                    <span className="font-medium">{userData.joinedDate}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Current Semester Progress */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Semester Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {enrolledCourses.slice(0, 4).map((course) => (
                    <div key={course.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{course.code}</span>
                        <span className="text-muted-foreground">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                  ))}
                  <Link href="/dashboard/courses">
                    <Button variant="outline" className="w-full rounded-xl mt-2">
                      View All Courses
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Recent Food Orders */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <UtensilsCrossed className="w-5 h-5 text-primary" />
                    Recent Food Orders
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentFoodOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                      <div>
                        <p className="font-medium text-sm">{order.restaurant}</p>
                        <p className="text-xs text-muted-foreground">{order.items.join(", ")}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">{order.total} ETB</p>
                        <Badge variant={order.status === "Delivered" ? "default" : "secondary"} className="text-[10px]">
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                  <Link href="/dashboard/orders">
                    <Button variant="outline" className="w-full rounded-xl mt-2">
                      View All Orders
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Marketplace Activity */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-primary" />
                    Marketplace Purchases
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {marketplaceOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                      <div>
                        <p className="font-medium text-sm">{order.item}</p>
                        <p className="text-xs text-muted-foreground">From {order.seller}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">{order.price} ETB</p>
                        <Badge 
                          variant={order.status === "Approved" ? "default" : "secondary"} 
                          className={`text-[10px] ${order.status === "Pending Approval" ? "bg-amber-100 text-amber-700" : ""}`}
                        >
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                  <Link href="/dashboard/orders">
                    <Button variant="outline" className="w-full rounded-xl mt-2">
                      View All Purchases
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {enrolledCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <Badge variant="outline" className="font-mono">{course.code}</Badge>
                        <span className="text-xs text-muted-foreground">{course.credits} Credits</span>
                      </div>
                      <h3 className="font-semibold mb-1">{course.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{course.instructor}</p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span className="font-medium">{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                      <Link href="/dashboard/courses">
                        <Button variant="ghost" className="w-full mt-4 rounded-xl">
                          Continue Learning
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Food Orders */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UtensilsCrossed className="w-5 h-5 text-orange-500" />
                    Food Orders
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentFoodOrders.map((order) => (
                    <div key={order.id} className="p-4 rounded-xl border bg-card">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-semibold">{order.restaurant}</p>
                          <p className="text-sm text-muted-foreground">{order.date}</p>
                        </div>
                        <Badge variant={order.status === "Delivered" ? "default" : "secondary"}>
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{order.items.join(", ")}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">Order #{order.id}</span>
                        <span className="font-bold text-primary">{order.total} ETB</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Marketplace Purchases */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-primary" />
                    Marketplace Purchases
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {marketplaceOrders.map((order) => (
                    <div key={order.id} className="p-4 rounded-xl border bg-card">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-semibold">{order.item}</p>
                          <p className="text-sm text-muted-foreground">{order.date}</p>
                        </div>
                        <Badge 
                          className={order.status === "Pending Approval" ? "bg-amber-100 text-amber-700" : ""}
                        >
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">Seller: {order.seller}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">Order #{order.id}</span>
                        <span className="font-bold text-primary">{order.price} ETB</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Wishlist Tab */}
          <TabsContent value="wishlist" className="space-y-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {wishlistItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                    <CardContent className="p-4">
                      <div className="w-full h-32 rounded-xl bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center mb-3">
                        <Heart className="w-8 h-8 text-muted-foreground/50" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1 line-clamp-2">{item.title}</h3>
                      <p className="text-xs text-muted-foreground mb-2">{item.seller}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary">{item.price} ETB</span>
                        <Button size="sm" className="rounded-xl h-8">
                          Buy Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
