"use client"

import { motion } from "framer-motion"
import { 
  Users, 
  BookOpen, 
  UtensilsCrossed, 
  ShoppingBag,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const stats = [
  { 
    label: "Total Students", 
    value: "12,458", 
    change: "+12%", 
    trend: "up",
    icon: Users, 
    color: "from-blue-500 to-indigo-600" 
  },
  { 
    label: "Active Courses", 
    value: "156", 
    change: "+5%", 
    trend: "up",
    icon: BookOpen, 
    color: "from-emerald-500 to-teal-500" 
  },
  { 
    label: "Food Orders Today", 
    value: "847", 
    change: "+23%", 
    trend: "up",
    icon: UtensilsCrossed, 
    color: "from-orange-500 to-red-500" 
  },
  { 
    label: "Revenue (ETB)", 
    value: "258,420", 
    change: "+18%", 
    trend: "up",
    icon: DollarSign, 
    color: "from-primary to-accent" 
  },
]

const recentOrders = [
  { id: "ORD-001", customer: "Abebe Kebede", items: "Doro Wot, Macchiato", total: 185, status: "Delivered", time: "10 mins ago" },
  { id: "ORD-002", customer: "Sara Mengistu", items: "Tibs Special", total: 180, status: "Preparing", time: "15 mins ago" },
  { id: "ORD-003", customer: "Dawit Tadesse", items: "Pizza Margherita, Juice", total: 240, status: "On the way", time: "20 mins ago" },
  { id: "ORD-004", customer: "Meron Assefa", items: "Burger, Fries", total: 170, status: "Delivered", time: "25 mins ago" },
  { id: "ORD-005", customer: "Yonas Bekele", items: "Kitfo, Coffee", total: 235, status: "Preparing", time: "30 mins ago" },
]

const recentUsers = [
  { name: "Helen Girma", email: "helen@aau.edu.et", role: "Student", joined: "Today", status: "Active" },
  { name: "Biniam Solomon", email: "biniam@unity.edu.et", role: "Student", joined: "Today", status: "Active" },
  { name: "Kidist Tesfaye", email: "kidist@aastu.edu.et", role: "Student", joined: "Yesterday", status: "Active" },
  { name: "Abel Hailu", email: "abel@aau.edu.et", role: "Student", joined: "Yesterday", status: "Pending" },
]

const activityData = [
  { hour: "6AM", users: 120 },
  { hour: "9AM", users: 580 },
  { hour: "12PM", users: 890 },
  { hour: "3PM", users: 650 },
  { hour: "6PM", users: 420 },
  { hour: "9PM", users: 280 },
]

export default function AdminDashboard() {
  const maxUsers = Math.max(...activityData.map(d => d.users))

  return (
    <div className="flex flex-col min-h-screen">
      <AdminHeader 
        title="Admin Dashboard" 
        subtitle="Welcome back! Here's what's happening today."
      />

      <div className="flex-1 p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="relative overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-3xl font-bold mt-1">{stat.value}</p>
                      <div className={`flex items-center gap-1 mt-2 text-sm ${
                        stat.trend === "up" ? "text-emerald-500" : "text-red-500"
                      }`}>
                        {stat.trend === "up" ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4" />
                        )}
                        <span>{stat.change} from last week</span>
                      </div>
                    </div>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Activity Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Platform Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-end justify-between gap-2">
                  {activityData.map((data, index) => (
                    <div key={data.hour} className="flex-1 flex flex-col items-center gap-2">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(data.users / maxUsers) * 100}%` }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="w-full bg-gradient-to-t from-primary to-accent rounded-t-lg min-h-[20px]"
                      />
                      <span className="text-xs text-muted-foreground">{data.hour}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center gap-4 mt-4 text-sm text-muted-foreground">
                  <span>Peak: 890 users at 12PM</span>
                  <span>Avg: 490 users/hour</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Users */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  New Users
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentUsers.map((user, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground text-sm">
                        {user.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{user.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    </div>
                    <Badge variant={user.status === "Active" ? "default" : "secondary"} className="text-xs">
                      {user.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                Recent Food Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell className="max-w-[200px] truncate">{order.items}</TableCell>
                      <TableCell>{order.total} ETB</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            order.status === "Delivered" ? "default" :
                            order.status === "On the way" ? "secondary" : "outline"
                          }
                          className={
                            order.status === "Delivered" ? "bg-emerald-500" :
                            order.status === "On the way" ? "bg-blue-500 text-white" : ""
                          }
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{order.time}</TableCell>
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
