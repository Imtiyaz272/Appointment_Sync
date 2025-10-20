"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { CalendarClock, Users, CheckCircle, Bell, ArrowRight, Shield, Zap, Sparkles, Star } from "lucide-react"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  }

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8 },
    },
  }

  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background">
      {/* Background animated elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <motion.header
        className="border-b border-blue-500/20 py-3 backdrop-blur-sm bg-background/80 sticky top-0 z-50"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="container flex justify-between items-center">
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Zap className="h-5 w-5 text-blue-500" />
            </motion.div>
            <h1 className="text-2xl font-bold gradient-text neon-text">AppointSync</h1>
          </motion.div>
          <div className="flex space-x-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Button
                variant="outline"
                asChild
                size="sm"
                className="border-blue-500/30 hover:border-blue-500 hover:bg-blue-500/10 transition-all"
              >
                <Link href="/login">
                  <motion.span
                    animate={{ color: ["#3b82f6", "#a855f7", "#3b82f6"] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  >
                    Login
                  </motion.span>
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Button asChild size="sm" className="relative overflow-hidden group">
                <Link href="/register">
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500"
                    animate={{
                      background: [
                        "linear-gradient(90deg, #3b82f6 0%, #a855f7 100%)",
                        "linear-gradient(90deg, #a855f7 0%, #3b82f6 100%)",
                        "linear-gradient(90deg, #3b82f6 0%, #a855f7 100%)",
                      ],
                    }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  />
                  <span className="relative z-10">Register</span>
                  <motion.span
                    className="absolute top-0 left-0 w-full h-full bg-white/20"
                    initial={{ x: "-100%" }}
                    animate={{ x: ["100%", "-100%"] }}
                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, repeatDelay: 1 }}
                  />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      <main className="flex-1 container py-8">
        <motion.div
          className="max-w-3xl mx-auto text-center mb-10"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="relative mb-4">
            <motion.div
              className="absolute -inset-1 rounded-lg opacity-50 blur-xl"
              animate={{
                background: [
                  "linear-gradient(90deg, rgba(59, 130, 246, 0.5) 0%, rgba(139, 92, 246, 0.5) 100%)",
                  "linear-gradient(180deg, rgba(59, 130, 246, 0.5) 0%, rgba(139, 92, 246, 0.5) 100%)",
                  "linear-gradient(270deg, rgba(59, 130, 246, 0.5) 0%, rgba(139, 92, 246, 0.5) 100%)",
                  "linear-gradient(0deg, rgba(59, 130, 246, 0.5) 0%, rgba(139, 92, 246, 0.5) 100%)",
                ],
              }}
              transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
            />
            <h2 className="text-4xl md:text-5xl font-bold relative z-10 gradient-text neon-text">
              Streamlined Appointment Scheduling
            </h2>
            <motion.div
              className="absolute -top-2 -right-2 text-blue-500"
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <Sparkles className="h-6 w-6" />
            </motion.div>
          </motion.div>
          <motion.p className="text-muted-foreground text-lg" variants={itemVariants}>
            Connect students and faculty with our intuitive appointment scheduling platform
          </motion.p>

          <motion.div className="mt-8 flex justify-center" variants={itemVariants}>
            <motion.div
              className="relative w-full max-w-2xl h-64 md:h-80"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl blur-3xl"
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                  scale: [0.95, 1.05, 0.95],
                }}
                transition={{
                  duration: 8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-xl overflow-hidden border border-blue-500/30 gradient-border-animated"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-full h-full bg-card/80 backdrop-blur-sm p-6 flex items-center justify-center">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                    <motion.div
                      className="bg-background/40 p-4 rounded-lg border border-blue-500/30 glass-effect"
                      whileHover={{ y: -5, boxShadow: "0 0 15px 5px rgba(59, 130, 246, 0.15)" }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <CalendarClock className="h-8 w-8 text-blue-500 mb-2" />
                      <h3 className="font-medium">Book Appointments</h3>
                      <p className="text-xs text-muted-foreground">Schedule meetings with ease</p>
                    </motion.div>
                    <motion.div
                      className="bg-background/40 p-4 rounded-lg border border-purple-500/30 glass-effect"
                      whileHover={{ y: -5, boxShadow: "0 0 15px 5px rgba(139, 92, 246, 0.15)" }}
                      transition={{ type: "spring", stiffness: 300, delay: 0.05 }}
                    >
                      <Users className="h-8 w-8 text-purple-500 mb-2" />
                      <h3 className="font-medium">Faculty Management</h3>
                      <p className="text-xs text-muted-foreground">Manage availability</p>
                    </motion.div>
                    <motion.div
                      className="bg-background/40 p-4 rounded-lg border border-blue-500/30 glass-effect"
                      whileHover={{ y: -5, boxShadow: "0 0 15px 5px rgba(59, 130, 246, 0.15)" }}
                      transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                    >
                      <Bell className="h-8 w-8 text-blue-500 mb-2" />
                      <h3 className="font-medium">Notifications</h3>
                      <p className="text-xs text-muted-foreground">Stay updated in real-time</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-2 mb-12"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Card className="bg-card/80 backdrop-blur-sm h-full overflow-hidden relative gradient-border-animated">
              <motion.div
                className="absolute inset-0 opacity-10"
                animate={{
                  background: [
                    "linear-gradient(45deg, rgba(59, 130, 246, 0.3) 0%, rgba(59, 130, 246, 0) 70%)",
                    "linear-gradient(45deg, rgba(59, 130, 246, 0) 30%, rgba(59, 130, 246, 0.3) 100%)",
                  ],
                }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
              />
              <CardHeader className="pb-2">
                <CardTitle className="text-blue-500">For Students</CardTitle>
                <CardDescription>Easily book appointments with faculty members</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 relative">
                <motion.div
                  className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
                <div className="flex items-start gap-3">
                  <CalendarClock className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Flexible Scheduling</h3>
                    <p className="text-muted-foreground text-sm">Book appointments at your convenience</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Bell className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Instant Notifications</h3>
                    <p className="text-muted-foreground text-sm">Get updates on appointment status</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Direct Messaging</h3>
                    <p className="text-muted-foreground text-sm">Communicate directly with faculty members</p>
                  </div>
                </div>
                <div className="mt-4">
                  <Button
                    variant="outline"
                    asChild
                    className="w-full justify-start group border-blue-500/30 hover:border-blue-500 hover:bg-blue-500/10 transition-all"
                  >
                    <Link href="/register?role=student">
                      <Zap className="mr-2 h-4 w-4 text-blue-500 group-hover:text-blue-400 group-hover:rotate-12 transition-all" />
                      Register as Student
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Card className="bg-card/80 backdrop-blur-sm h-full overflow-hidden relative gradient-border-animated">
              <motion.div
                className="absolute inset-0 opacity-10"
                animate={{
                  background: [
                    "linear-gradient(45deg, rgba(139, 92, 246, 0.3) 0%, rgba(139, 92, 246, 0) 70%)",
                    "linear-gradient(45deg, rgba(139, 92, 246, 0) 30%, rgba(139, 92, 246, 0.3) 100%)",
                  ],
                }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
              />
              <CardHeader className="pb-2">
                <CardTitle className="text-purple-500">For Faculty</CardTitle>
                <CardDescription>Manage your availability and appointment requests</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 relative">
                <motion.div
                  className="absolute -left-10 -top-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                />
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-purple-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Student Management</h3>
                    <p className="text-muted-foreground text-sm">View and manage student appointments</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Approval System</h3>
                    <p className="text-muted-foreground text-sm">Accept or reject appointment requests</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarClock className="h-5 w-5 text-purple-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Timetable Sharing</h3>
                    <p className="text-muted-foreground text-sm">Share your schedule with students</p>
                  </div>
                </div>
                <div className="mt-4">
                  <Button
                    variant="outline"
                    asChild
                    className="w-full justify-start group border-purple-500/30 hover:border-purple-500 hover:bg-purple-500/10 transition-all"
                  >
                    <Link href="/register?role=faculty">
                      <Zap className="mr-2 h-4 w-4 text-purple-500 group-hover:text-purple-400 group-hover:rotate-12 transition-all" />
                      Register as Faculty
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div
          className="text-center"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
            <Button size="lg" asChild className="relative overflow-hidden group">
              <Link href="/register">
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500"
                  animate={{
                    background: [
                      "linear-gradient(90deg, #3b82f6 0%, #a855f7 100%)",
                      "linear-gradient(90deg, #a855f7 0%, #3b82f6 100%)",
                      "linear-gradient(90deg, #3b82f6 0%, #a855f7 100%)",
                    ],
                  }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                />
                <span className="relative z-10 flex items-center">
                  <Zap className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                  Get Started
                </span>
                <motion.span
                  className="absolute top-0 left-0 w-full h-full bg-white/20"
                  initial={{ x: "-100%" }}
                  animate={{ x: ["100%", "-100%"] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, repeatDelay: 1 }}
                />
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <Card className="bg-card/80 backdrop-blur-sm border-none shadow-lg overflow-hidden gradient-border-animated">
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.05) 0%, transparent 70%)",
                  "radial-gradient(circle at 80% 30%, rgba(139, 92, 246, 0.05) 0%, transparent 70%)",
                  "radial-gradient(circle at 40% 70%, rgba(59, 130, 246, 0.05) 0%, transparent 70%)",
                  "radial-gradient(circle at 60% 20%, rgba(139, 92, 246, 0.05) 0%, transparent 70%)",
                ],
              }}
              transition={{
                duration: 15,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <CardHeader className="text-center relative z-10">
              <CardTitle className="text-2xl gradient-text">Why Choose AppointSync?</CardTitle>
              <CardDescription>
                The most reliable appointment scheduling system for educational institutions
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="grid md:grid-cols-3 gap-6">
                <motion.div
                  className="flex flex-col items-center text-center p-4 hover-lift"
                  whileHover={{ y: -5, boxShadow: "0 0 15px 5px rgba(59, 130, 246, 0.1)" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-blue-500" />
                  </div>
                  <h3 className="font-medium mb-2">Secure & Reliable</h3>
                  <p className="text-sm text-muted-foreground">
                    Your data is always protected and appointments are never lost
                  </p>
                </motion.div>
                <motion.div
                  className="flex flex-col items-center text-center p-4 hover-lift"
                  whileHover={{ y: -5, boxShadow: "0 0 15px 5px rgba(139, 92, 246, 0.1)" }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.05 }}
                >
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-purple-500" />
                  </div>
                  <h3 className="font-medium mb-2">User-Friendly</h3>
                  <p className="text-sm text-muted-foreground">
                    Intuitive interface designed for both students and faculty
                  </p>
                </motion.div>
                <motion.div
                  className="flex flex-col items-center text-center p-4 hover-lift"
                  whileHover={{ y: -5, boxShadow: "0 0 15px 5px rgba(59, 130, 246, 0.1)" }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                >
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4">
                    <Star className="h-6 w-6 text-blue-500" />
                  </div>
                  <h3 className="font-medium mb-2">Real-time Updates</h3>
                  <p className="text-sm text-muted-foreground">
                    Get instant notifications about appointment status changes
                  </p>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>

      <motion.footer
        className="border-t border-blue-500/20 py-4 backdrop-blur-sm bg-background/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <div className="container text-center text-muted-foreground">
          <p>© 2025 AppointSync. All rights reserved.</p>
          <div className="mt-2 flex justify-center space-x-4">
            <Link href="/credentials" className="text-sm hover:text-blue-500 transition-colors">
              View Credentials
            </Link>
            <Link href="/login" className="text-sm hover:text-blue-500 transition-colors">
              Login
            </Link>
            <Link href="/register" className="text-sm hover:text-blue-500 transition-colors">
              Register
            </Link>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}

