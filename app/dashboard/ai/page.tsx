"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Bot, Send, User, Sparkles, BookOpen, Lightbulb, Calculator, HelpCircle, 
  Zap, Brain, FileText, Code, Paperclip, Mic, ImageIcon, MoreHorizontal,
  Copy, ThumbsUp, ThumbsDown, RefreshCw, ChevronDown
} from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const suggestions = [
  { icon: BookOpen, text: "Explain Data Structures concepts", color: "from-blue-500 to-indigo-600" },
  { icon: Calculator, text: "Help me solve this math problem", color: "from-emerald-500 to-teal-500" },
  { icon: Lightbulb, text: "Give me study tips for exams", color: "from-amber-500 to-orange-500" },
  { icon: HelpCircle, text: "What are the key topics in CS301?", color: "from-primary to-accent" },
]

const quickActions = [
  { icon: FileText, label: "Summarize Notes", color: "from-blue-500 to-indigo-600" },
  { icon: Code, label: "Debug Code", color: "from-emerald-500 to-teal-500" },
  { icon: Brain, label: "Quiz Me", color: "from-amber-500 to-orange-500" },
  { icon: Zap, label: "Quick Answer", color: "from-primary to-accent" },
]

const aiModes = [
  { id: "study", label: "Study Assistant", icon: BookOpen },
  { id: "code", label: "Code Helper", icon: Code },
  { id: "math", label: "Math Solver", icon: Calculator },
  { id: "creative", label: "Creative Writing", icon: Lightbulb },
]

const sampleResponses: Record<string, string> = {
  "default": "Hello! I'm your **AI Study Assistant** powered by advanced language models. I can help you with:\n\n- Explaining complex concepts from your courses\n- Solving math and programming problems\n- Providing study tips and strategies\n- Answering questions about your curriculum\n- Summarizing notes and materials\n- Creating practice quizzes\n\nHow can I assist you today?",
  "data structures": "**Data Structures** are ways to organize and store data efficiently. Here are the key concepts:\n\n**1. Arrays** - Fixed-size sequential collection of elements\n**2. Linked Lists** - Dynamic collection with nodes pointing to next elements\n**3. Stacks** - LIFO (Last In, First Out) structure\n**4. Queues** - FIFO (First In, First Out) structure\n**5. Trees** - Hierarchical structure with root and child nodes\n**6. Graphs** - Collection of nodes connected by edges\n\nWould you like me to explain any of these in more detail?",
  "study tips": "Here are some **effective study tips** for your exams:\n\n**1. Active Recall** - Test yourself regularly instead of just re-reading\n**2. Spaced Repetition** - Review material at increasing intervals\n**3. Pomodoro Technique** - Study for 25 mins, break for 5 mins\n**4. Mind Mapping** - Create visual connections between concepts\n**5. Teach Others** - Explaining concepts reinforces your understanding\n**6. Sleep Well** - Memory consolidation happens during sleep\n\nWhich technique would you like to learn more about?",
  "math": "I'd be happy to help you with **math**! Please share the specific problem you're working on, and I'll guide you through the solution step by step.\n\nI can help with:\n- Calculus (derivatives, integrals)\n- Linear Algebra (matrices, vectors)\n- Discrete Mathematics\n- Probability and Statistics\n- And more!\n\nWhat problem are you trying to solve?",
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [selectedMode, setSelectedMode] = useState(aiModes[0])
  const scrollRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }, [input])

  const getResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()
    if (lowerMessage.includes("data structure")) {
      return sampleResponses["data structures"]
    } else if (lowerMessage.includes("study") || lowerMessage.includes("tip") || lowerMessage.includes("exam")) {
      return sampleResponses["study tips"]
    } else if (lowerMessage.includes("math") || lowerMessage.includes("solve") || lowerMessage.includes("calculate")) {
      return sampleResponses["math"]
    } else {
      return `That's a great question about **"${userMessage}"**!\n\nLet me help you understand this better. In the context of your courses, this topic relates to several key concepts we've covered.\n\nHere are some points to consider:\n\n1. **Definition** - Start by understanding the core definition\n2. **Applications** - See how it applies in real-world scenarios\n3. **Related Concepts** - Connect it to what you already know\n\nWould you like me to elaborate on any specific aspect?`
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: getResponse(userMessage.content),
      timestamp: new Date(),
    }

    setIsTyping(false)
    setMessages((prev) => [...prev, assistantMessage])
  }

  const handleSuggestion = (text: string) => {
    setInput(text)
    textareaRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const hasMessages = messages.length > 0

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <DashboardHeader 
        title="AI Study Assistant" 
        subtitle="Get instant help with your studies"
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 overflow-hidden relative">
          {!hasMessages ? (
            /* Welcome Screen */
            <div className="h-full flex flex-col items-center justify-center p-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center max-w-2xl"
              >
                {/* Animated Bot Icon */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="relative mx-auto mb-8"
                >
                  <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/30">
                    <Bot className="w-12 h-12 text-white" />
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 flex items-center justify-center"
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                  </motion.div>
                </motion.div>

                <h1 className="text-3xl font-bold text-foreground mb-3">
                  How can I help you today?
                </h1>
                <p className="text-muted-foreground mb-8 text-lg">
                  Ask me anything about your courses, assignments, or study topics
                </p>

                {/* Quick Actions Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {quickActions.map((action, index) => (
                    <motion.button
                      key={action.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSuggestion(action.label)}
                      className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 group text-left"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                        <action.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-foreground block">{action.label}</span>
                        <span className="text-xs text-muted-foreground">Click to try</span>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Suggestion Pills */}
                <div className="flex flex-wrap justify-center gap-3">
                  {suggestions.map((suggestion, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 border-border/50 hover:border-primary/50 hover:bg-primary/5 rounded-full h-11 px-5"
                        onClick={() => handleSuggestion(suggestion.text)}
                      >
                        <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${suggestion.color} flex items-center justify-center`}>
                          <suggestion.icon className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm">{suggestion.text}</span>
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          ) : (
            /* Messages List */
            <ScrollArea ref={scrollRef} className="h-full">
              <div className="p-6 space-y-6 max-w-4xl mx-auto pb-4">
                <AnimatePresence initial={false}>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className={`flex items-start gap-4 ${
                        message.role === "user" ? "flex-row-reverse" : ""
                      }`}
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className={`flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg ${
                          message.role === "user"
                            ? "bg-gradient-to-br from-blue-500 to-indigo-600"
                            : "bg-gradient-to-br from-primary to-accent"
                        }`}
                      >
                        {message.role === "user" ? (
                          <User className="w-5 h-5 text-white" />
                        ) : (
                          <Bot className="w-5 h-5 text-white" />
                        )}
                      </motion.div>
                      <div
                        className={`flex-1 max-w-[85%] ${
                          message.role === "user" ? "text-right" : ""
                        }`}
                      >
                        <div
                          className={`inline-block p-5 rounded-3xl ${
                            message.role === "user"
                              ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-tr-lg"
                              : "bg-card border border-border/50 shadow-sm rounded-tl-lg"
                          }`}
                        >
                          <div className="whitespace-pre-wrap text-sm leading-relaxed">
                            {message.content.split(/(\*\*.*?\*\*)/).map((part, i) => {
                              if (part.startsWith("**") && part.endsWith("**")) {
                                return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>
                              }
                              return part
                            })}
                          </div>
                        </div>
                        
                        {/* Message Actions */}
                        <div className={`flex items-center gap-2 mt-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                          <span className="text-xs text-muted-foreground">
                            {message.timestamp.toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                          {message.role === "assistant" && (
                            <div className="flex items-center gap-1 ml-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 rounded-lg hover:bg-muted"
                                onClick={() => copyToClipboard(message.content)}
                              >
                                <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 rounded-lg hover:bg-muted"
                              >
                                <ThumbsUp className="w-3.5 h-3.5 text-muted-foreground" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 rounded-lg hover:bg-muted"
                              >
                                <ThumbsDown className="w-3.5 h-3.5 text-muted-foreground" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 rounded-lg hover:bg-muted"
                              >
                                <RefreshCw className="w-3.5 h-3.5 text-muted-foreground" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Typing indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div className="bg-card border border-border/50 p-5 rounded-3xl rounded-tl-lg shadow-sm">
                      <div className="flex items-center gap-2">
                        <motion.div
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                          className="w-2.5 h-2.5 bg-primary rounded-full"
                        />
                        <motion.div
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                          className="w-2.5 h-2.5 bg-primary/70 rounded-full"
                        />
                        <motion.div
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                          className="w-2.5 h-2.5 bg-primary/40 rounded-full"
                        />
                        <span className="text-xs text-muted-foreground ml-2">AI is thinking...</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </ScrollArea>
          )}
        </div>

        {/* Input Area - Always visible at bottom */}
        <div className="border-t border-border/50 bg-background/80 backdrop-blur-xl p-4">
          <div className="max-w-4xl mx-auto">
            {/* Mode Selector */}
            <div className="flex items-center gap-2 mb-3">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 rounded-xl h-9">
                    <selectedMode.icon className="w-4 h-4" />
                    {selectedMode.label}
                    <ChevronDown className="w-3 h-3 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="rounded-xl">
                  {aiModes.map((mode) => (
                    <DropdownMenuItem
                      key={mode.id}
                      onClick={() => setSelectedMode(mode)}
                      className="gap-2 rounded-lg"
                    >
                      <mode.icon className="w-4 h-4" />
                      {mode.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Badge variant="secondary" className="text-xs">
                <Sparkles className="w-3 h-3 mr-1" />
                Powered by AI
              </Badge>
            </div>

            {/* Main Input Box */}
            <div className="relative">
              <Card className="border-2 border-border/50 focus-within:border-primary/50 focus-within:shadow-lg focus-within:shadow-primary/10 transition-all duration-300 rounded-2xl overflow-hidden">
                <CardContent className="p-0">
                  <Textarea
                    ref={textareaRef}
                    placeholder="Type your question here... (Press Enter to send, Shift+Enter for new line)"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="min-h-[60px] max-h-[200px] resize-none border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-base p-4 pb-14"
                    rows={1}
                  />
                  
                  {/* Bottom toolbar inside input */}
                  <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-3 bg-muted/30">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 rounded-xl hover:bg-background"
                        title="Attach file"
                      >
                        <Paperclip className="w-4 h-4 text-muted-foreground" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 rounded-xl hover:bg-background"
                        title="Upload image"
                      >
                        <ImageIcon className="w-4 h-4 text-muted-foreground" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 rounded-xl hover:bg-background"
                        title="Voice input"
                      >
                        <Mic className="w-4 h-4 text-muted-foreground" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {input.length}/4000
                      </span>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          onClick={handleSend}
                          disabled={!input.trim() || isTyping}
                          className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/25 h-10 px-5 rounded-xl gap-2"
                        >
                          <Send className="w-4 h-4" />
                          Send
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <p className="text-xs text-center text-muted-foreground mt-3">
              EthioSmart AI can make mistakes. Consider checking important information.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
