"use client"

import { useEffect, useState } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, CalendarClock, CheckCircle, Clock, XCircle } from "lucide-react"
import Link from "next/link"
import { facultyMembers } from "@/lib/sample-data"
import { motion } from "framer-motion"
import NewsFeed from "@/components/news-feed"
import WelcomeScreen from "@/components/welcome-screen"

// Type for appointments
type Appointment = {
  id: number
  student: string
  faculty: string
  facultyId: number
  date: string
  time: string
  status: "pending" | "approved" | "rejected" | "completed" | "cancelled"
  subject: string
  description?: string
}

// Type for faculty
type Faculty = {
  id: number
  name: string
  department: string
  isBusy: boolean
  profileImage: string
}

export default function StudentDashboard() {
  const [userName, setUserName] = useState("")
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [availableFaculty, setAvailableFaculty] = useState<Faculty[]>([])
  const [mounted, setMounted] = useState(false)
  const [showWelcome, setShowWelcome] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Get user from localStorage - only once on mount
    const user = localStorage.getItem("user")
    if (user) {
      const parsedUser = JSON.parse(user)
      setUserName(parsedUser.name)

      // Check if this is the first login
      const hasSeenWelcome = localStorage.getItem("hasSeenWelcome")
      if (!hasSeenWelcome) {
        setShowWelcome(true)
      }
    }

    // Get appointments from localStorage - only once on mount
    const storedAppointments = localStorage.getItem("appointments")
    if (storedAppointments) {
      setAppointments(JSON.parse(storedAppointments))
    }

    // Get faculty list from localStorage or use sample data - only once on mount
    const storedFaculty = localStorage.getItem("facultyMembers")
    if (storedFaculty) {
      setAvailableFaculty(JSON.parse(storedFaculty))
    } else {
      setAvailableFaculty(facultyMembers)
    }
  }, []) // Empty dependency array - only run once on mount

  const handleWelcomeComplete = () => {
    setShowWelcome(false)
    localStorage.setItem("hasSeenWelcome", "true")
  }

  if (!mounted) return null

  // Filter appointments for the current student
  const studentAppointments = appointments.filter((a) => a.student === userName)
  const upcomingAppointments = studentAppointments.filter((a) => a.status === "approved" || a.status === "pending")

  // Count available faculty (not busy)
  const availableFacultyCount = availableFaculty.filter((f) => !f.isBusy).length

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
    <DashboardLayout role="student">
      {showWelcome && <WelcomeScreen userName={userName} role="student" onComplete={handleWelcomeComplete} />}

      <motion.div className="space-y-6" initial="hidden" animate="visible" variants={containerVariants}>
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold tracking-tight gradient-text">Welcome, {userName}</h1>
          <p className="text-muted-foreground">Manage your appointments and schedule new meetings with faculty.</p>
        </motion.div>

        <motion.div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" variants={containerVariants}>
          <motion.div variants={itemVariants} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Card className="bg-card card-hover-effect">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Upcoming Appointments</CardTitle>
                <CardDescription>Your scheduled appointments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{upcomingAppointments.length}</div>
                <p className="text-xs text-muted-foreground">
                  {upcomingAppointments.filter((a) => a.status === "approved").length} approved
                </p>
                <div className="mt-4">
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/dashboard/student/upcoming">
                      <Clock className="mr-2 h-4 w-4" />
                      View all
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Card className="bg-card card-hover-effect">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Available Faculty</CardTitle>
                <CardDescription>Faculty members available for appointments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{availableFacultyCount}</div>
                <p className="text-xs text-muted-foreground">Ready to schedule</p>
                <div className="mt-4">
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/dashboard/student/book">
                      <CalendarClock className="mr-2 h-4 w-4" />
                      Book appointment
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Card className="bg-card card-hover-effect">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Quick Actions</CardTitle>
                <CardDescription>Common tasks you can perform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="/dashboard/student/book">
                      <CalendarClock className="mr-2 h-4 w-4" />
                      Book New Appointment
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="/dashboard/student/upcoming">
                      <Clock className="mr-2 h-4 w-4" />
                      View Upcoming Appointments
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <Link href="/dashboard/student/messages">
                      <Clock className="mr-2 h-4 w-4" />
                      Message Faculty
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <NewsFeed role="student" />
        </motion.div>

        <motion.div variants={itemVariants}>
          <h2 className="text-xl font-semibold mb-4">Faculty Status</h2>
          <motion.div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" variants={containerVariants}>
            {availableFaculty.map((faculty) => (
              <motion.div
                key={faculty.id}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className={`bg-card ${faculty.isBusy ? "border-destructive" : "border-primary"}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                        {faculty.profileImage ? (
                          <img
                            src={faculty.profileImage || "/placeholder.svg"}
                            alt={faculty.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-sm font-bold">
                            {faculty.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{faculty.name}</h3>
                        <p className="text-xs text-muted-foreground">{faculty.department}</p>
                      </div>
                    </div>
                    <div className={`mt-2 flex items-center ${faculty.isBusy ? "text-destructive" : "text-primary"}`}>
                      {faculty.isBusy ? (
                        <>
                          <AlertTriangle className="h-4 w-4 mr-1" />
                          <span className="text-xs">Currently Busy</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-1" />
                          <span className="text-xs">Available</span>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h2 className="text-xl font-semibold mb-4">Recent Appointments</h2>
          <motion.div className="space-y-4" variants={containerVariants}>
            {upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((appointment) => (
                <motion.div key={appointment.id} variants={itemVariants} whileHover={{ scale: 1.02 }}>
                  <Card className="bg-card card-hover-effect">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium">{appointment.subject}</h3>
                          <p className="text-sm text-muted-foreground">
                            with {appointment.faculty} • {appointment.date} at {appointment.time}
                          </p>
                        </div>
                        <div>
                          {appointment.status === "approved" ? (
                            <div className="flex items-center text-primary">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              <span className="text-xs">Approved</span>
                            </div>
                          ) : appointment.status === "rejected" ? (
                            <div className="flex items-center text-destructive">
                              <XCircle className="h-4 w-4 mr-1" />
                              <span className="text-xs">Rejected</span>
                            </div>
                          ) : (
                            <div className="flex items-center text-muted-foreground">
                              <Clock className="h-4 w-4 mr-1" />
                              <span className="text-xs">Pending</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            ) : (
              <Card className="bg-card">
                <CardContent className="p-6 text-center text-muted-foreground">
                  No appointments found. Book your first appointment!
                </CardContent>
              </Card>
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  )
}

