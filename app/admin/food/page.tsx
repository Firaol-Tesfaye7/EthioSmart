"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  UtensilsCrossed, 
  Search, 
  Plus,
  MoreVertical,
  Store,
  DollarSign,
  Edit,
  Trash2,
  Eye,
  Star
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

const foodItems = [
  { id: 1, name: "Doro Wot", restaurant: "Yod Abyssinia", category: "Ethiopian", price: 150, rating: 4.8, orders: 856, status: "Available" },
  { id: 2, name: "Tibs Special", restaurant: "Kategna Restaurant", category: "Ethiopian", price: 180, rating: 4.6, orders: 723, status: "Available" },
  { id: 3, name: "Kitfo", restaurant: "Yod Abyssinia", category: "Ethiopian", price: 200, rating: 4.9, orders: 612, status: "Available" },
  { id: 4, name: "Shiro", restaurant: "Campus Cafe", category: "Ethiopian", price: 80, rating: 4.5, orders: 1245, status: "Available" },
  { id: 5, name: "Beef Burger", restaurant: "Burger House", category: "Fast Food", price: 120, rating: 4.4, orders: 534, status: "Available" },
  { id: 6, name: "Pizza Margherita", restaurant: "Pizza Palace", category: "Fast Food", price: 180, rating: 4.5, orders: 678, status: "Available" },
  { id: 7, name: "Chicken Shawarma", restaurant: "Shawarma King", category: "Fast Food", price: 100, rating: 4.3, orders: 892, status: "Available" },
  { id: 8, name: "Macchiato", restaurant: "Tomoca Coffee", category: "Coffee & Drinks", price: 35, rating: 4.9, orders: 2156, status: "Available" },
  { id: 9, name: "Fresh Juice Mix", restaurant: "Juice Bar", category: "Coffee & Drinks", price: 60, rating: 4.7, orders: 987, status: "Out of Stock" },
  { id: 10, name: "Chocolate Cake", restaurant: "Sweet Treats", category: "Desserts", price: 90, rating: 4.6, orders: 445, status: "Available" },
]

const stats = [
  { label: "Total Items", value: "548", icon: UtensilsCrossed, color: "from-orange-500 to-red-500" },
  { label: "Restaurants", value: "52", icon: Store, color: "from-blue-500 to-indigo-600" },
  { label: "Today's Revenue", value: "45,820 ETB", icon: DollarSign, color: "from-emerald-500 to-teal-500" },
  { label: "Avg. Rating", value: "4.6", icon: Star, color: "from-amber-500 to-orange-500" },
]

const categories = ["Ethiopian", "Fast Food", "Coffee & Drinks", "Snacks", "Desserts"]
const restaurants = ["Yod Abyssinia", "Kategna Restaurant", "Campus Cafe", "Burger House", "Pizza Palace", "Shawarma King", "Tomoca Coffee", "Juice Bar", "Sweet Treats"]

export default function ManageFoodPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")

  const filteredItems = foodItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.restaurant.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  return (
    <div className="flex flex-col min-h-screen">
      <AdminHeader 
        title="Manage Food Items" 
        subtitle="View and manage all food listings"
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

        {/* Food Items Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle className="flex items-center gap-2">
                  <UtensilsCrossed className="w-5 h-5 text-primary" />
                  All Food Items ({filteredItems.length})
                </CardTitle>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search food items..."
                      className="pl-9"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-primary to-accent">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Item
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Add New Food Item</DialogTitle>
                        <DialogDescription>
                          Add a new food item to the platform
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Item Name</Label>
                          <Input id="name" placeholder="e.g., Doro Wot" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="price">Price (ETB)</Label>
                            <Input id="price" type="number" placeholder="150" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent>
                                {categories.map((cat) => (
                                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="restaurant">Restaurant</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select restaurant" />
                            </SelectTrigger>
                            <SelectContent>
                              {restaurants.map((rest) => (
                                <SelectItem key={rest} value={rest}>{rest}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea id="description" placeholder="Item description..." />
                        </div>
                        <Button className="w-full bg-gradient-to-r from-primary to-accent">
                          Add Food Item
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
                    <TableHead>Item Name</TableHead>
                    <TableHead>Restaurant</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Orders</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.restaurant}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{item.category}</Badge>
                      </TableCell>
                      <TableCell>{item.price} ETB</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          {item.rating}
                        </div>
                      </TableCell>
                      <TableCell>{item.orders.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            item.status === "Available" 
                              ? "border-emerald-500 text-emerald-500" 
                              : "border-red-500 text-red-500"
                          }
                        >
                          {item.status}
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
                              Edit Item
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete Item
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
