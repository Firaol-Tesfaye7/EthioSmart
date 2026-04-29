"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Heart, 
  Trash2, 
  ShoppingCart, 
  Search,
  Filter,
  Star,
  MapPin,
  BookOpen,
  Laptop,
  Shirt,
  Sofa,
  Wrench,
  X,
  Phone,
  MessageCircle
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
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
import Link from "next/link"

// Mock wishlist items
const initialWishlistItems = [
  { 
    id: 1, 
    title: "MacBook Pro 2020 (13-inch)", 
    description: "Intel Core i5, 8GB RAM, 256GB SSD. Great condition with minor scratches on bottom.",
    price: 45000, 
    originalPrice: 55000,
    seller: "Tech Store Ethiopia",
    sellerPhone: "+251 911 123 456",
    location: "Bole, Addis Ababa",
    rating: 4.8,
    category: "electronics",
    condition: "Good",
    addedDate: "2024-01-10"
  },
  { 
    id: 2, 
    title: "Database Systems Textbook (7th Edition)", 
    description: "By Ramez Elmasri & Shamkant Navathe. Minimal highlighting, no torn pages.",
    price: 350, 
    originalPrice: 600,
    seller: "Yonas Bekele",
    sellerPhone: "+251 922 234 567",
    location: "AAU Main Campus",
    rating: 4.5,
    category: "textbooks",
    condition: "Very Good",
    addedDate: "2024-01-12"
  },
  { 
    id: 3, 
    title: "Logitech Wireless Mouse MX Master 3", 
    description: "Barely used, with original box and USB receiver. Perfect for productivity.",
    price: 2500, 
    originalPrice: 3500,
    seller: "Electronics Hub",
    sellerPhone: "+251 933 345 678",
    location: "Piassa, Addis Ababa",
    rating: 4.9,
    category: "electronics",
    condition: "Like New",
    addedDate: "2024-01-14"
  },
  { 
    id: 4, 
    title: "AAU Computer Science Hoodie", 
    description: "Official university merchandise, Size L, Navy blue with embroidered logo.",
    price: 800, 
    originalPrice: 1000,
    seller: "Campus Fashion",
    sellerPhone: "+251 944 456 789",
    location: "Student Center",
    rating: 4.3,
    category: "clothing",
    condition: "New",
    addedDate: "2024-01-15"
  },
  { 
    id: 5, 
    title: "Desk Lamp with USB Charging Port", 
    description: "LED adjustable brightness, perfect for late night studying. Touch control.",
    price: 450, 
    originalPrice: 650,
    seller: "Dorm Essentials",
    sellerPhone: "+251 955 567 890",
    location: "Online Delivery",
    rating: 4.6,
    category: "dorm",
    condition: "New",
    addedDate: "2024-01-11"
  },
  { 
    id: 6, 
    title: "Python Programming Tutoring (10 sessions)", 
    description: "1-on-1 tutoring from 4th year CS student. Covers basics to advanced topics.",
    price: 1000, 
    originalPrice: 1500,
    seller: "Meron Alemu",
    sellerPhone: "+251 966 678 901",
    location: "Online / Campus",
    rating: 5.0,
    category: "services",
    condition: "N/A",
    addedDate: "2024-01-13"
  },
]

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "textbooks": return BookOpen
    case "electronics": return Laptop
    case "clothing": return Shirt
    case "dorm": return Sofa
    case "services": return Wrench
    default: return Heart
  }
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case "textbooks": return "from-blue-500 to-indigo-600"
    case "electronics": return "from-purple-500 to-violet-600"
    case "clothing": return "from-pink-500 to-rose-600"
    case "dorm": return "from-amber-500 to-orange-600"
    case "services": return "from-emerald-500 to-green-600"
    default: return "from-gray-500 to-gray-600"
  }
}

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState(initialWishlistItems)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [itemToDelete, setItemToDelete] = useState<any>(null)
  const [showContactDialog, setShowContactDialog] = useState(false)
  const [contactItem, setContactItem] = useState<any>(null)

  const filteredItems = wishlistItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.seller.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const removeFromWishlist = (id: number) => {
    setWishlistItems(items => items.filter(item => item.id !== id))
    setItemToDelete(null)
  }

  const totalSavings = wishlistItems.reduce((acc, item) => acc + (item.originalPrice - item.price), 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">My Wishlist</h1>
            <p className="text-muted-foreground">{wishlistItems.length} items saved</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-primary">{wishlistItems.length}</p>
            <p className="text-sm text-muted-foreground">Saved Items</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-emerald-600">{totalSavings.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">ETB Potential Savings</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold">{wishlistItems.filter(i => i.category === "textbooks").length}</p>
            <p className="text-sm text-muted-foreground">Textbooks</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold">{wishlistItems.filter(i => i.category === "electronics").length}</p>
            <p className="text-sm text-muted-foreground">Electronics</p>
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
                placeholder="Search your wishlist..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-xl"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[180px] rounded-xl">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="textbooks">Textbooks</SelectItem>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="clothing">Clothing</SelectItem>
                <SelectItem value="dorm">Dorm Supplies</SelectItem>
                <SelectItem value="services">Services</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Wishlist Grid */}
      {filteredItems.length === 0 ? (
        <Card className="border-0 shadow-lg">
          <CardContent className="p-12 text-center">
            <Heart className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Your wishlist is empty</h3>
            <p className="text-muted-foreground mb-6">Save items from the marketplace to see them here</p>
            <Link href="/dashboard/marketplace/home">
              <Button className="rounded-xl">Browse Marketplace</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item, index) => {
              const CategoryIcon = getCategoryIcon(item.category)
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all group overflow-hidden">
                    <CardContent className="p-0">
                      {/* Image placeholder with gradient */}
                      <div className={`h-40 bg-gradient-to-br ${getCategoryColor(item.category)} relative`}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <CategoryIcon className="w-16 h-16 text-white/30" />
                        </div>
                        {/* Remove button */}
                        <button
                          onClick={(e) => { e.stopPropagation(); setItemToDelete(item) }}
                          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                        >
                          <X className="w-5 h-5" />
                        </button>
                        {/* Discount badge */}
                        {item.originalPrice > item.price && (
                          <Badge className="absolute top-3 left-3 bg-red-500">
                            {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                          </Badge>
                        )}
                      </div>

                      <div className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 
                            className="font-semibold line-clamp-2 cursor-pointer hover:text-primary transition-colors"
                            onClick={() => setSelectedItem(item)}
                          >
                            {item.title}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                          <span>{item.seller}</span>
                          <span>-</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span>{item.rating}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-xl font-bold text-primary">{item.price.toLocaleString()} ETB</span>
                          {item.originalPrice > item.price && (
                            <span className="text-sm text-muted-foreground line-through">
                              {item.originalPrice.toLocaleString()} ETB
                            </span>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            className="flex-1 rounded-xl"
                            onClick={() => { setContactItem(item); setShowContactDialog(true) }}
                          >
                            <MessageCircle className="w-4 h-4 mr-1" />
                            Contact
                          </Button>
                          <Link href="/dashboard/marketplace/home" className="flex-1">
                            <Button className="w-full rounded-xl bg-gradient-to-r from-primary to-accent">
                              <ShoppingCart className="w-4 h-4 mr-1" />
                              Buy Now
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Item Details Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{selectedItem?.title}</DialogTitle>
            <DialogDescription>
              <Badge variant="outline" className="mt-2">
                {selectedItem?.category.charAt(0).toUpperCase() + selectedItem?.category.slice(1)}
              </Badge>
            </DialogDescription>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">{selectedItem.description}</p>

              <div className="p-4 rounded-xl bg-muted/50 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Price</span>
                  <div className="text-right">
                    <span className="text-xl font-bold text-primary">{selectedItem.price.toLocaleString()} ETB</span>
                    {selectedItem.originalPrice > selectedItem.price && (
                      <span className="text-sm text-muted-foreground line-through ml-2">
                        {selectedItem.originalPrice.toLocaleString()} ETB
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Condition</span>
                  <span className="font-medium">{selectedItem.condition}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Seller Rating</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-medium">{selectedItem.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl border space-y-2">
                <h4 className="font-medium">Seller Information</h4>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium">{selectedItem.seller}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{selectedItem.location}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 rounded-xl"
                  onClick={() => { setContactItem(selectedItem); setShowContactDialog(true); setSelectedItem(null) }}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Contact Seller
                </Button>
                <Link href="/dashboard/marketplace/home" className="flex-1">
                  <Button className="w-full rounded-xl bg-gradient-to-r from-primary to-accent">
                    Buy Now
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Contact Dialog */}
      <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Contact Seller</DialogTitle>
          </DialogHeader>
          {contactItem && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-muted/50">
                <p className="font-medium">{contactItem.seller}</p>
                <p className="text-sm text-muted-foreground">Selling: {contactItem.title}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-xl border">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone Number</p>
                    <p className="font-medium">{contactItem.sellerPhone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl border">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-medium">{contactItem.location}</p>
                  </div>
                </div>
              </div>

              <Button className="w-full rounded-xl" onClick={() => setShowContactDialog(false)}>
                Done
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!itemToDelete} onOpenChange={() => setItemToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove from Wishlist?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove &quot;{itemToDelete?.title}&quot; from your wishlist?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              className="rounded-xl bg-red-500 hover:bg-red-600"
              onClick={() => removeFromWishlist(itemToDelete?.id)}
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
