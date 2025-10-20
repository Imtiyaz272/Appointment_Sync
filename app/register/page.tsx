"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { motion } from "framer-motion"
import { ArrowLeft, Zap } from "lucide-react"

export default function RegisterPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [role, setRole] = useState(searchParams.get("role") || "student")
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "Please make sure your passwords match.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // In a real app, you would send this data to your backend
      const userData = {
        name,
        email,
        role,
      }

      // Store user data in localStorage (in a real app, you'd use a more secure method)
      localStorage.setItem("user", JSON.stringify(userData))

      toast({
        title: "Registration successful",
        description: "Your account has been created.",
      })

      // Redirect to login page
      router.push("/login")
    } catch (error) {
      toast({
        title: "Registration failed",
        description: "An error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background">
      <Toaster />

      {/* Background animated elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none animated-bg">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-blue-500/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-purple-500/5 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <motion.div
        className="absolute top-4 left-4 z-10"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="hover:bg-blue-500/10 hover:text-blue-500 transition-colors"
        >
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </motion.div>

      <motion.div className="w-full max-w-md" initial="hidden" animate="visible" variants={containerVariants}>
        <motion.div variants={itemVariants}>
          <Card className="bg-card/80 backdrop-blur-sm overflow-hidden relative">
            <motion.div
              className="absolute inset-0 opacity-10 animated-bg"
              animate={{
                background: [
                  "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 70%)",
                  "radial-gradient(circle at 80% 30%, rgba(139, 92, 246, 0.3) 0%, transparent 70%)",
                  "radial-gradient(circle at 40% 70%, rgba(59, 130, 246, 0.3) 0%, transparent 70%)",
                  "radial-gradient(circle at 60% 20%, rgba(139, 92, 246, 0.3) 0%, transparent 70%)",
                ],
              }}
              transition={{
                duration: 15,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <CardHeader className="space-y-1 relative z-10 text-content">
              <div className="flex justify-center mb-4">
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur-xl opacity-50 animated-bg"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  />
                  <div className="flex items-center gap-2 relative z-10">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    >
                      <Zap className="h-6 w-6 text-blue-500" />
                    </motion.div>
                    <h1 className="text-3xl font-bold gradient-text">AppointSync</h1>
                  </div>
                </motion.div>
              </div>
              <CardTitle className="text-2xl font-bold text-center">Create an account</CardTitle>
              <CardDescription className="text-center">Enter your information to create an account</CardDescription>
            </CardHeader>
            <CardContent className="z-10 relative">
              <form onSubmit={handleRegister} className="space-y-4">
                <motion.div className="space-y-2 input-field" variants={itemVariants}>
                  <Label htmlFor="role">I am a</Label>
                  <RadioGroup id="role" value={role} onValueChange={setRole} className="flex justify-center space-x-8">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="student" id="r-student" className="text-blue-500 border-blue-500/50" />
                      <Label htmlFor="r-student" className="cursor-pointer hover:text-blue-500 transition-colors">
                        Student
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="faculty" id="r-faculty" className="text-purple-500 border-purple-500/50" />
                      <Label htmlFor="r-faculty" className="cursor-pointer hover:text-purple-500 transition-colors">
                        Faculty
                      </Label>
                    </div>
                  </RadioGroup>
                </motion.div>

                <motion.div className="space-y-2 input-field" variants={itemVariants}>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="bg-card/50 border-blue-500/20 focus-visible:ring-blue-500 focus-visible:border-blue-500 form-control"
                  />
                </motion.div>

                <motion.div className="space-y-2 input-field" variants={itemVariants}>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-card/50 border-blue-500/20 focus-visible:ring-blue-500 focus-visible:border-blue-500 form-control"
                  />
                </motion.div>

                <motion.div className="space-y-2 input-field" variants={itemVariants}>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-card/50 border-blue-500/20 focus-visible:ring-blue-500 focus-visible:border-blue-500 form-control"
                  />
                </motion.div>

                <motion.div className="space-y-2 input-field" variants={itemVariants}>
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="bg-card/50 border-blue-500/20 focus-visible:ring-blue-500 focus-visible:border-blue-500 form-control"
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 relative overflow-hidden group form-control"
                    disabled={isLoading}
                  >
                    <motion.span
                      className="absolute inset-0 bg-white/20 animated-bg"
                      initial={{ x: "-100%", opacity: 0 }}
                      animate={{ x: ["100%", "-100%"], opacity: [0, 0.5, 0] }}
                      transition={{
                        duration: 1,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatDelay: 2,
                      }}
                    />
                    {isLoading ? "Creating account..." : "Register"}
                  </Button>
                </motion.div>
              </form>
            </CardContent>
            <CardFooter className="text-content">
              <motion.div className="text-center text-sm w-full" variants={itemVariants}>
                Already have an account?{" "}
                <Link href="/login" className="text-blue-500 hover:text-blue-400 hover:underline transition-colors">
                  Login
                </Link>
              </motion.div>
            </CardFooter>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}

