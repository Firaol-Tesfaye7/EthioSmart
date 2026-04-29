"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  CreditCard,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Copy,
  Upload,
  X,
  Bike,
  Percent,
  AlertCircle,
  UtensilsCrossed,
  Coffee,
  Pizza,
  IceCream2,
  Cookie,
  Flame
} from "lucide-react"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { DashboardHeader } from "@/components/dashboard/header"

const bankAccounts = [
  {
    id: "cbe",
    name: "Commercial Bank of Ethiopia",
    logo: "CBE",
    accountNumber: "1000123456789",
    accountName: "EthioSmart Foods PLC",
    color: "from-purple-500 to-indigo-600"
  },
  {
    id: "awash",
    name: "Awash Bank",
    logo: "AWB",
    accountNumber: "01320145678923",
    accountName: "EthioSmart Foods PLC",
    color: "from-orange-500 to-red-500"
  },
  {
    id: "abyssinia",
    name: "Bank of Abyssinia",
    logo: "BOA",
    accountNumber: "90120034567812",
    accountName: "EthioSmart Foods PLC",
    color: "from-green-500 to-emerald-600"
  },
  {
    id: "telebirr",
    name: "Telebirr",
    logo: "TB",
    accountNumber: "0911234567",
    accountName: "EthioSmart Foods",
    color: "from-blue-500 to-cyan-500"
  }
]

const categoryConfig: Record<string, { icon: typeof UtensilsCrossed, gradient: string }> = {
  "Ethiopian": { icon: Flame, gradient: "from-orange-500 to-red-500" },
  "Fast Food": { icon: Pizza, gradient: "from-amber-500 to-orange-500" },
  "Coffee & Drinks": { icon: Coffee, gradient: "from-emerald-500 to-teal-500" },
  "Snacks": { icon: Cookie, gradient: "from-blue-500 to-indigo-600" },
  "Desserts": { icon: IceCream2, gradient: "from-pink-500 to-rose-500" },
}

export default function CartPage() {
  const { items: cart, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart()

  const [promoCode, setPromoCode] = useState("")
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoDiscount, setPromoDiscount] = useState(0)

  // Payment flow states
  const [showPayment, setShowPayment] = useState(false)
  const [paymentStep, setPaymentStep] = useState(1)
  const [selectedBank, setSelectedBank] = useState<typeof bankAccounts[0] | null>(null)
  const [transactionNumber, setTransactionNumber] = useState("")
  const [screenshot, setScreenshot] = useState<string | null>(null)
  const [phoneNumber, setPhoneNumber] = useState("")
  const [deliveryAddress, setDeliveryAddress] = useState("")
  const [specialInstructions, setSpecialInstructions] = useState("")
  const [copied, setCopied] = useState(false)

  const handleQuantityChange = (id: string, change: number) => {
    const item = cart.find(i => i.id === id)
    if (item) {
      updateQuantity(id, item.quantity + change)
    }
  }

  const applyPromo = () => {
    if (promoCode.toLowerCase() === "ethio20") {
      setPromoApplied(true)
      setPromoDiscount(20)
    }
  }

  const deliveryFee = 50
  const discount = promoApplied ? Math.round(totalPrice * (promoDiscount / 100)) : 0
  const total = totalPrice + deliveryFee - discount

  const copyAccountNumber = (number: string) => {
    navigator.clipboard.writeText(number)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setScreenshot(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePlaceOrder = () => {
    setShowPayment(true)
    setPaymentStep(1)
  }

  const handleConfirmPayment = () => {
    if (transactionNumber && phoneNumber && deliveryAddress) {
      setPaymentStep(3)
    }
  }

  const resetPayment = () => {
    setShowPayment(false)
    setPaymentStep(1)
    setSelectedBank(null)
    setTransactionNumber("")
    setScreenshot(null)
    setPhoneNumber("")
    setDeliveryAddress("")
    setSpecialInstructions("")
    clearCart()
  }

  const getCategoryConfig = (category: string) => {
    return categoryConfig[category] || { icon: UtensilsCrossed, gradient: "from-primary to-accent" }
  }

  if (cart.length === 0 && !showPayment) {
    return (
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <DashboardHeader 
          title="My Cart" 
          subtitle="Your food order"
        />
        <div className="flex-1 flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <ShoppingCart className="w-16 h-16 text-primary/50" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">
              Add some delicious food to get started
            </p>
            <Link href="/dashboard/food">
              <Button className="bg-gradient-to-r from-primary to-accent rounded-xl">
                Browse Food
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <DashboardHeader 
        title="My Cart" 
        subtitle={`${totalItems} item${totalItems !== 1 ? 's' : ''} in cart`}
      />

      <div className="flex-1 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <div className="flex items-center gap-4 mb-6">
            <Link href="/dashboard/food">
              <Button variant="ghost" size="icon" className="rounded-xl">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <span className="text-muted-foreground">Continue shopping</span>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {cart.map((item, index) => {
                  const config = getCategoryConfig(item.category)
                  const ItemIcon = config.icon
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="overflow-hidden border-0 shadow-lg">
                        <CardContent className="p-4">
                          <div className="flex gap-4">
                            <div className={`relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br ${config.gradient} flex items-center justify-center`}>
                              <ItemIcon className="w-12 h-12 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h3 className="font-semibold truncate">{item.name}</h3>
                                  <p className="text-sm text-muted-foreground">{item.restaurant}</p>
                                  <Badge variant="secondary" className="mt-1 text-xs">{item.category}</Badge>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                  onClick={() => removeItem(item.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                              <div className="flex items-center justify-between mt-3">
                                <span className="text-lg font-bold text-primary">
                                  {item.price} ETB
                                </span>
                                <div className="flex items-center gap-2 bg-muted rounded-xl p-1">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 rounded-lg"
                                    onClick={() => handleQuantityChange(item.id, -1)}
                                  >
                                    <Minus className="w-4 h-4" />
                                  </Button>
                                  <span className="w-8 text-center font-semibold">
                                    {item.quantity}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 rounded-lg"
                                    onClick={() => handleQuantityChange(item.id, 1)}
                                  >
                                    <Plus className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </AnimatePresence>

              {/* Promo Code */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Percent className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Promo Code</span>
                  </div>
                  {promoApplied ? (
                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950 rounded-xl">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <span className="text-green-700 dark:text-green-400 font-medium">
                          ETHIO20 applied - {promoDiscount}% off
                        </span>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => { setPromoApplied(false); setPromoCode("") }}
                      >
                        Remove
                      </Button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="rounded-xl"
                      />
                      <Button 
                        variant="outline" 
                        className="rounded-xl px-6"
                        onClick={applyPromo}
                      >
                        Apply
                      </Button>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">
                    Try "ETHIO20" for 20% off your first order
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-xl sticky top-6">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4">Order Summary</h3>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal ({totalItems} items)</span>
                      <span>{totalPrice} ETB</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Bike className="w-4 h-4" />
                        Delivery Fee
                      </span>
                      <span>{deliveryFee} ETB</span>
                    </div>
                    {promoApplied && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount ({promoDiscount}%)</span>
                        <span>-{discount} ETB</span>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary">{total} ETB</span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>Estimated delivery: 25-35 min</span>
                    </div>
                  </div>

                  <Button 
                    className="w-full mt-6 bg-gradient-to-r from-primary to-accent rounded-xl h-12 text-base font-semibold"
                    onClick={handlePlaceOrder}
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Place Order - {total} ETB
                  </Button>

                  <p className="text-xs text-center text-muted-foreground mt-4">
                    By placing this order, you agree to our Terms of Service
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Dialog */}
      <Dialog open={showPayment} onOpenChange={setShowPayment}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {paymentStep === 1 && (
                <>
                  <CreditCard className="w-5 h-5 text-primary" />
                  Select Payment Method
                </>
              )}
              {paymentStep === 2 && (
                <>
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Confirm Payment
                </>
              )}
              {paymentStep === 3 && (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Order Placed Successfully
                </>
              )}
            </DialogTitle>
          </DialogHeader>

          {/* Step 1: Select Bank */}
          {paymentStep === 1 && (
            <div className="space-y-4 mt-4">
              <p className="text-sm text-muted-foreground">
                Select your preferred payment method to continue
              </p>
              <div className="grid gap-3">
                {bankAccounts.map((bank) => (
                  <motion.button
                    key={bank.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedBank(bank)
                      setPaymentStep(2)
                    }}
                    className="flex items-center gap-4 p-4 rounded-2xl border-2 border-border hover:border-primary transition-all text-left"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${bank.color} flex items-center justify-center text-white font-bold text-sm`}>
                      {bank.logo}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{bank.name}</p>
                      <p className="text-sm text-muted-foreground">{bank.accountNumber}</p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Confirm Payment */}
          {paymentStep === 2 && selectedBank && (
            <div className="space-y-5 mt-4">
              {/* Back Button */}
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setPaymentStep(1)}
                className="mb-2"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to payment methods
              </Button>

              {/* Bank Details */}
              <Card className="border-2 border-primary/20 bg-primary/5">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedBank.color} flex items-center justify-center text-white font-bold text-sm`}>
                      {selectedBank.logo}
                    </div>
                    <div>
                      <p className="font-semibold">{selectedBank.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedBank.accountName}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-background rounded-xl">
                      <div>
                        <p className="text-xs text-muted-foreground">Account Number</p>
                        <p className="font-mono font-bold text-lg">{selectedBank.accountNumber}</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => copyAccountNumber(selectedBank.accountNumber)}
                        className="rounded-xl"
                      >
                        {copied ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                      </Button>
                    </div>
                    <div className="flex justify-between p-3 bg-background rounded-xl">
                      <span className="text-muted-foreground">Amount to Pay</span>
                      <span className="font-bold text-primary text-lg">{total} ETB</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Transaction Number */}
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-1">
                  Transaction/Reference Number
                  <span className="text-destructive">*</span>
                </label>
                <Input
                  placeholder="Enter your transaction number"
                  value={transactionNumber}
                  onChange={(e) => setTransactionNumber(e.target.value)}
                  className="rounded-xl"
                />
              </div>

              {/* Screenshot Upload */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Payment Screenshot <span className="text-muted-foreground">(Optional)</span>
                </label>
                {screenshot ? (
                  <div className="relative">
                    <img 
                      src={screenshot} 
                      alt="Payment screenshot" 
                      className="w-full h-40 object-cover rounded-xl"
                    />
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2 rounded-full h-8 w-8"
                      onClick={() => setScreenshot(null)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary transition-colors">
                    <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                    <span className="text-sm text-muted-foreground">Click to upload screenshot</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleFileUpload}
                    />
                  </label>
                )}
              </div>

              {/* Delivery Details */}
              <div className="space-y-4">
                <h4 className="font-semibold">Delivery Details</h4>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    Phone Number
                    <span className="text-destructive">*</span>
                  </label>
                  <Input
                    placeholder="e.g., 0911234567"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    Delivery Address
                    <span className="text-destructive">*</span>
                  </label>
                  <Input
                    placeholder="e.g., Dorm Building A, Room 205"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Special Instructions</label>
                  <Textarea
                    placeholder="Any special requests or delivery instructions..."
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="rounded-xl resize-none"
                    rows={2}
                  />
                </div>
              </div>

              <Button 
                className="w-full bg-gradient-to-r from-primary to-accent rounded-xl h-12"
                onClick={handleConfirmPayment}
                disabled={!transactionNumber || !phoneNumber || !deliveryAddress}
              >
                Confirm Payment
              </Button>
            </div>
          )}

          {/* Step 3: Success */}
          {paymentStep === 3 && (
            <div className="text-center py-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center"
              >
                <CheckCircle2 className="w-10 h-10 text-white" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">Order Placed!</h3>
              <p className="text-muted-foreground mb-6">
                Your order has been received and is being prepared.
              </p>
              <div className="p-4 bg-muted rounded-2xl mb-6">
                <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                <p className="text-2xl font-bold text-primary">25-35 minutes</p>
              </div>
              <Button 
                className="w-full bg-gradient-to-r from-primary to-accent rounded-xl"
                onClick={resetPayment}
              >
                Done
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
