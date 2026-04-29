"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { 
  UtensilsCrossed, 
  Search, 
  ShoppingCart, 
  Plus, 
  Minus, 
  X, 
  Star,
  Clock,
  MapPin,
  Truck,
  Sparkles,
  Coffee,
  Pizza,
  IceCream2,
  Cookie,
  Flame,
  CreditCard,
  Building2,
  Copy,
  Check,
  Upload,
  Image as ImageIcon,
  ArrowLeft,
  CheckCircle2,
  Phone,
  ArrowRight
} from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useCart, FoodItem } from "@/contexts/cart-context"

interface ExtendedFoodItem extends FoodItem {
  rating: number
  deliveryTime: string
  isPopular?: boolean
}

interface BankAccount {
  id: string
  bankName: string
  accountNumber: string
  accountHolder: string
  logo: string
}

const categories = [
  { name: "All", icon: UtensilsCrossed, gradient: "from-primary to-accent" },
  { name: "Ethiopian", icon: Flame, gradient: "from-orange-500 to-red-500" },
  { name: "Fast Food", icon: Pizza, gradient: "from-amber-500 to-orange-500" },
  { name: "Coffee & Drinks", icon: Coffee, gradient: "from-emerald-500 to-teal-500" },
  { name: "Snacks", icon: Cookie, gradient: "from-blue-500 to-indigo-600" },
  { name: "Desserts", icon: IceCream2, gradient: "from-pink-500 to-rose-500" },
]

const bankAccounts: BankAccount[] = [
  { id: "cbe", bankName: "Commercial Bank of Ethiopia (CBE)", accountNumber: "1000123456789", accountHolder: "EthioSmart Food Delivery", logo: "CBE" },
  { id: "awash", bankName: "Awash Bank", accountNumber: "0123456789012", accountHolder: "EthioSmart Food Delivery", logo: "Awash" },
  { id: "abyssinia", bankName: "Bank of Abyssinia", accountNumber: "12345678901", accountHolder: "EthioSmart Food Delivery", logo: "BOA" },
  { id: "telebirr", bankName: "Telebirr", accountNumber: "0911123456", accountHolder: "EthioSmart Food Delivery", logo: "Telebirr" },
]

const foodItems: ExtendedFoodItem[] = [
  { id: "1", name: "Doro Wot", price: 150, image: "/api/placeholder/300/200", restaurant: "Yod Abyssinia", description: "Traditional Ethiopian chicken stew with injera", category: "Ethiopian", rating: 4.8, deliveryTime: "25-35 min", isPopular: true },
  { id: "2", name: "Tibs Special", price: 180, image: "/api/placeholder/300/200", restaurant: "Kategna Restaurant", description: "Sauteed beef with onions and peppers", category: "Ethiopian", rating: 4.6, deliveryTime: "20-30 min" },
  { id: "3", name: "Kitfo", price: 200, image: "/api/placeholder/300/200", restaurant: "Yod Abyssinia", description: "Ethiopian steak tartare with mitmita spice", category: "Ethiopian", rating: 4.9, deliveryTime: "25-35 min", isPopular: true },
  { id: "4", name: "Shiro", price: 80, image: "/api/placeholder/300/200", restaurant: "Campus Cafe", description: "Chickpea stew served with injera", category: "Ethiopian", rating: 4.5, deliveryTime: "15-25 min" },
  { id: "5", name: "Beef Burger", price: 120, image: "/api/placeholder/300/200", restaurant: "Burger House", description: "Juicy beef patty with fresh vegetables", category: "Fast Food", rating: 4.4, deliveryTime: "15-20 min", isPopular: true },
  { id: "6", name: "Pizza Margherita", price: 180, image: "/api/placeholder/300/200", restaurant: "Pizza Palace", description: "Classic pizza with tomato sauce and mozzarella", category: "Fast Food", rating: 4.5, deliveryTime: "25-35 min" },
  { id: "7", name: "Chicken Shawarma", price: 100, image: "/api/placeholder/300/200", restaurant: "Shawarma King", description: "Wrapped chicken with garlic sauce", category: "Fast Food", rating: 4.3, deliveryTime: "10-20 min" },
  { id: "8", name: "French Fries", price: 50, image: "/api/placeholder/300/200", restaurant: "Campus Cafe", description: "Crispy golden fries", category: "Snacks", rating: 4.2, deliveryTime: "10-15 min" },
  { id: "9", name: "Macchiato", price: 35, image: "/api/placeholder/300/200", restaurant: "Tomoca Coffee", description: "Traditional Ethiopian coffee", category: "Coffee & Drinks", rating: 4.9, deliveryTime: "5-10 min", isPopular: true },
  { id: "10", name: "Fresh Juice Mix", price: 60, image: "/api/placeholder/300/200", restaurant: "Juice Bar", description: "Mixed tropical fruit juice", category: "Coffee & Drinks", rating: 4.7, deliveryTime: "5-10 min" },
  { id: "11", name: "Chocolate Cake", price: 90, image: "/api/placeholder/300/200", restaurant: "Sweet Treats", description: "Rich chocolate layer cake", category: "Desserts", rating: 4.6, deliveryTime: "10-15 min" },
  { id: "12", name: "Ice Cream Sundae", price: 70, image: "/api/placeholder/300/200", restaurant: "Ice Cream House", description: "Vanilla ice cream with toppings", category: "Desserts", rating: 4.4, deliveryTime: "10-15 min" },
]

export default function FoodPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [isCartOpen, setIsCartOpen] = useState(false)
  
  // Use shared cart context
  const { items: cart, addItem, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart()
  
  // Payment flow states
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [paymentStep, setPaymentStep] = useState<"bank" | "confirm" | "success">("bank")
  const [selectedBank, setSelectedBank] = useState<BankAccount | null>(null)
  const [transactionNumber, setTransactionNumber] = useState("")
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null)
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null)
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null)
  const [deliveryAddress, setDeliveryAddress] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [note, setNote] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const filteredItems = foodItems.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.restaurant.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const popularItems = foodItems.filter(item => item.isPopular)

  const addToCart = (item: ExtendedFoodItem) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      restaurant: item.restaurant,
      description: item.description,
      category: item.category
    })
  }

  const handleUpdateQuantity = (id: string, delta: number) => {
    const item = cart.find(i => i.id === id)
    if (item) {
      updateQuantity(id, item.quantity + delta)
    }
  }

  const deliveryFee = 20
  const serviceFee = Math.round(totalPrice * 0.05)
  const grandTotal = totalPrice + deliveryFee + serviceFee

  const getCategoryIcon = (categoryName: string) => {
    const category = categories.find(c => c.name === categoryName)
    return category?.icon || UtensilsCrossed
  }

  const getCategoryGradient = (categoryName: string) => {
    const category = categories.find(c => c.name === categoryName)
    return category?.gradient || "from-primary to-accent"
  }

  const copyAccountNumber = (accountNumber: string) => {
    navigator.clipboard.writeText(accountNumber)
    setCopiedAccount(accountNumber)
    setTimeout(() => setCopiedAccount(null), 2000)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setScreenshotFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setScreenshotPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePlaceOrder = () => {
    setShowPaymentDialog(true)
    setPaymentStep("bank")
  }

  const handleSelectBank = (bank: BankAccount) => {
    setSelectedBank(bank)
    setPaymentStep("confirm")
  }

  const handleConfirmPayment = () => {
    if (!transactionNumber.trim()) {
      return
    }
    setPaymentStep("success")
    // Clear cart after successful order
    setTimeout(() => {
      clearCart()
      setIsCartOpen(false)
      setShowPaymentDialog(false)
      setPaymentStep("bank")
      setSelectedBank(null)
      setTransactionNumber("")
      setScreenshotFile(null)
      setScreenshotPreview(null)
      setDeliveryAddress("")
      setPhoneNumber("")
      setNote("")
    }, 3000)
  }

  const handleBackToBank = () => {
    setPaymentStep("bank")
    setSelectedBank(null)
    setTransactionNumber("")
    setScreenshotFile(null)
    setScreenshotPreview(null)
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <DashboardHeader 
        title="Food & Delivery" 
        subtitle="Order from your favorite campus restaurants"
      />

      <div className="flex-1 p-6 space-y-6">
        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 p-8 text-white"
        >
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute -top-10 -right-10 w-64 h-64 bg-white/20 rounded-full blur-3xl"
          />
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <Badge className="bg-white/20 text-white mb-3 hover:bg-white/30">
                <Sparkles className="w-3 h-3 mr-1" />
                Free Delivery Today
              </Badge>
              <h2 className="text-3xl font-bold mb-2">Hungry? We got you!</h2>
              <p className="text-white/90 max-w-md">Order delicious food from campus restaurants and get it delivered right to your dorm.</p>
            </div>
            <div className="hidden md:block">
              <div className="w-32 h-32 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <UtensilsCrossed className="w-16 h-16" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Search and Cart */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search for food or restaurants..."
              className="pl-12 h-12 bg-card border-border/50 focus:border-primary rounded-2xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          {/* View Cart Button - Links to cart page */}
          <Link href="/dashboard/food/cart">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button className="relative bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/25 h-12 px-6 rounded-2xl">
                <ShoppingCart className="w-5 h-5 mr-2" />
                View Cart
                {totalItems > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-white text-primary text-xs font-bold rounded-full flex items-center justify-center shadow-lg"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </Button>
            </motion.div>
          </Link>
        </div>

        {/* Cart Preview Bar - Shows when items in cart */}
        {totalItems > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 ml-[140px] z-50"
          >
            <Link href="/dashboard/food/cart">
              <Card className="bg-gradient-to-r from-primary to-accent text-white shadow-2xl shadow-primary/30 border-0 cursor-pointer hover:shadow-primary/50 transition-shadow">
                <CardContent className="p-4 flex items-center gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                      <ShoppingCart className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold">{totalItems} items in cart</p>
                      <p className="text-sm text-white/80">{totalPrice} ETB</p>
                    </div>
                  </div>
                  <Button variant="secondary" className="bg-white text-primary hover:bg-white/90 rounded-xl">
                    View Cart
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        )}

        {/* Categories */}
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Categories</h3>
          <ScrollArea className="w-full">
            <div className="flex gap-3 pb-4">
              {categories.map((category, index) => {
                const isSelected = selectedCategory === category.name
                return (
                  <motion.button
                    key={category.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`flex items-center gap-3 px-5 py-3 rounded-2xl border-2 transition-all duration-300 flex-shrink-0 ${
                      isSelected 
                        ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25" 
                        : "bg-card text-foreground border-border/50 hover:border-primary/50 hover:bg-muted/50"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isSelected ? "bg-white/20" : `bg-gradient-to-br ${category.gradient}`}`}>
                      <category.icon className={`w-4 h-4 ${isSelected ? "" : "text-white"}`} />
                    </div>
                    <span className="font-medium whitespace-nowrap">{category.name}</span>
                  </motion.button>
                )
              })}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>

        {/* Popular Now */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Popular Right Now</h3>
            <Button variant="ghost" className="text-primary hover:text-primary/80">View All</Button>
          </div>
          <ScrollArea className="w-full">
            <div className="flex gap-4 pb-4">
              {popularItems.map((item, index) => {
                const ItemIcon = getCategoryIcon(item.category)
                const cartItem = cart.find(c => c.id === item.id)
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex-shrink-0 w-64"
                  >
                    <Card className="overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300 group">
                      <div className={`h-32 bg-gradient-to-br ${getCategoryGradient(item.category)} relative flex items-center justify-center`}>
                        <ItemIcon className="w-16 h-16 text-white/80" />
                        <Badge className="absolute top-3 right-3 bg-white/90 text-foreground">
                          <Star className="w-3 h-3 mr-1 text-amber-500 fill-amber-500" />
                          {item.rating}
                        </Badge>
                      </div>
                      <CardContent className="p-4">
                        <h4 className="font-semibold truncate">{item.name}</h4>
                        <p className="text-sm text-muted-foreground truncate">{item.restaurant}</p>
                        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {item.deliveryTime}
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-lg font-bold text-primary">{item.price} ETB</span>
                          {cartItem ? (
                            <div className="flex items-center gap-1">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 rounded-xl"
                                onClick={() => handleUpdateQuantity(item.id, -1)}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="w-6 text-center font-semibold text-sm">
                                {cartItem.quantity}
                              </span>
                              <Button
                                size="icon"
                                className="h-8 w-8 rounded-xl bg-gradient-to-r from-primary to-accent"
                                onClick={() => handleUpdateQuantity(item.id, 1)}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                          ) : (
                            <Button
                              size="sm"
                              className="bg-gradient-to-r from-primary to-accent rounded-xl"
                              onClick={() => addToCart(item)}
                            >
                              <Plus className="w-4 h-4 mr-1" />
                              Add
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>

        {/* Food Grid */}
        <div>
          <h3 className="text-lg font-bold mb-4">
            {selectedCategory === "All" ? "All Food" : selectedCategory}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item, index) => {
              const ItemIcon = getCategoryIcon(item.category)
              const cartItem = cart.find(c => c.id === item.id)
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="overflow-hidden border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className={`h-40 bg-gradient-to-br ${getCategoryGradient(item.category)} relative flex items-center justify-center`}>
                      <ItemIcon className="w-20 h-20 text-white/80 group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <Badge className="bg-white/90 text-foreground">
                          <Star className="w-3 h-3 mr-1 text-amber-500 fill-amber-500" />
                          {item.rating}
                        </Badge>
                        {item.isPopular && (
                          <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
                            <Sparkles className="w-3 h-3 mr-1" />
                            Popular
                          </Badge>
                        )}
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-lg truncate">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">{item.restaurant}</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.description}</p>
                      <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.deliveryTime}
                        </div>
                        <div className="flex items-center gap-1">
                          <Truck className="w-3 h-3" />
                          Free delivery
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-primary">{item.price} ETB</span>
                        {cartItem ? (
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="rounded-xl"
                              onClick={() => handleUpdateQuantity(item.id, -1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="w-8 text-center font-bold">{cartItem.quantity}</span>
                            <Button
                              size="icon"
                              className="rounded-xl bg-gradient-to-r from-primary to-accent"
                              onClick={() => handleUpdateQuantity(item.id, 1)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button 
                            className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/25 rounded-xl"
                            onClick={() => addToCart(item)}
                          >
                            <Plus className="w-4 h-4 mr-2" />
                            Add to Cart
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
