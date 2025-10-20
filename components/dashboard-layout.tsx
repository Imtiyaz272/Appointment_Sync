"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CalendarClock, Clock, History, Home, LogOut, Menu, MessageSquare, Settings } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Toaster } from "@/components/ui/toaster"
import NotificationBell from "@/components/notification-bell"
import { motion, AnimatePresence } from "framer-motion"

type UserType = {
  name: string
  email: string
  role: string
  profileImage?: string
}

export default function DashboardLayout({
  children,
  role,
}: {
  children: React.ReactNode
  role: "student" | "faculty"
}) {
  const router = useRouter()
  const [user, setUser] = useState<UserType | null>(null)
  const [mounted, setMounted] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isPageLoading, setIsPageLoading] = useState(true)

  useEffect(() => {
    setMounted(true)

    // Get user from localStorage - only once on mount
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)
      setUser(parsedUser)

      // Redirect if role doesn't match - only once when user is loaded
      if (parsedUser.role !== role) {
        router.push(`/dashboard/${parsedUser.role}`)
      }
    } else {
      // Redirect to login if no user - only once on mount
      router.push("/login")
    }

    // Simulate page loading
    setTimeout(() => {
      setIsPageLoading(false)
    }, 800)
  }, [router, role])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/login")
  }

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  if (!mounted || !user) {
    return null
  }

  const navItems =
    role === "student"
      ? [
          { icon: Home, label: "Dashboard", href: "/dashboard/student" },
          { icon: CalendarClock, label: "Book Appointment", href: "/dashboard/student/book" },
          { icon: Clock, label: "Upcoming", href: "/dashboard/student/upcoming" },
          { icon: History, label: "History", href: "/dashboard/student/history" },
          { icon: MessageSquare, label: "Messages", href: "/dashboard/student/messages" },
          { icon: Settings, label: "Settings", href: "/dashboard/student/settings" },
        ]
      : [
          { icon: Home, label: "Dashboard", href: "/dashboard/faculty" },
          { icon: CalendarClock, label: "Availability", href: "/dashboard/faculty/availability" },
          { icon: Clock, label: "Appointments", href: "/dashboard/faculty/appointments" },
          { icon: History, label: "History", href: "/dashboard/faculty/history" },
          { icon: MessageSquare, label: "Messages", href: "/dashboard/faculty/messages" },
          { icon: Settings, label: "Settings", href: "/dashboard/faculty/settings" },
        ]

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster />

      {/* Page loading animation */}
      <AnimatePresence>
        {isPageLoading && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="flex flex-col items-center"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <motion.div
                className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-4 relative"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <motion.div
                  className="absolute inset-0 rounded-full"
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(59, 130, 246, 0)",
                      "0 0 0 10px rgba(59, 130, 246, 0.3)",
                      "0 0 0 20px rgba(59, 130, 246, 0)",
                    ],
                  }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                />
                <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center">
                  <span className="text-xl font-bold gradient-text">{role === "student" ? "S" : "F"}</span>
                </div>
              </motion.div>
              <motion.p
                className="text-sm text-muted-foreground"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              >
                Loading dashboard...
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.header
        className="border-b border-border sticky top-0 z-10 bg-background/80 backdrop-blur-md"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden hover-scale">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0 border-r border-blue-500/20">
                <div className="flex flex-col h-full">
                  <div className="p-4 border-b border-blue-500/20">
                    <motion.h2
                      className="text-xl font-bold gradient-text"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      AppointSync
                    </motion.h2>
                  </div>
                  <nav className="flex-1 p-4">
                    <ul className="space-y-2">
                      {navItems.map((item, index) => (
                        <motion.li
                          key={item.label}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ x: 5, backgroundColor: "rgba(59, 130, 246, 0.1)" }}
                          whileTap={{ scale: 0.95 }}
                          className="rounded-md overflow-hidden"
                        >
                          <Link
                            href={item.href}
                            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-blue-500/10 transition-colors"
                            onClick={() => setIsSidebarOpen(false)}
                          >
                            <item.icon className="h-4 w-4 text-blue-500" />
                            {item.label}
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
            <Link href={`/dashboard/${role}`} className="text-xl font-bold">
              <motion.span
                className="gradient-text"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                AppointSync
              </motion.span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <NotificationBell />
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Avatar className="border border-blue-500/30 hover:border-blue-500/60 transition-colors">
                {user.profileImage ? (
                  <AvatarImage src={user.profileImage} alt={user.name} />
                ) : (
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                    {user ? getInitials(user.name) : "U"}
                  </AvatarFallback>
                )}
              </Avatar>
              <div className="hidden md:block">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
              </div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="text-red-500 hover:text-red-400 hover:bg-red-500/10"
              >
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Logout</span>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Main content */}
      <div className="flex-1 flex">
        {/* Sidebar (desktop only) */}
        <motion.aside
          className="hidden md:block w-64 border-r border-blue-500/20 p-4 bg-background/50"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <nav>
            <ul className="space-y-2">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.label}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                  whileHover={{
                    x: 5,
                    backgroundColor: "rgba(59, 130, 246, 0.1)",
                    boxShadow: "0 0 10px rgba(59, 130, 246, 0.2)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-md overflow-hidden"
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:text-blue-500 transition-colors"
                  >
                    <item.icon className="h-4 w-4 text-blue-500" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>
        </motion.aside>

        {/* Main content */}
        <motion.main
          className="flex-1 p-4 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: isPageLoading ? 0 : 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          {children}
        </motion.main>
      </div>
    </div>
  )
}

