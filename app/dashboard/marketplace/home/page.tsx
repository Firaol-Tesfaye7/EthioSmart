"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Store, 
  BookOpen, 
  Laptop, 
  Shirt,
  Home,
  Briefcase,
  Search,
  Filter,
  Plus,
  Star,
  MessageCircle,
  Heart,
  ChevronRight,
  Tag,
  TrendingUp,
  Clock,
  Shield,
  Users,
  Sparkles,
  X,
  MapPin,
  Phone,
  Share2,
  ChevronLeft,
  Check,
  CreditCard,
  Upload,
  Copy,
  CheckCircle2,
  Building2,
  Smartphone,
  ArrowRight,
  AlertCircle
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// All products data organized by category
const allProducts = {
  textbooks: [
    { id: "t1", title: "Data Structures & Algorithms", price: 350, originalPrice: 800, condition: "Like New", seller: "Abebe T.", sellerPhone: "+251911234567", rating: 4.9, reviews: 12, location: "AAU Campus", description: "Comprehensive textbook covering all DS&A concepts. Minimal highlighting, no torn pages.", category: "Textbooks", verified: true },
    { id: "t2", title: "Introduction to Computing", price: 280, originalPrice: 600, condition: "Good", seller: "Sara M.", sellerPhone: "+251922345678", rating: 4.7, reviews: 8, location: "Science Faculty", description: "First year computing textbook. Some notes in margins but very readable.", category: "Textbooks", verified: true },
    { id: "t3", title: "Calculus: Early Transcendentals", price: 450, originalPrice: 950, condition: "Like New", seller: "Daniel K.", sellerPhone: "+251933456789", rating: 4.8, reviews: 15, location: "Main Gate", description: "Stewart Calculus 8th edition. Perfect condition, barely used.", category: "Textbooks", verified: false },
    { id: "t4", title: "Organic Chemistry", price: 380, originalPrice: 750, condition: "Good", seller: "Meron A.", sellerPhone: "+251944567890", rating: 4.6, reviews: 6, location: "Medical Campus", description: "Complete organic chemistry textbook with practice problems.", category: "Textbooks", verified: true },
    { id: "t5", title: "Physics for Scientists", price: 320, originalPrice: 700, condition: "Fair", seller: "Yonas B.", sellerPhone: "+251955678901", rating: 4.5, reviews: 4, location: "Engineering Block", description: "Physics textbook with some wear but all pages intact.", category: "Textbooks", verified: false },
    { id: "t6", title: "Microeconomics Principles", price: 250, originalPrice: 500, condition: "Good", seller: "Hana G.", sellerPhone: "+251966789012", rating: 4.7, reviews: 9, location: "Business Faculty", description: "Mankiw's Principles of Microeconomics. Great for econ students.", category: "Textbooks", verified: true },
  ],
  electronics: [
    { id: "e1", title: "HP Laptop - Core i5 8th Gen", price: 25000, originalPrice: 45000, condition: "Good", seller: "Kidist T.", sellerPhone: "+251911111111", rating: 4.8, reviews: 5, location: "Dorm 4", description: "HP ProBook with 8GB RAM, 256GB SSD. Battery lasts 4-5 hours. Comes with charger.", category: "Electronics", verified: true },
    { id: "e2", title: "Scientific Calculator TI-84", price: 1200, originalPrice: 2500, condition: "Excellent", seller: "Abel H.", sellerPhone: "+251922222222", rating: 4.9, reviews: 8, location: "Library", description: "Texas Instruments TI-84 Plus. Perfect for engineering and science courses.", category: "Electronics", verified: true },
    { id: "e3", title: "Wireless Earbuds", price: 800, originalPrice: 1500, condition: "Like New", seller: "Tigist M.", sellerPhone: "+251933333333", rating: 4.6, reviews: 3, location: "Cafeteria Area", description: "Bluetooth earbuds with charging case. Great sound quality.", category: "Electronics", verified: false },
    { id: "e4", title: "USB Flash Drive 64GB", price: 350, originalPrice: 600, condition: "New", seller: "Dawit S.", sellerPhone: "+251944444444", rating: 4.7, reviews: 12, location: "CS Building", description: "Brand new SanDisk USB 3.0 flash drive. Still sealed.", category: "Electronics", verified: true },
    { id: "e5", title: "Laptop Cooling Pad", price: 450, originalPrice: 800, condition: "Good", seller: "Eyob K.", sellerPhone: "+251955555555", rating: 4.5, reviews: 4, location: "Tech Club", description: "Laptop cooling pad with 2 fans. USB powered.", category: "Electronics", verified: false },
    { id: "e6", title: "Power Bank 20000mAh", price: 650, originalPrice: 1200, condition: "Like New", seller: "Feven A.", sellerPhone: "+251966666666", rating: 4.8, reviews: 7, location: "Student Center", description: "Anker power bank with fast charging. Charges phone 4-5 times.", category: "Electronics", verified: true },
  ],
  clothing: [
    { id: "c1", title: "University Hoodie - Large", price: 400, originalPrice: 800, condition: "Good", seller: "Nati B.", sellerPhone: "+251911222333", rating: 4.6, reviews: 3, location: "Dorm 2", description: "Official university hoodie. Navy blue, size L. Worn a few times.", category: "Clothing", verified: false },
    { id: "c2", title: "Lab Coat - Medium", price: 200, originalPrice: 450, condition: "Like New", seller: "Rahel T.", sellerPhone: "+251922333444", rating: 4.8, reviews: 5, location: "Medical Faculty", description: "White lab coat for medical/science students. Size M.", category: "Clothing", verified: true },
    { id: "c3", title: "Formal Shirt - Blue", price: 350, originalPrice: 700, condition: "Excellent", seller: "Solomon G.", sellerPhone: "+251933444555", rating: 4.7, reviews: 2, location: "Business Block", description: "Professional blue dress shirt. Perfect for presentations.", category: "Clothing", verified: false },
    { id: "c4", title: "Sports Jersey", price: 250, originalPrice: 500, condition: "Good", seller: "Meseret K.", sellerPhone: "+251944555666", rating: 4.5, reviews: 4, location: "Sports Complex", description: "University sports team jersey. Size M.", category: "Clothing", verified: true },
    { id: "c5", title: "Winter Jacket", price: 600, originalPrice: 1200, condition: "Good", seller: "Biruk M.", sellerPhone: "+251955666777", rating: 4.6, reviews: 6, location: "Main Campus", description: "Warm winter jacket. Great for cold mornings.", category: "Clothing", verified: false },
  ],
  dorm: [
    { id: "d1", title: "Study Desk with Chair", price: 2500, originalPrice: 4000, condition: "Good", seller: "Liya A.", sellerPhone: "+251911333444", rating: 4.7, reviews: 4, location: "Dorm 5", description: "Wooden study desk with comfortable chair. Perfect for studying.", category: "Dorm Supplies", verified: true },
    { id: "d2", title: "Desk Lamp - LED", price: 350, originalPrice: 600, condition: "Excellent", seller: "Henok D.", sellerPhone: "+251922444555", rating: 4.8, reviews: 7, location: "Dorm 1", description: "Adjustable LED desk lamp with 3 brightness levels.", category: "Dorm Supplies", verified: true },
    { id: "d3", title: "Mini Refrigerator", price: 3500, originalPrice: 6000, condition: "Good", seller: "Ruth S.", sellerPhone: "+251933555666", rating: 4.6, reviews: 3, location: "Dorm 3", description: "Small refrigerator perfect for dorm room. Works great.", category: "Dorm Supplies", verified: false },
    { id: "d4", title: "Mattress - Single", price: 1500, originalPrice: 3000, condition: "Good", seller: "Tewodros H.", sellerPhone: "+251944666777", rating: 4.5, reviews: 2, location: "Dorm 6", description: "Comfortable single mattress. Clean and well-maintained.", category: "Dorm Supplies", verified: true },
    { id: "d5", title: "Bookshelf - 4 Tier", price: 800, originalPrice: 1500, condition: "Like New", seller: "Almaz B.", sellerPhone: "+251955777888", rating: 4.7, reviews: 5, location: "Dorm 4", description: "4-tier bookshelf. Easy to assemble and move.", category: "Dorm Supplies", verified: false },
    { id: "d6", title: "Electric Kettle", price: 400, originalPrice: 700, condition: "Excellent", seller: "Getachew M.", sellerPhone: "+251966888999", rating: 4.8, reviews: 9, location: "Dorm 2", description: "1.5L electric kettle. Boils water quickly.", category: "Dorm Supplies", verified: true },
  ],
  services: [
    { id: "s1", title: "Programming Tutoring", price: 100, originalPrice: null, condition: "per hour", seller: "Yared K.", sellerPhone: "+251911444555", rating: 5.0, reviews: 24, location: "Library", description: "Expert tutoring in Python, Java, and C++. Help with assignments and projects.", category: "Services", verified: true },
    { id: "s2", title: "Math Tutoring", price: 80, originalPrice: null, condition: "per hour", seller: "Selamawit T.", sellerPhone: "+251922555666", rating: 4.9, reviews: 32, location: "Science Building", description: "Calculus, Linear Algebra, Statistics tutoring. Clear explanations.", category: "Services", verified: true },
    { id: "s3", title: "Essay Writing Help", price: 150, originalPrice: null, condition: "per essay", seller: "Bereket A.", sellerPhone: "+251933666777", rating: 4.7, reviews: 18, location: "Arts Faculty", description: "Help with essay structure, grammar, and citations. All subjects.", category: "Services", verified: false },
    { id: "s4", title: "Graphic Design", price: 200, originalPrice: null, condition: "per project", seller: "Naomi G.", sellerPhone: "+251944777888", rating: 4.8, reviews: 15, location: "Design Lab", description: "Logo design, posters, presentations. Quick turnaround.", category: "Services", verified: true },
    { id: "s5", title: "Photography", price: 500, originalPrice: null, condition: "per session", seller: "Mikias S.", sellerPhone: "+251955888999", rating: 4.9, reviews: 21, location: "Campus Wide", description: "Event photography, portraits, graduation photos.", category: "Services", verified: true },
    { id: "s6", title: "Language Translation", price: 50, originalPrice: null, condition: "per page", seller: "Frehiwot M.", sellerPhone: "+251966999000", rating: 4.6, reviews: 11, location: "Language Center", description: "Amharic-English translation. Academic and general documents.", category: "Services", verified: false },
  ]
}

const categories = [
  { name: "Textbooks", key: "textbooks", icon: BookOpen, color: "from-blue-500 to-indigo-500", count: allProducts.textbooks.length },
  { name: "Electronics", key: "electronics", icon: Laptop, color: "from-violet-500 to-purple-500", count: allProducts.electronics.length },
  { name: "Clothing", key: "clothing", icon: Shirt, color: "from-pink-500 to-rose-500", count: allProducts.clothing.length },
  { name: "Dorm Supplies", key: "dorm", icon: Home, color: "from-emerald-500 to-teal-500", count: allProducts.dorm.length },
  { name: "Services", key: "services", icon: Briefcase, color: "from-orange-500 to-amber-500", count: allProducts.services.length }
]

const stats = [
  { label: "Active Listings", value: "2,500+", icon: Tag },
  { label: "Verified Sellers", value: "800+", icon: Shield },
  { label: "Happy Students", value: "5,000+", icon: Users },
  { label: "Items Sold", value: "10,000+", icon: TrendingUp }
]

const bankOptions = [
  { id: "cbe", name: "Commercial Bank of Ethiopia", shortName: "CBE", account: "1000123456789", holder: "EthioSmart Marketplace", color: "from-purple-600 to-purple-700", icon: Building2 },
  { id: "awash", name: "Awash Bank", shortName: "Awash", account: "01234567890123", holder: "EthioSmart Marketplace", color: "from-orange-500 to-orange-600", icon: Building2 },
  { id: "abyssinia", name: "Bank of Abyssinia", shortName: "Abyssinia", account: "12345678901234", holder: "EthioSmart Marketplace", color: "from-green-600 to-green-700", icon: Building2 },
  { id: "telebirr", name: "Telebirr", shortName: "Telebirr", account: "0911234567", holder: "EthioSmart Marketplace", color: "from-blue-500 to-cyan-500", icon: Smartphone },
]

export default function MarketplaceHomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [wishlist, setWishlist] = useState<string[]>([])
  const [contactSeller, setContactSeller] = useState(false)
  
  // Purchase flow states
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false)
  const [purchaseStep, setPurchaseStep] = useState(1)
  const [selectedBank, setSelectedBank] = useState<string | null>(null)
  const [transactionNumber, setTransactionNumber] = useState("")
  const [paymentScreenshot, setPaymentScreenshot] = useState<string | null>(null)
  const [buyerPhone, setBuyerPhone] = useState("")
  const [buyerMessage, setBuyerMessage] = useState("")
  const [copied, setCopied] = useState(false)

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const getProductsByCategory = (categoryKey: string) => {
    return allProducts[categoryKey as keyof typeof allProducts] || []
  }

  const getAllProducts = () => {
    return Object.values(allProducts).flat()
  }

  const getFilteredProducts = () => {
    const products = selectedCategory ? getProductsByCategory(selectedCategory) : getAllProducts()
    if (!searchQuery) return products
    return products.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case "Textbooks": return BookOpen
      case "Electronics": return Laptop
      case "Clothing": return Shirt
      case "Dorm Supplies": return Home
      case "Services": return Briefcase
      default: return Store
    }
  }

  const getCategoryColor = (category: string) => {
    switch(category) {
      case "Textbooks": return "from-blue-500 to-indigo-500"
      case "Electronics": return "from-violet-500 to-purple-500"
      case "Clothing": return "from-pink-500 to-rose-500"
      case "Dorm Supplies": return "from-emerald-500 to-teal-500"
      case "Services": return "from-orange-500 to-amber-500"
      default: return "from-gray-500 to-slate-500"
    }
  }

  const handleBuyNow = () => {
    setShowPurchaseDialog(true)
    setPurchaseStep(1)
    setSelectedBank(null)
    setTransactionNumber("")
    setPaymentScreenshot(null)
    setBuyerPhone("")
    setBuyerMessage("")
  }

  const handleCopyAccount = (account: string) => {
    navigator.clipboard.writeText(account)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPaymentScreenshot(file.name)
    }
  }

  const handleConfirmPurchase = () => {
    setPurchaseStep(3)
  }

  const selectedBankDetails = bankOptions.find(b => b.id === selectedBank)

  return (
    <div className="min-h-screen p-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-8 md:p-12 mb-8">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,white)]" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
              <Store className="w-8 h-8 text-white" />
            </div>
            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
              <Sparkles className="w-3 h-3 mr-1" />
              Student-to-Student
            </Badge>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-white mb-3"
          >
            Campus Marketplace
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg max-w-xl mb-6"
          >
            Buy and sell textbooks, electronics, and services with fellow students.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-3 max-w-2xl"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                placeholder="Search for textbooks, electronics, services..." 
                className="pl-12 h-14 rounded-2xl bg-white/90 backdrop-blur-sm border-0 text-foreground placeholder:text-muted-foreground"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button size="lg" className="h-14 px-6 rounded-2xl bg-white text-emerald-600 hover:bg-white/90">
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </Button>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-3 flex items-center gap-3">
                <stat.icon className="w-5 h-5 text-white/80" />
                <div>
                  <p className="text-white font-bold">{stat.value}</p>
                  <p className="text-white/70 text-xs">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Browse Categories</h2>
          {selectedCategory && (
            <Button variant="ghost" size="sm" onClick={() => setSelectedCategory(null)}>
              <X className="w-4 h-4 mr-1" /> Clear Filter
            </Button>
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((category) => (
            <Card 
              key={category.name}
              className={`border-0 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group ${selectedCategory === category.key ? 'ring-2 ring-primary' : ''}`}
              onClick={() => setSelectedCategory(selectedCategory === category.key ? null : category.key)}
            >
              <CardContent className="p-5 text-center">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                <p className="font-medium">{category.name}</p>
                <p className="text-sm text-muted-foreground">{category.count} items</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Sell CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-8"
      >
        <Card className="border-0 shadow-lg bg-gradient-to-r from-violet-500 to-purple-500 text-white overflow-hidden">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-2xl">
                <Plus className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Have something to sell?</h3>
                <p className="text-white/80">List your items for free and reach thousands of students</p>
              </div>
            </div>
            <Button className="bg-white text-violet-600 hover:bg-white/90 rounded-xl">
              <Plus className="w-4 h-4 mr-2" />
              Create Listing
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Products Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">
            {selectedCategory 
              ? `${categories.find(c => c.key === selectedCategory)?.name || 'Products'}`
              : 'All Products'
            }
            <span className="text-muted-foreground text-sm ml-2">({getFilteredProducts().length} items)</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {getFilteredProducts().map((product) => {
            const IconComponent = getCategoryIcon(product.category)
            return (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <Card 
                  className="border-0 shadow-lg overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300"
                  onClick={() => {
                    setSelectedProduct(product)
                    setContactSeller(false)
                  }}
                >
                  <div className={`relative h-40 bg-gradient-to-br ${getCategoryColor(product.category)}/10`}>
                    {product.verified && (
                      <Badge className="absolute top-3 left-3 bg-emerald-500 text-white z-10">
                        <Shield className="w-3 h-3 mr-1" /> Verified
                      </Badge>
                    )}
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="absolute top-3 right-3 bg-white/80 hover:bg-white z-10 h-8 w-8"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleWishlist(product.id)
                      }}
                    >
                      <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <IconComponent className={`w-16 h-16 text-${getCategoryColor(product.category).split('-')[1]}-300`} />
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {product.category}
                    </Badge>
                    <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors line-clamp-1">
                      {product.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg font-bold text-primary">{product.price} ETB</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{product.seller}</span>
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        {product.rating}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Condition: {product.condition}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {getFilteredProducts().length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Store className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">No products found</p>
            <p className="text-sm">Try a different search or category</p>
          </div>
        )}
      </motion.div>

      {/* Product Detail Dialog */}
      <Dialog open={!!selectedProduct && !showPurchaseDialog} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <>
              <div className={`relative h-48 bg-gradient-to-br ${getCategoryColor(selectedProduct.category)}/20 flex items-center justify-center`}>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute top-4 left-4 bg-white/80 hover:bg-white h-10 w-10 rounded-full"
                  onClick={() => setSelectedProduct(null)}
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute top-4 right-14 bg-white/80 hover:bg-white h-10 w-10 rounded-full"
                  onClick={() => toggleWishlist(selectedProduct.id)}
                >
                  <Heart className={`w-5 h-5 ${wishlist.includes(selectedProduct.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute top-4 right-4 bg-white/80 hover:bg-white h-10 w-10 rounded-full"
                >
                  <Share2 className="w-5 h-5" />
                </Button>
                {(() => {
                  const Icon = getCategoryIcon(selectedProduct.category)
                  return <Icon className="w-24 h-24 text-primary/30" />
                })()}
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <Badge variant="secondary" className="mb-2">{selectedProduct.category}</Badge>
                    {selectedProduct.verified && (
                      <Badge className="ml-2 bg-emerald-500 text-white">
                        <Shield className="w-3 h-3 mr-1" /> Verified Seller
                      </Badge>
                    )}
                    <h2 className="text-2xl font-bold">{selectedProduct.title}</h2>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <span className="text-3xl font-bold text-primary">{selectedProduct.price} ETB</span>
                  {selectedProduct.originalPrice && (
                    <>
                      <span className="text-xl text-muted-foreground line-through">{selectedProduct.originalPrice} ETB</span>
                      <Badge className="bg-red-100 text-red-600">
                        {Math.round((1 - selectedProduct.price / selectedProduct.originalPrice) * 100)}% OFF
                      </Badge>
                    </>
                  )}
                </div>

                <p className="text-muted-foreground mb-4">{selectedProduct.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-muted/50">
                    <p className="text-sm text-muted-foreground">Condition</p>
                    <p className="font-semibold">{selectedProduct.condition}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/50">
                    <p className="text-sm text-muted-foreground">Rating</p>
                    <p className="font-semibold flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      {selectedProduct.rating} ({selectedProduct.reviews} reviews)
                    </p>
                  </div>
                </div>

                {/* Seller Info */}
                <Card className="border-0 shadow-md mb-6">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">
                          {selectedProduct.seller.split(' ').map((n: string) => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-semibold">{selectedProduct.seller}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {selectedProduct.location}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="w-4 h-4 fill-amber-500" />
                        <span className="font-semibold">{selectedProduct.rating}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                {!contactSeller ? (
                  <div className="space-y-3">
                    <Button 
                      className="w-full bg-gradient-to-r from-primary to-accent h-12 rounded-xl"
                      onClick={handleBuyNow}
                    >
                      <CreditCard className="w-5 h-5 mr-2" />
                      Buy Now - {selectedProduct.price} ETB
                    </Button>
                    <div className="flex gap-3">
                      <Button 
                        variant="outline"
                        className="flex-1 h-12 rounded-xl"
                        onClick={() => setContactSeller(true)}
                      >
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Contact Seller
                      </Button>
                      <Button variant="outline" className="h-12 rounded-xl px-6">
                        <Heart className={`w-5 h-5 ${wishlist.includes(selectedProduct.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <Card className="border-2 border-primary/20 bg-primary/5">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 rounded-full bg-primary/10">
                            <Check className="w-5 h-5 text-primary" />
                          </div>
                          <p className="font-semibold text-primary">Seller Contact Info</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="w-4 h-4 text-muted-foreground" />
                            <span className="font-medium">{selectedProduct.sellerPhone}</span>
                            <Button variant="ghost" size="sm" className="h-6 text-xs" onClick={() => handleCopyAccount(selectedProduct.sellerPhone)}>Copy</Button>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span>Meet at: {selectedProduct.location}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30">
                      <p className="text-sm text-amber-700 dark:text-amber-300 flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Always meet in public campus areas for safety
                      </p>
                    </div>
                    <Button 
                      variant="outline"
                      className="w-full"
                      onClick={() => setContactSeller(false)}
                    >
                      Back to Options
                    </Button>
                  </motion.div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Purchase Dialog */}
      <Dialog open={showPurchaseDialog && !!selectedProduct} onOpenChange={(open) => {
        setShowPurchaseDialog(open)
        if (!open) {
          setPurchaseStep(1)
          setSelectedBank(null)
          setTransactionNumber("")
          setPaymentScreenshot(null)
          setBuyerPhone("")
          setBuyerMessage("")
        }
      }}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] p-0 overflow-hidden flex flex-col">
          {selectedProduct && (
            <>
              {/* Header */}
              <div className="bg-gradient-to-r from-primary to-accent p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <CreditCard className="w-6 h-6" />
                  <h2 className="text-xl font-bold">
                    {purchaseStep === 1 && "Select Payment Method"}
                    {purchaseStep === 2 && "Confirm Payment"}
                    {purchaseStep === 3 && "Order Confirmed!"}
                  </h2>
                </div>
                <p className="text-white/80 text-sm">
                  {purchaseStep === 1 && "Choose your preferred payment option"}
                  {purchaseStep === 2 && "Complete your payment details"}
                  {purchaseStep === 3 && "Your order has been placed successfully"}
                </p>
                {/* Progress Steps */}
                <div className="flex items-center gap-2 mt-4">
                  {[1, 2, 3].map((step) => (
                    <div key={step} className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                        purchaseStep >= step ? 'bg-white text-primary' : 'bg-white/30 text-white'
                      }`}>
                        {purchaseStep > step ? <Check className="w-4 h-4" /> : step}
                      </div>
                      {step < 3 && <div className={`w-12 h-1 rounded ${purchaseStep > step ? 'bg-white' : 'bg-white/30'}`} />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 overflow-y-auto flex-1">
                {/* Step 1: Select Bank */}
                {purchaseStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    {/* Order Summary */}
                    <Card className="border-2 border-dashed">
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${getCategoryColor(selectedProduct.category)}/10 flex items-center justify-center`}>
                          {(() => {
                            const Icon = getCategoryIcon(selectedProduct.category)
                            return <Icon className="w-8 h-8 text-primary/50" />
                          })()}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold">{selectedProduct.title}</p>
                          <p className="text-sm text-muted-foreground">Sold by {selectedProduct.seller}</p>
                        </div>
                        <p className="text-xl font-bold text-primary">{selectedProduct.price} ETB</p>
                      </CardContent>
                    </Card>

                    <p className="text-sm text-muted-foreground">Select your payment method:</p>
                    <div className="grid grid-cols-2 gap-3">
                      {bankOptions.map((bank) => (
                        <Card
                          key={bank.id}
                          className={`cursor-pointer transition-all hover:shadow-md ${
                            selectedBank === bank.id ? 'ring-2 ring-primary border-primary' : 'border'
                          }`}
                          onClick={() => setSelectedBank(bank.id)}
                        >
                          <CardContent className="p-4 text-center">
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${bank.color} flex items-center justify-center mx-auto mb-2`}>
                              <bank.icon className="w-6 h-6 text-white" />
                            </div>
                            <p className="font-medium text-sm">{bank.shortName}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    <Button
                      className="w-full h-12 rounded-xl"
                      disabled={!selectedBank}
                      onClick={() => setPurchaseStep(2)}
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                )}

                {/* Step 2: Payment Details */}
                {purchaseStep === 2 && selectedBankDetails && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    {/* Bank Account Details */}
                    <Card className={`border-0 bg-gradient-to-br ${selectedBankDetails.color} text-white`}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-4">
                          <selectedBankDetails.icon className="w-8 h-8" />
                          <div>
                            <p className="font-bold">{selectedBankDetails.name}</p>
                            <p className="text-white/80 text-sm">Transfer to this account</p>
                          </div>
                        </div>
                        <div className="space-y-2 bg-white/10 rounded-xl p-3">
                          <div className="flex items-center justify-between">
                            <span className="text-white/80 text-sm">Account Number</span>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold">{selectedBankDetails.account}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 px-2 text-white hover:bg-white/20"
                                onClick={() => handleCopyAccount(selectedBankDetails.account)}
                              >
                                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                              </Button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-white/80 text-sm">Account Holder</span>
                            <span className="font-semibold">{selectedBankDetails.holder}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-white/80 text-sm">Amount</span>
                            <span className="font-bold text-lg">{selectedProduct.price} ETB</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Transaction Number */}
                    <div className="space-y-2">
                      <Label htmlFor="transaction" className="text-sm font-medium">
                        Transaction/Reference Number <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="transaction"
                        placeholder="Enter your transaction number"
                        value={transactionNumber}
                        onChange={(e) => setTransactionNumber(e.target.value)}
                        className="h-12 rounded-xl"
                      />
                    </div>

                    {/* Screenshot Upload */}
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">
                        Payment Screenshot <span className="text-muted-foreground">(Optional)</span>
                      </Label>
                      <div className="border-2 border-dashed rounded-xl p-4 text-center hover:bg-muted/50 transition-colors cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          id="screenshot"
                          onChange={handleFileUpload}
                        />
                        <label htmlFor="screenshot" className="cursor-pointer">
                          {paymentScreenshot ? (
                            <div className="flex items-center justify-center gap-2 text-primary">
                              <CheckCircle2 className="w-5 h-5" />
                              <span className="font-medium">{paymentScreenshot}</span>
                            </div>
                          ) : (
                            <>
                              <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                              <p className="text-sm text-muted-foreground">Click to upload screenshot</p>
                            </>
                          )}
                        </label>
                      </div>
                    </div>

                    {/* Buyer Phone */}
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium">
                        Your Phone Number <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="phone"
                        placeholder="+251 9XX XXX XXX"
                        value={buyerPhone}
                        onChange={(e) => setBuyerPhone(e.target.value)}
                        className="h-12 rounded-xl"
                      />
                    </div>

                    {/* Message to Seller */}
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-medium">
                        Message to Seller <span className="text-muted-foreground">(Optional)</span>
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Any special instructions or meeting preferences..."
                        value={buyerMessage}
                        onChange={(e) => setBuyerMessage(e.target.value)}
                        className="rounded-xl resize-none"
                        rows={3}
                      />
                    </div>

                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="flex-1 h-12 rounded-xl"
                        onClick={() => setPurchaseStep(1)}
                      >
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Back
                      </Button>
                      <Button
                        className="flex-1 h-12 rounded-xl bg-gradient-to-r from-primary to-accent"
                        disabled={!transactionNumber || !buyerPhone}
                        onClick={handleConfirmPurchase}
                      >
                        Confirm Purchase
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Pending Approval */}
                {purchaseStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mx-auto mb-6">
                      <Clock className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Pending Approval</h3>
                    <p className="text-muted-foreground mb-6">
                      Your order for <span className="font-semibold text-foreground">{selectedProduct.title}</span> is waiting for admin verification.
                    </p>

                    <Card className="border-0 bg-muted/50 mb-6">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Order Total</span>
                          <span className="font-bold text-primary">{selectedProduct.price} ETB</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Transaction #</span>
                          <span className="font-mono">{transactionNumber}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Seller</span>
                          <span>{selectedProduct.seller}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Status</span>
                          <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                            Awaiting Approval
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 mb-6">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                        <div className="text-left">
                          <p className="text-sm font-medium text-amber-800 dark:text-amber-300 mb-1">
                            What happens next?
                          </p>
                          <ul className="text-sm text-amber-700 dark:text-amber-400 space-y-1">
                            <li>1. Admin will verify your payment</li>
                            <li>2. You will receive a notification once approved</li>
                            <li>3. Seller will contact you at <span className="font-semibold">{buyerPhone}</span></li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="text-sm text-muted-foreground mb-4">
                      Estimated approval time: <span className="font-medium">15-30 minutes</span>
                    </div>

                    <Button
                      className="w-full h-12 rounded-xl"
                      onClick={() => {
                        setShowPurchaseDialog(false)
                        setSelectedProduct(null)
                      }}
                    >
                      Done
                    </Button>
                  </motion.div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
