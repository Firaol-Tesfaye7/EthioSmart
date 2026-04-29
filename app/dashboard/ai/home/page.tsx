"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Brain, 
  MessageSquare, 
  FileText, 
  BookOpen,
  Lightbulb,
  PenTool,
  Languages,
  Calculator,
  Code,
  Sparkles,
  Zap,
  Clock,
  Star,
  ChevronRight,
  Play,
  History,
  Wand2,
  GraduationCap,
  Target,
  Mic
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

const aiTools = [
  {
    title: "Study Assistant",
    description: "Get instant help with any subject, explain concepts, and answer questions",
    icon: MessageSquare,
    href: "/dashboard/ai",
    color: "from-violet-500 to-purple-500",
    popular: true,
    uses: "15.2K"
  },
  {
    title: "Essay Writer",
    description: "Generate well-structured essays, research papers, and assignments",
    icon: PenTool,
    href: "/dashboard/ai?tool=essay",
    color: "from-blue-500 to-cyan-500",
    popular: true,
    uses: "8.5K"
  },
  {
    title: "Summarizer",
    description: "Condense long texts, articles, and lecture notes into key points",
    icon: FileText,
    href: "/dashboard/ai?tool=summarize",
    color: "from-emerald-500 to-teal-500",
    popular: false,
    uses: "6.3K"
  },
  {
    title: "Quiz Generator",
    description: "Create practice quizzes from your study materials",
    icon: Lightbulb,
    href: "/dashboard/ai?tool=quiz",
    color: "from-orange-500 to-amber-500",
    popular: false,
    uses: "4.8K"
  },
  {
    title: "Language Translator",
    description: "Translate between Amharic, English, and other languages",
    icon: Languages,
    href: "/dashboard/ai?tool=translate",
    color: "from-pink-500 to-rose-500",
    popular: false,
    uses: "3.2K"
  },
  {
    title: "Math Solver",
    description: "Solve complex math problems with step-by-step explanations",
    icon: Calculator,
    href: "/dashboard/ai?tool=math",
    color: "from-indigo-500 to-blue-500",
    popular: true,
    uses: "7.1K"
  },
  {
    title: "Code Helper",
    description: "Debug code, explain algorithms, and get programming help",
    icon: Code,
    href: "/dashboard/ai?tool=code",
    color: "from-gray-700 to-gray-900",
    popular: false,
    uses: "5.9K"
  },
  {
    title: "Flashcard Maker",
    description: "Generate flashcards for effective memorization",
    icon: BookOpen,
    href: "/dashboard/ai?tool=flashcards",
    color: "from-red-500 to-orange-500",
    popular: false,
    uses: "2.4K"
  }
]

const recentChats = [
  { title: "Help with Calculus Integration", time: "2 hours ago", tool: "Math Solver" },
  { title: "Data Structures Explanation", time: "Yesterday", tool: "Study Assistant" },
  { title: "Essay on Ethiopian History", time: "2 days ago", tool: "Essay Writer" }
]

const stats = [
  { label: "Questions Answered", value: "50K+", icon: MessageSquare },
  { label: "Essays Generated", value: "12K+", icon: PenTool },
  { label: "Active Users", value: "5K+", icon: Star },
  { label: "Avg Response", value: "2.5s", icon: Zap }
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

export default function AIToolsHomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 p-8 md:p-12 mb-8">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,white)]" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        
        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-20 right-20 hidden lg:block"
        >
          <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
            <Brain className="w-8 h-8 text-white/80" />
          </div>
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-20 right-40 hidden lg:block"
        >
          <div className="p-3 bg-white/10 backdrop-blur-sm rounded-xl">
            <Sparkles className="w-6 h-6 text-white/80" />
          </div>
        </motion.div>
        
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered Learning
            </Badge>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-white mb-3"
          >
            AI Study Tools
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg max-w-xl mb-6"
          >
            Supercharge your learning with AI-powered tools designed specifically for Ethiopian students. Get instant help, generate content, and study smarter.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-3"
          >
            <Button size="lg" className="bg-white text-violet-600 hover:bg-white/90 rounded-xl" asChild>
              <Link href="/dashboard/ai">
                <MessageSquare className="w-4 h-4 mr-2" />
                Start Chatting
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-xl">
              <Play className="w-4 h-4 mr-2" />
              Watch Demo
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

      {/* Quick Start */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <Card className="border-0 shadow-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-2xl">
                  <Mic className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Voice Assistant (Coming Soon)</h3>
                  <p className="text-white/80">Ask questions in Amharic or English using voice</p>
                </div>
              </div>
              <Badge className="bg-white/20 text-white border-0 text-sm px-4 py-2">
                <Clock className="w-4 h-4 mr-2" />
                In Development
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* AI Tools Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">AI Tools</h2>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {aiTools.map((tool) => (
            <motion.div key={tool.title} variants={item}>
              <Link href={tool.href}>
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group h-full">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <tool.icon className="w-6 h-6 text-white" />
                      </div>
                      {tool.popular && (
                        <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300">
                          <Star className="w-3 h-3 mr-1" /> Popular
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {tool.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{tool.uses} uses</span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Conversations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2"
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5 text-primary" />
                Recent Conversations
              </CardTitle>
              <Button variant="ghost" size="sm">View All</Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentChats.map((chat, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-950/30 dark:to-purple-950/30 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-violet-500" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold group-hover:text-primary transition-colors">{chat.title}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Badge variant="secondary" className="text-xs">{chat.tool}</Badge>
                      <span>{chat.time}</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="rounded-lg">
                    Continue
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Usage Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-500" />
                Your Usage
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Daily Limit</span>
                  <span className="text-sm text-muted-foreground">35 / 50 queries</span>
                </div>
                <Progress value={70} className="h-2" />
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-violet-50 dark:bg-violet-950/30">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-violet-500" />
                    <span className="text-sm">Total Chats</span>
                  </div>
                  <span className="font-bold">127</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30">
                  <div className="flex items-center gap-2">
                    <PenTool className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">Essays Written</span>
                  </div>
                  <span className="font-bold">23</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm">Quizzes Created</span>
                  </div>
                  <span className="font-bold">45</span>
                </div>
              </div>

              <Button className="w-full rounded-xl" variant="outline">
                <Wand2 className="w-4 h-4 mr-2" />
                Upgrade to Pro
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Tips Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-6"
      >
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" />
              Pro Tips for Better Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30">
                <h4 className="font-semibold mb-2 text-violet-700 dark:text-violet-300">Be Specific</h4>
                <p className="text-sm text-muted-foreground">The more details you provide, the better the AI can help you</p>
              </div>
              <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30">
                <h4 className="font-semibold mb-2 text-blue-700 dark:text-blue-300">Ask Follow-ups</h4>
                <p className="text-sm text-muted-foreground">Don&apos;t hesitate to ask for clarification or more examples</p>
              </div>
              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30">
                <h4 className="font-semibold mb-2 text-emerald-700 dark:text-emerald-300">Review & Edit</h4>
                <p className="text-sm text-muted-foreground">Always review AI-generated content and add your personal touch</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
