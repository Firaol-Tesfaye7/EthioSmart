"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  GraduationCap, 
  Calculator, 
  Calendar, 
  Bell,
  UtensilsCrossed,
  ShoppingCart,
  Truck,
  Briefcase,
  Users,
  Star,
  Bot,
  MessageSquare,
  Lightbulb,
  Zap,
  Shield,
  CheckCircle2,
  ArrowRight
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const features = [
  {
    id: "education",
    title: "Smart Education Hub",
    subtitle: "Academic Excellence",
    description: "Manage your entire academic journey with intelligent tools designed to help you succeed and reach your full potential.",
    icon: GraduationCap,
    gradient: "from-blue-500 to-indigo-600",
    lightGradient: "from-blue-500/10 to-indigo-600/10",
    items: [
      { icon: Calculator, label: "GPA Calculator", description: "Track grades and predict your academic standing" },
      { icon: Calendar, label: "Smart Timetable", description: "AI-organized schedule with conflict detection" },
      { icon: Bell, label: "Smart Alerts", description: "Never miss deadlines or important updates" },
    ],
  },
  {
    id: "food",
    title: "Campus Food Delivery",
    subtitle: "Delicious & Fast",
    description: "Order from your favorite campus restaurants and local eateries with lightning-fast delivery right to your dorm.",
    icon: UtensilsCrossed,
    gradient: "from-orange-500 to-red-500",
    lightGradient: "from-orange-500/10 to-red-500/10",
    items: [
      { icon: UtensilsCrossed, label: "100+ Restaurants", description: "Wide variety of local and campus eateries" },
      { icon: ShoppingCart, label: "Easy Ordering", description: "One-click checkout with saved preferences" },
      { icon: Truck, label: "Live Tracking", description: "Real-time delivery updates to your door" },
    ],
  },
  {
    id: "marketplace",
    title: "Student Marketplace",
    subtitle: "Connect & Trade",
    description: "A trusted community where students buy, sell, and offer services to each other with verified profiles.",
    icon: Briefcase,
    gradient: "from-emerald-500 to-teal-500",
    lightGradient: "from-emerald-500/10 to-teal-500/10",
    items: [
      { icon: Users, label: "Peer Services", description: "Find tutors, designers, and skilled students" },
      { icon: Briefcase, label: "Job Board", description: "Part-time jobs and internship opportunities" },
      { icon: Star, label: "Verified Reviews", description: "Trust ratings from real student experiences" },
    ],
  },
  {
    id: "ai",
    title: "AI Study Assistant",
    subtitle: "Learn Smarter",
    description: "Your personal AI tutor that understands your courses and learning style to help you master any subject.",
    icon: Bot,
    gradient: "from-primary to-accent",
    lightGradient: "from-primary/10 to-accent/10",
    items: [
      { icon: MessageSquare, label: "24/7 Chat Support", description: "Get instant answers to any academic question" },
      { icon: Lightbulb, label: "Personalized Tips", description: "AI-curated study strategies for you" },
      { icon: Zap, label: "Quick Summaries", description: "Condense lectures into key takeaways" },
    ],
  },
]

const stats = [
  { value: "10K+", label: "Active Students", icon: Users },
  { value: "50+", label: "Universities", icon: GraduationCap },
  { value: "500+", label: "Restaurants", icon: UtensilsCrossed },
  { value: "98%", label: "Satisfaction", icon: Star },
]

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const isReversed = index % 2 === 1

  return (
    <motion.div
      ref={ref}
      id={feature.id}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}
    >
      {/* Content */}
      <div className="flex-1 space-y-8">
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r ${feature.lightGradient} border border-border/50`}
          >
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center`}>
              <feature.icon className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-foreground">{feature.subtitle}</span>
          </motion.div>
          
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            {feature.title}
          </h3>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
            {feature.description}
          </p>
        </div>

        <div className="space-y-4">
          {feature.items.map((item, itemIndex) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: isReversed ? 30 : -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + itemIndex * 0.1 }}
              className="group flex items-start gap-4 p-4 rounded-2xl bg-card/50 border border-border/50 hover:bg-card hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground text-lg group-hover:text-primary transition-colors">
                  {item.label}
                </h4>
                <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
              </div>
              <CheckCircle2 className="w-5 h-5 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Link href="/register">
            <Button 
              size="lg"
              className={`bg-gradient-to-r ${feature.gradient} hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 font-semibold group`}
            >
              Get Started
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Visual Card */}
      <div className="flex-1 w-full max-w-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: isReversed ? -3 : 3 }}
          animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          {/* Glow effect */}
          <div className={`absolute -inset-4 bg-gradient-to-br ${feature.gradient} opacity-20 blur-3xl rounded-3xl`} />
          
          {/* Card container */}
          <div className={`relative rounded-3xl bg-gradient-to-br ${feature.gradient} p-[2px] shadow-2xl`}>
            <div className="bg-card rounded-[22px] p-8 min-h-[380px]">
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{feature.title}</h4>
                  <p className="text-xs text-muted-foreground">EthioSmart Platform</p>
                </div>
              </div>

              {/* Feature preview cards */}
              <div className="space-y-3">
                {feature.items.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  >
                    <Card className="border-border/50 hover:border-primary/30 transition-colors bg-muted/30">
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-md`}>
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm text-foreground">{item.label}</p>
                          <p className="text-xs text-muted-foreground">{item.description.slice(0, 30)}...</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Bottom decoration */}
              <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className={`w-8 h-8 rounded-full bg-gradient-to-br ${feature.gradient} border-2 border-card flex items-center justify-center`}>
                      <span className="text-[10px] text-white font-bold">{String.fromCharCode(65 + i)}</span>
                    </div>
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">+2.5k users this week</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function Features() {
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true })

  return (
    <section id="features" className="py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-muted/30" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Powerful Features</span>
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Everything You Need
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              In One Place
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From managing your courses to ordering food, EthioSmart has all the tools 
            you need to thrive as a student.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-32"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={statsInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group"
            >
              <Card className="relative overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Feature sections */}
        <div className="space-y-40">
          {features.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>

        {/* Trust section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-40 text-center"
        >
          <Card className="max-w-4xl mx-auto border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 overflow-hidden">
            <CardContent className="p-12 relative">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(var(--primary),0.1),transparent_50%)]" />
              
              <div className="relative">
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-5 py-2.5 mb-6">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="text-sm font-semibold text-primary">Trusted Nationwide</span>
                </div>
                
                <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                  Join Thousands of Students
                  <br />
                  Already Using EthioSmart
                </h3>
                <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
                  Our platform is designed with students in mind, ensuring security, reliability, 
                  and an exceptional user experience.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/register">
                    <Button size="lg" className="bg-gradient-to-r from-primary to-accent font-semibold px-8">
                      Get Started Free
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button size="lg" variant="outline" className="font-semibold px-8">
                      Sign In
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
