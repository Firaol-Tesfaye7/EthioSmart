"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { 
  UtensilsCrossed, 
  Clock, 
  Star, 
  MapPin,
  Flame,
  Leaf,
  Coffee,
  Pizza,
  Sandwich,
  ChefHat,
  Bike,
  ShoppingBag,
  TrendingUp,
  Heart,
  ChevronRight,
  Timer,
  Percent
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const categories = [
  { name: "Ethiopian", icon: ChefHat, color: "from-orange-500 to-red-500", count: 15 },
  { name: "Fast Food", icon: Pizza, color: "from-yellow-500 to-orange-500", count: 12 },
  { name: "Healthy", icon: Leaf, color: "from-green-500 to-emerald-500", count: 8 },
  { name: "Cafe", icon: Coffee, color: "from-amber-600 to-yellow-600", count: 10 },
  { name: "Snacks", icon: Sandwich, color: "from-pink-500 to-rose-500", count: 20 }
]

const featuredRestaurants = [
  {
    name: "Yod Abyssinia",
    cuisine: "Traditional Ethiopian",
    rating: 4.9,
    deliveryTime: "25-35 min",
    image: "/placeholder.svg?height=200&width=300",
    promo: "20% OFF",
    featured: true
  },
  {
    name: "Campus Bites",
    cuisine: "Fast Food & Burgers",
    rating: 4.7,
    deliveryTime: "15-25 min",
    image: "/placeholder.svg?height=200&width=300",
    promo: null,
    featured: false
  },
  {
    name: "Green Bowl",
    cuisine: "Healthy & Salads",
    rating: 4.8,
    deliveryTime: "20-30 min",
    image: "/placeholder.svg?height=200&width=300",
    promo: "Free Delivery",
    featured: false
  }
]

const popularItems = [
  { name: "Doro Wat", restaurant: "Yod Abyssinia", price: 180, rating: 4.9, orders: "500+" },
  { name: "Classic Burger", restaurant: "Campus Bites", price: 95, rating: 4.7, orders: "300+" },
  { name: "Chicken Tibs", restaurant: "Habesha Kitchen", price: 150, rating: 4.8, orders: "400+" },
  { name: "Caesar Salad", restaurant: "Green Bowl", price: 85, rating: 4.6, orders: "200+" }
]

const recentOrders = [
  { restaurant: "Campus Bites", items: "2x Burger, 1x Fries", total: 245, status: "Delivered" },
  { restaurant: "Yod Abyssinia", items: "1x Doro Wat, 2x Injera", total: 220, status: "Delivered" }
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

export default function FoodHomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 p-8 md:p-12 mb-8">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,white)]" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
                <UtensilsCrossed className="w-8 h-8 text-white" />
              </div>
              <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                <Flame className="w-3 h-3 mr-1" />
                Hot Deals Today
              </Badge>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-white mb-3"
            >
              Food & Delivery
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/80 text-lg max-w-xl mb-6"
            >
              Order delicious food from campus restaurants and local favorites. Fast delivery right to your dorm or classroom!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <Button size="lg" className="bg-white text-orange-600 hover:bg-white/90 rounded-xl" asChild>
                <Link href="/dashboard/food">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Order Now
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-xl">
                <MapPin className="w-4 h-4 mr-2" />
                Track Order
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="hidden md:flex items-center gap-4"
          >
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
              <Bike className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-white font-semibold">15-30 min</p>
              <p className="text-white/70 text-sm">Avg. Delivery</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
              <Star className="w-8 h-8 text-yellow-300 mx-auto mb-2" />
              <p className="text-white font-semibold">4.8 Rating</p>
              <p className="text-white/70 text-sm">Customer Love</p>
            </div>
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
          <h2 className="text-xl font-semibold">Categories</h2>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/dashboard/food?category=${category.name.toLowerCase()}`}
              className="flex-shrink-0"
            >
              <Card className="border-0 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group w-32">
                <CardContent className="p-4 text-center">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                    <category.icon className="w-7 h-7 text-white" />
                  </div>
                  <p className="font-medium text-sm">{category.name}</p>
                  <p className="text-xs text-muted-foreground">{category.count} places</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Special Offers Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-8"
      >
        <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white overflow-hidden">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-2xl">
                <Percent className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Student Special!</h3>
                <p className="text-white/80">Get 15% off on your first 3 orders with code ETHIOSMART</p>
              </div>
            </div>
            <Button className="bg-white text-emerald-600 hover:bg-white/90 rounded-xl">
              Apply Code
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Featured Restaurants */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Featured Restaurants</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/food">See All <ChevronRight className="w-4 h-4 ml-1" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredRestaurants.map((restaurant) => (
            <motion.div key={restaurant.name} variants={item}>
              <Card className="border-0 shadow-lg overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300">
                <div className="relative h-40 bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-950/30 dark:to-red-950/30">
                  {restaurant.promo && (
                    <Badge className="absolute top-3 left-3 bg-red-500 text-white z-10">
                      {restaurant.promo}
                    </Badge>
                  )}
                  {restaurant.featured && (
                    <Badge className="absolute top-3 right-3 bg-amber-500 text-white z-10">
                      <Star className="w-3 h-3 mr-1" /> Featured
                    </Badge>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ChefHat className="w-16 h-16 text-orange-300" />
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {restaurant.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      {restaurant.rating}
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Timer className="w-4 h-4" />
                      {restaurant.deliveryTime}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Popular Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2"
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                Popular Right Now
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {popularItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer group"
                >
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-950/30 dark:to-red-950/30 flex items-center justify-center">
                    <UtensilsCrossed className="w-8 h-8 text-orange-400" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold group-hover:text-primary transition-colors">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.restaurant}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span className="text-xs">{item.rating}</span>
                      <span className="text-xs text-muted-foreground">({item.orders} orders)</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{item.price} ETB</p>
                    <Button size="sm" className="mt-1 rounded-lg">Add</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Recent Orders
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentOrders.map((order, index) => (
                <div
                  key={index}
                  className="p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold">{order.restaurant}</p>
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                      {order.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{order.items}</p>
                  <div className="flex items-center justify-between">
                    <p className="font-bold">{order.total} ETB</p>
                    <Button variant="outline" size="sm" className="rounded-lg">
                      Reorder
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full" asChild>
                <Link href="/dashboard/orders">View All Orders</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
