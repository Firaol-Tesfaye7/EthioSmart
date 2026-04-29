"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Package, 
  UtensilsCrossed, 
  Store, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Search,
  Filter,
  ChevronRight,
  Phone,
  MapPin,
  Calendar,
  RefreshCw,
  Eye
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
} from "@/components/ui/dialog"

// Mock food orders
const foodOrders = [
  { 
    id: "FO-001", 
    restaurant: "Addis Kitchen", 
    items: [
      { name: "Doro Wot", quantity: 1, price: 120 },
      { name: "Injera (3 pcs)", quantity: 1, price: 45 },
      { name: "Ayib", quantity: 1, price: 20 }
    ], 
    total: 185, 
    status: "delivered", 
    date: "2024-01-15",
    time: "12:30 PM",
    deliveryAddress: "Building A, Room 205",
    phone: "+251 912 345 678",
    transactionNumber: "TXN123456789",
    deliveryFee: 15
  },
  { 
    id: "FO-002", 
    restaurant: "Campus Cafe", 
    items: [
      { name: "Macchiato", quantity: 2, price: 50 },
      { name: "Club Sandwich", quantity: 1, price: 65 }
    ], 
    total: 115, 
    status: "delivered", 
    date: "2024-01-14",
    time: "9:15 AM",
    deliveryAddress: "Library Entrance",
    phone: "+251 912 345 678",
    transactionNumber: "TXN123456790",
    deliveryFee: 10
  },
  { 
    id: "FO-003", 
    restaurant: "Habesha Bites", 
    items: [
      { name: "Special Tibs", quantity: 1, price: 180 },
      { name: "Shiro", quantity: 1, price: 80 },
      { name: "Sprite", quantity: 2, price: 60 }
    ], 
    total: 320, 
    status: "pending", 
    date: "2024-01-16",
    time: "1:00 PM",
    deliveryAddress: "Dorm Block C, Room 112",
    phone: "+251 912 345 678",
    transactionNumber: "TXN123456791",
    deliveryFee: 20
  },
  { 
    id: "FO-004", 
    restaurant: "Quick Bites", 
    items: [
      { name: "Burger Combo", quantity: 1, price: 150 }
    ], 
    total: 165, 
    status: "preparing", 
    date: "2024-01-16",
    time: "6:30 PM",
    deliveryAddress: "Main Gate",
    phone: "+251 912 345 678",
    transactionNumber: "TXN123456792",
    deliveryFee: 15
  },
  { 
    id: "FO-005", 
    restaurant: "Juice Corner", 
    items: [
      { name: "Avocado Juice", quantity: 2, price: 80 },
      { name: "Mango Smoothie", quantity: 1, price: 60 }
    ], 
    total: 140, 
    status: "cancelled", 
    date: "2024-01-13",
    time: "3:45 PM",
    deliveryAddress: "Engineering Building",
    phone: "+251 912 345 678",
    transactionNumber: "TXN123456793",
    deliveryFee: 10
  },
]

// Mock marketplace orders
const marketplaceOrders = [
  { 
    id: "MP-001", 
    item: "Introduction to Algorithms Textbook",
    description: "3rd Edition, Good condition with some highlights",
    seller: "Dawit Mulugeta",
    sellerPhone: "+251 911 222 333",
    price: 450, 
    status: "approved", 
    date: "2024-01-12",
    meetupLocation: "Main Library, 2nd Floor",
    transactionNumber: "TXN987654321",
    category: "Textbooks"
  },
  { 
    id: "MP-002", 
    item: "Scientific Calculator (Casio fx-991ES)",
    description: "Like new, barely used, with original box",
    seller: "Sara Tesfaye",
    sellerPhone: "+251 922 333 444",
    price: 800, 
    status: "pending", 
    date: "2024-01-16",
    meetupLocation: "Engineering Building Lobby",
    transactionNumber: "TXN987654322",
    category: "Electronics"
  },
  { 
    id: "MP-003", 
    item: "Desk Lamp (LED)",
    description: "Adjustable brightness, USB charging port",
    seller: "Yonas Bekele",
    sellerPhone: "+251 933 444 555",
    price: 350, 
    status: "approved", 
    date: "2024-01-10",
    meetupLocation: "Student Center",
    transactionNumber: "TXN987654323",
    category: "Dorm Supplies"
  },
  { 
    id: "MP-004", 
    item: "Programming Tutoring (5 sessions)",
    description: "Python & Data Structures, 1 hour each",
    seller: "Meron Alemu",
    sellerPhone: "+251 944 555 666",
    price: 500, 
    status: "completed", 
    date: "2024-01-08",
    meetupLocation: "Online / Zoom",
    transactionNumber: "TXN987654324",
    category: "Services"
  },
  { 
    id: "MP-005", 
    item: "Winter Jacket (Size M)",
    description: "Navy blue, waterproof, excellent condition",
    seller: "Hana Girma",
    sellerPhone: "+251 955 666 777",
    price: 1200, 
    status: "rejected", 
    date: "2024-01-14",
    meetupLocation: "Cafeteria",
    transactionNumber: "TXN987654325",
    category: "Clothing"
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "delivered":
    case "approved":
    case "completed":
      return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
    case "pending":
      return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
    case "preparing":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
    case "cancelled":
    case "rejected":
      return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
    default:
      return "bg-gray-100 text-gray-700"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "delivered":
    case "approved":
    case "completed":
      return CheckCircle2
    case "pending":
      return Clock
    case "preparing":
      return RefreshCw
    case "cancelled":
    case "rejected":
      return XCircle
    default:
      return AlertCircle
  }
}

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<any>(null)
  const [orderType, setOrderType] = useState<"food" | "marketplace" | null>(null)

  const filteredFoodOrders = foodOrders.filter(order => {
    const matchesSearch = order.restaurant.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const filteredMarketplaceOrders = marketplaceOrders.filter(order => {
    const matchesSearch = order.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.seller.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Orders</h1>
        <p className="text-muted-foreground">Track your food deliveries and marketplace purchases</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
              <UtensilsCrossed className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{foodOrders.length}</p>
              <p className="text-xs text-muted-foreground">Food Orders</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Store className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{marketplaceOrders.length}</p>
              <p className="text-xs text-muted-foreground">Marketplace</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {foodOrders.filter(o => o.status === "pending" || o.status === "preparing").length + 
                 marketplaceOrders.filter(o => o.status === "pending").length}
              </p>
              <p className="text-xs text-muted-foreground">Pending</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {foodOrders.filter(o => o.status === "delivered").length + 
                 marketplaceOrders.filter(o => o.status === "approved" || o.status === "completed").length}
              </p>
              <p className="text-xs text-muted-foreground">Completed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-lg mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-xl"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[180px] rounded-xl">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="preparing">Preparing</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-muted/50 p-1 rounded-xl mb-6">
          <TabsTrigger value="all" className="rounded-lg">All Orders</TabsTrigger>
          <TabsTrigger value="food" className="rounded-lg">Food Orders</TabsTrigger>
          <TabsTrigger value="marketplace" className="rounded-lg">Marketplace</TabsTrigger>
        </TabsList>

        {/* All Orders */}
        <TabsContent value="all" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Food Orders Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <UtensilsCrossed className="w-5 h-5 text-orange-500" />
                Food Orders
              </h3>
              <div className="space-y-3">
                {filteredFoodOrders.slice(0, 3).map((order, index) => {
                  const StatusIcon = getStatusIcon(order.status)
                  return (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card 
                        className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                        onClick={() => { setSelectedOrder(order); setOrderType("food") }}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-semibold">{order.restaurant}</p>
                              <p className="text-xs text-muted-foreground">{order.date} at {order.time}</p>
                            </div>
                            <Badge className={getStatusColor(order.status)}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                            {order.items.map(i => i.name).join(", ")}
                          </p>
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-muted-foreground">#{order.id}</span>
                            <span className="font-bold text-primary">{order.total} ETB</span>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Marketplace Orders Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Store className="w-5 h-5 text-primary" />
                Marketplace Purchases
              </h3>
              <div className="space-y-3">
                {filteredMarketplaceOrders.slice(0, 3).map((order, index) => {
                  const StatusIcon = getStatusIcon(order.status)
                  return (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card 
                        className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                        onClick={() => { setSelectedOrder(order); setOrderType("marketplace") }}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-semibold line-clamp-1">{order.item}</p>
                              <p className="text-xs text-muted-foreground">{order.date}</p>
                            </div>
                            <Badge className={getStatusColor(order.status)}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">From: {order.seller}</p>
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-muted-foreground">#{order.id}</span>
                            <span className="font-bold text-primary">{order.price} ETB</span>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Food Orders Tab */}
        <TabsContent value="food" className="space-y-4">
          {filteredFoodOrders.map((order, index) => {
            const StatusIcon = getStatusIcon(order.status)
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card 
                  className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => { setSelectedOrder(order); setOrderType("food") }}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                          <UtensilsCrossed className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">{order.restaurant}</p>
                          <p className="text-sm text-muted-foreground">{order.date} at {order.time}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(order.status)}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                    </div>
                    <div className="pl-15 space-y-1 mb-3">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{item.quantity}x {item.name}</span>
                          <span>{item.price} ETB</span>
                        </div>
                      ))}
                      <div className="flex justify-between text-sm text-muted-foreground pt-1 border-t">
                        <span>Delivery Fee</span>
                        <span>{order.deliveryFee} ETB</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {order.deliveryAddress}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-bold text-primary">{order.total} ETB</span>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </TabsContent>

        {/* Marketplace Tab */}
        <TabsContent value="marketplace" className="space-y-4">
          {filteredMarketplaceOrders.map((order, index) => {
            const StatusIcon = getStatusIcon(order.status)
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card 
                  className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => { setSelectedOrder(order); setOrderType("marketplace") }}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                          <Package className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">{order.item}</p>
                          <Badge variant="outline" className="text-xs mt-1">{order.category}</Badge>
                        </div>
                      </div>
                      <Badge className={getStatusColor(order.status)}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{order.description}</p>
                    <div className="flex justify-between items-center pt-3 border-t">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Seller: {order.seller}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {order.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-bold text-primary">{order.price} ETB</span>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </TabsContent>
      </Tabs>

      {/* Order Details Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && orderType === "food" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                  <UtensilsCrossed className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedOrder.restaurant}</h3>
                  <p className="text-sm text-muted-foreground">Order #{selectedOrder.id}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/50 space-y-2">
                <h4 className="font-medium mb-2">Order Items</h4>
                {selectedOrder.items.map((item: any, i: number) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span>{item.quantity}x {item.name}</span>
                    <span className="font-medium">{item.price} ETB</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm pt-2 border-t">
                  <span>Delivery Fee</span>
                  <span>{selectedOrder.deliveryFee} ETB</span>
                </div>
                <div className="flex justify-between font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="text-primary">{selectedOrder.total} ETB</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{selectedOrder.deliveryAddress}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{selectedOrder.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>{selectedOrder.date} at {selectedOrder.time}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-muted/50">
                <p className="text-xs text-muted-foreground">Transaction Number</p>
                <p className="font-mono text-sm">{selectedOrder.transactionNumber}</p>
              </div>

              <Badge className={`w-full justify-center py-2 ${getStatusColor(selectedOrder.status)}`}>
                {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
              </Badge>
            </div>
          )}

          {selectedOrder && orderType === "marketplace" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Package className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedOrder.item}</h3>
                  <Badge variant="outline">{selectedOrder.category}</Badge>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">{selectedOrder.description}</p>

              <div className="p-4 rounded-xl bg-muted/50">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Price</span>
                  <span className="text-xl font-bold text-primary">{selectedOrder.price} ETB</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border space-y-3">
                <h4 className="font-medium">Seller Information</h4>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium">{selectedOrder.seller}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{selectedOrder.sellerPhone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{selectedOrder.meetupLocation}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-muted/50">
                <p className="text-xs text-muted-foreground">Transaction Number</p>
                <p className="font-mono text-sm">{selectedOrder.transactionNumber}</p>
              </div>

              <Badge className={`w-full justify-center py-2 ${getStatusColor(selectedOrder.status)}`}>
                {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
              </Badge>

              {selectedOrder.status === "approved" && (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
                  <p className="text-sm text-emerald-700 dark:text-emerald-400">
                    Your order has been approved. Please contact the seller to arrange meetup.
                  </p>
                </div>
              )}

              {selectedOrder.status === "pending" && (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20">
                  <p className="text-sm text-amber-700 dark:text-amber-400">
                    Waiting for admin approval. You will be notified once approved.
                  </p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
