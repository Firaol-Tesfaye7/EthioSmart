"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  CreditCard, 
  HelpCircle,
  Camera,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  Save,
  Eye,
  EyeOff,
  Moon,
  Sun,
  Monitor,
  Check,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const settingsTabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: Shield },
  { id: "language", label: "Language", icon: Globe },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "help", label: "Help", icon: HelpCircle },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")
  const [showPassword, setShowPassword] = useState(false)
  const [theme, setTheme] = useState("system")
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account settings and preferences</p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:w-64 flex-shrink-0"
        >
          <Card className="border-border/50 shadow-lg">
            <CardContent className="p-2">
              <nav className="space-y-1">
                {settingsTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all",
                      activeTab === tab.id
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                    {activeTab === tab.id && (
                      <ChevronRight className="w-4 h-4 ml-auto" />
                    )}
                  </button>
                ))}
              </nav>
            </CardContent>
          </Card>
        </motion.div>

        {/* Content Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1"
        >
          {/* Profile Settings */}
          {activeTab === "profile" && (
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Update your personal details and profile picture</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Avatar Section */}
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <Avatar className="w-24 h-24 border-4 border-primary/20">
                      <AvatarImage src="/avatar.jpg" />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground text-2xl font-bold">
                        AB
                      </AvatarFallback>
                    </Avatar>
                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                      <Camera className="w-4 h-4 text-primary-foreground" />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Profile Photo</h3>
                    <p className="text-sm text-muted-foreground mb-3">JPG, PNG or GIF. Max size 2MB</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Upload New</Button>
                      <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">Remove</Button>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="Abebe" className="h-11" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Kebede" className="h-11" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input id="email" type="email" defaultValue="abebe@aau.edu.et" className="h-11 pl-11" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input id="phone" type="tel" defaultValue="+251 912 345 678" className="h-11 pl-11" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input id="dob" type="date" defaultValue="2002-03-15" className="h-11 pl-11" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input id="location" defaultValue="Addis Ababa, Ethiopia" className="h-11 pl-11" />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Academic Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    Academic Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="university">University</Label>
                      <Select defaultValue="aau">
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select university" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="aau">Addis Ababa University</SelectItem>
                          <SelectItem value="ju">Jimma University</SelectItem>
                          <SelectItem value="bu">Bahir Dar University</SelectItem>
                          <SelectItem value="hu">Haramaya University</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Select defaultValue="cs">
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cs">Computer Science</SelectItem>
                          <SelectItem value="ee">Electrical Engineering</SelectItem>
                          <SelectItem value="me">Mechanical Engineering</SelectItem>
                          <SelectItem value="ce">Civil Engineering</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="year">Year</Label>
                      <Select defaultValue="3">
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1st Year</SelectItem>
                          <SelectItem value="2">2nd Year</SelectItem>
                          <SelectItem value="3">3rd Year</SelectItem>
                          <SelectItem value="4">4th Year</SelectItem>
                          <SelectItem value="5">5th Year</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="studentId">Student ID</Label>
                      <Input id="studentId" defaultValue="UGR/12345/14" className="h-11" />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Bio */}
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea 
                    id="bio" 
                    placeholder="Tell us about yourself..."
                    defaultValue="Computer Science student passionate about AI and software development. Always eager to learn new technologies."
                    className="min-h-[100px] resize-none"
                  />
                  <p className="text-xs text-muted-foreground">Brief description for your profile. Max 200 characters.</p>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleSave} className="bg-gradient-to-r from-primary to-accent hover:shadow-lg">
                    {saved ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Saved!
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Notifications Settings */}
          {activeTab === "notifications" && (
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose how you want to be notified</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { title: "Email Notifications", description: "Receive email updates about your account", key: "email" },
                  { title: "Push Notifications", description: "Receive push notifications on your device", key: "push" },
                  { title: "Assignment Reminders", description: "Get reminded about upcoming assignments", key: "assignments" },
                  { title: "Grade Updates", description: "Be notified when new grades are posted", key: "grades" },
                  { title: "Course Announcements", description: "Receive announcements from your courses", key: "announcements" },
                  { title: "Marketplace Activity", description: "Get notified about your marketplace listings", key: "marketplace" },
                  { title: "Food Order Updates", description: "Track your food order status", key: "food" },
                  { title: "AI Assistant Tips", description: "Receive tips to improve your learning", key: "ai" },
                ].map((item, i) => (
                  <div key={item.key} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
                    <div>
                      <h4 className="font-medium">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch defaultChecked={i < 5} />
                  </div>
                ))}
                <div className="flex justify-end pt-4">
                  <Button onClick={handleSave} className="bg-gradient-to-r from-primary to-accent">
                    {saved ? "Saved!" : "Save Preferences"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Appearance Settings */}
          {activeTab === "appearance" && (
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle>Appearance Settings</CardTitle>
                <CardDescription>Customize how EthioSmart looks for you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Theme Selection */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Theme</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { id: "light", label: "Light", icon: Sun },
                      { id: "dark", label: "Dark", icon: Moon },
                      { id: "system", label: "System", icon: Monitor },
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTheme(t.id)}
                        className={cn(
                          "flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all",
                          theme === t.id
                            ? "border-primary bg-primary/5 shadow-lg"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center",
                          theme === t.id ? "bg-primary text-primary-foreground" : "bg-muted"
                        )}>
                          <t.icon className="w-6 h-6" />
                        </div>
                        <span className="font-medium">{t.label}</span>
                        {theme === t.id && (
                          <Badge className="bg-primary/20 text-primary">Active</Badge>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Accent Color */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Accent Color</h3>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { color: "bg-blue-500", name: "Blue" },
                      { color: "bg-purple-500", name: "Purple" },
                      { color: "bg-green-500", name: "Green" },
                      { color: "bg-orange-500", name: "Orange" },
                      { color: "bg-pink-500", name: "Pink" },
                      { color: "bg-teal-500", name: "Teal" },
                    ].map((c) => (
                      <button
                        key={c.name}
                        className={cn(
                          "w-12 h-12 rounded-xl transition-transform hover:scale-110",
                          c.color,
                          c.name === "Blue" && "ring-2 ring-offset-2 ring-blue-500"
                        )}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Font Size */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Font Size</h3>
                  <Select defaultValue="medium">
                    <SelectTrigger className="w-48 h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium (Default)</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-end pt-4">
                  <Button onClick={handleSave} className="bg-gradient-to-r from-primary to-accent">
                    {saved ? "Saved!" : "Save Preferences"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Security Settings */}
          {activeTab === "security" && (
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>Manage your password and security options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Change Password */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Change Password</h3>
                  <div className="space-y-4 max-w-md">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <div className="relative">
                        <Input 
                          id="currentPassword" 
                          type={showPassword ? "text" : "password"} 
                          className="h-11 pr-11" 
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input id="newPassword" type="password" className="h-11" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm New Password</Label>
                      <Input id="confirmPassword" type="password" className="h-11" />
                    </div>
                    <Button className="bg-gradient-to-r from-primary to-accent">
                      Update Password
                    </Button>
                  </div>
                </div>

                <Separator />

                {/* Two-Factor Auth */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">Two-Factor Authentication</h3>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                  </div>
                  <Switch />
                </div>

                <Separator />

                {/* Active Sessions */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Active Sessions</h3>
                  <div className="space-y-4">
                    {[
                      { device: "MacBook Pro", location: "Addis Ababa, Ethiopia", current: true },
                      { device: "iPhone 14", location: "Addis Ababa, Ethiopia", current: false },
                    ].map((session, i) => (
                      <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{session.device}</span>
                            {session.current && (
                              <Badge className="bg-green-500/20 text-green-600">Current</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{session.location}</p>
                        </div>
                        {!session.current && (
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                            Revoke
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Language Settings */}
          {activeTab === "language" && (
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle>Language & Region</CardTitle>
                <CardDescription>Set your preferred language and regional settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Display Language</Label>
                  <Select defaultValue="en">
                    <SelectTrigger className="w-64 h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="am">Amharic</SelectItem>
                      <SelectItem value="or">Oromiffa</SelectItem>
                      <SelectItem value="ti">Tigrinya</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Time Zone</Label>
                  <Select defaultValue="eat">
                    <SelectTrigger className="w-64 h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="eat">East Africa Time (UTC+3)</SelectItem>
                      <SelectItem value="utc">UTC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Date Format</Label>
                  <Select defaultValue="dmy">
                    <SelectTrigger className="w-64 h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end pt-4">
                  <Button onClick={handleSave} className="bg-gradient-to-r from-primary to-accent">
                    {saved ? "Saved!" : "Save Preferences"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Billing Settings */}
          {activeTab === "billing" && (
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle>Billing & Subscription</CardTitle>
                <CardDescription>Manage your subscription and payment methods</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Current Plan */}
                <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <Badge className="bg-primary/20 text-primary mb-2">Current Plan</Badge>
                      <h3 className="text-2xl font-bold">Free Plan</h3>
                      <p className="text-muted-foreground">Basic features for students</p>
                    </div>
                    <Button className="bg-gradient-to-r from-primary to-accent">
                      Upgrade to Pro
                    </Button>
                  </div>
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-primary/20">
                    <div>
                      <p className="text-2xl font-bold">10</p>
                      <p className="text-sm text-muted-foreground">AI queries/day</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">5GB</p>
                      <p className="text-sm text-muted-foreground">Storage</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">Basic</p>
                      <p className="text-sm text-muted-foreground">Support</p>
                    </div>
                  </div>
                </div>

                {/* Payment Methods */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Payment Methods</h3>
                  <p className="text-muted-foreground">No payment methods added yet.</p>
                  <Button variant="outline" className="mt-3">
                    Add Payment Method
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Help Settings */}
          {activeTab === "help" && (
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle>Help & Support</CardTitle>
                <CardDescription>Get help and find answers to your questions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: "FAQs", description: "Find answers to common questions", href: "#" },
                    { title: "Contact Support", description: "Get in touch with our team", href: "#" },
                    { title: "User Guide", description: "Learn how to use EthioSmart", href: "#" },
                    { title: "Report a Bug", description: "Help us improve the platform", href: "#" },
                  ].map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      className="p-4 rounded-xl border border-border/50 hover:border-primary/50 hover:bg-muted/30 transition-all"
                    >
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </a>
                  ))}
                </div>

                <Separator />

                <div>
                  <h3 className="text-lg font-semibold mb-2">App Version</h3>
                  <p className="text-muted-foreground">EthioSmart v1.0.0</p>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  )
}
