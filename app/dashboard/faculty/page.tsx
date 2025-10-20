"use client"

import { useEffect, useState } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CalendarClock, CheckCircle, Clock, XCircle, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { toast } from "@/components/ui/use-toast"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { facultyMembers, initialAppointments, students } from "@/lib/sample-data"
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
  email: string
  department: string
  role: string
  isBusy: boolean
}

export default function FacultyDashboard() {
  const [userName, setUserName] = useState("")
  const [userId, setUserId] = useState<number | null>(null)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [isBusy, setIsBusy] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [showWelcome, setShowWelcome] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Get user from localStorage
    const user = localStorage.getItem("user")
    if (user) {
      const parsedUser = JSON.parse(user)
      setUserName(parsedUser.name)
      setUserId(parsedUser.id)

      // Get faculty busy status
      const faculty = facultyMembers.find((f) => f.id === parsedUser.id)
      if (faculty) {
        setIsBusy(faculty.isBusy)
      }

      // Check if this is the first login
      const hasSeenWelcome = localStorage.getItem("hasSeenWelcome")
      if (!hasSeenWelcome) {
        setShowWelcome(true)
      }
    }

    // Get appointments from localStorage or use initial data
    const storedAppointments = localStorage.getItem("appointments")
    if (storedAppointments) {
      setAppointments(JSON.parse(storedAppointments))
    } else {
      // Initialize with sample data if nothing in localStorage
      localStorage.setItem("appointments", JSON.stringify(initialAppointments))
      setAppointments(initialAppointments)
    }
  }, [])

  const handleWelcomeComplete = () => {
    setShowWelcome(false)
    localStorage.setItem("hasSeenWelcome", "true")
  }

  // Handle appointment approval
  const handleApprove = (id: number) => {
    const updatedAppointments = appointments.map((appointment) =>
      appointment.id === id ? { ...appointment, status: "approved" as const } : appointment,
    )

    setAppointments(updatedAppointments)
    localStorage.setItem("appointments", JSON.stringify(updatedAppointments))

    // Add notification for the student
    const appointment = appointments.find((a) => a.id === id)
    if (appointment) {
      const student = students.find((s) => s.name === appointment.student)
      const studentId = student ? student.id : 0

      addNotification(
        studentId,
        "student",
        `Your appointment with ${appointment.faculty} on ${appointment.date} at ${appointment.time} has been approved.`,
      )
    }

    toast({
      title: "Appointment approved",
      description: "The student has been notified of your approval.",
    })
  }

  // Handle appointment rejection
  const handleReject = (id: number) => {
    const updatedAppointments = appointments.map((appointment) =>
      appointment.id === id ? { ...appointment, status: "rejected" as const } : appointment,
    )

    setAppointments(updatedAppointments)
    localStorage.setItem("appointments", JSON.stringify(updatedAppointments))

    // Add notification for the student
    const appointment = appointments.find((a) => a.id === id)
    if (appointment) {
      const student = students.find((s) => s.name === appointment.student)
      const studentId = student ? student.id : 0

      addNotification(
        studentId,
        "student",
        `Your appointment with ${appointment.faculty} on ${appointment.date} at ${appointment.time} has been rejected.`,
      )
    }

    toast({
      title: "Appointment rejected",
      description: "The student has been notified of your rejection.",
    })
  }

  // Toggle busy status
  const handleToggleBusy = () => {
    const newBusyStatus = !isBusy
    setIsBusy(newBusyStatus)

    // Update faculty status in localStorage
    const facultyList = JSON.parse(localStorage.getItem("facultyMembers") || JSON.stringify(facultyMembers))
    const updatedFacultyList = facultyList.map((faculty: Faculty) =>
      faculty.id === userId ? { ...faculty, isBusy: newBusyStatus } : faculty,
    )
    localStorage.setItem("facultyMembers", JSON.stringify(updatedFacultyList))

    // Notify students with appointments
    if (newBusyStatus) {
      // Get all students with appointments with this faculty
      const relevantAppointments = appointments.filter(
        (a) => a.facultyId === userId && (a.status === "approved" || a.status === "pending"),
      )

      // Send notifications to all affected students
      relevantAppointments.forEach((appointment) => {
        const student = students.find((s) => s.name === appointment.student)
        const studentId = student ? student.id : 0

        addNotification(
          studentId,
          "student",
          `${appointment.faculty} is currently unavailable. Your appointment on ${appointment.date} at ${appointment.time} may be affected.`,
        )
      })

      // Send a general notification to all students
      students.forEach((student) => {
        addNotification(student.id, "student", `Faculty member ${userName} is currently unavailable for appointments.`)
      })

      toast({
        title: "Status updated",
        description: "You are now marked as busy. Students have been notified.",
      })
    } else {
      // Notify students that faculty is available again
      students.forEach((student) => {
        addNotification(student.id, "student", `Faculty member ${userName} is now available for appointments.`)
      })

      toast({
        title: "Status updated",
        description: "You are now marked as available for appointments. Students have been notified.",
      })
    }
  }

  // Add notification
  const addNotification = (userId: number, userRole: string, message: string) => {
    const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")
    const newNotification = {
      id: notifications.length + 1,
      userId,
      userRole,
      message,
      read: false,
      timestamp: new Date().toISOString(),
    }

    localStorage.setItem("notifications", JSON.stringify([...notifications, newNotification]))
  }

  if (!mounted) return null

  // Filter appointments for the current faculty
  const facultyAppointments = appointments.filter((a) => a.faculty === userName)
  const pendingAppointments = facultyAppointments.filter((a) => a.status === "pending")
  const upcomingAppointments = facultyAppointments.filter((a) => a.status === "approved")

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
    <DashboardLayout role="faculty">
      {showWelcome && <WelcomeScreen userName={userName} role="faculty" onComplete={handleWelcomeComplete} />}

      <motion.div className="space-y-6" initial="hidden" animate="visible" variants={containerVariants}>
        <motion.div
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          variants={itemVariants}
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight gradient-text">Welcome, {userName}</h1>
            <p className="text-muted-foreground">Manage your availability and student appointments</p>
          </div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Card className={`${isBusy ? "border-destructive" : "border-primary"} card-hover-effect`}>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {isBusy ? (
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                  ) : (
                    <CheckCircle className="h-5 w-5 text-primary" />
                  )}
                  <Label htmlFor="busy-toggle" className="font-medium">
                    {isBusy ? "Currently Busy" : "Available for Appointments"}
                  </Label>
                </div>
                <Switch id="busy-toggle" checked={!isBusy} onCheckedChange={() => handleToggleBusy()} />
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" variants={containerVariants}>
          <motion.div variants={itemVariants}>
            <Card className="bg-card card-hover-effect">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Pending Requests</CardTitle>
                <CardDescription>Appointment requests awaiting your approval</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{pendingAppointments.length}</div>
                <p className="text-xs text-muted-foreground">Needs your attention</p>
                <div className="mt-4">
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/dashboard/faculty/appointments">
                      <Clock className="mr-2 h-4 w-4" />
                      View all
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="bg-card card-hover-effect">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Upcoming Appointments</CardTitle>
                <CardDescription>Your scheduled appointments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{upcomingAppointments.length}</div>
                <p className="text-xs text-muted-foreground">Confirmed meetings</p>
                <div className="mt-4">
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/dashboard/faculty/appointments">
                      <CalendarClock className="mr-2 h-4 w-4" />
                      View schedule
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="bg-card card-hover-effect">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Timetable</CardTitle>
                <CardDescription>Manage and share your teaching schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">1</div>
                <p className="text-xs text-muted-foreground">Active timetable</p>
                <div className="mt-4">
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/dashboard/faculty/timetable">
                      <CalendarClock className="mr-2 h-4 w-4" />
                      View timetable
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <NewsFeed role="faculty" />
        </motion.div>

        <motion.div variants={itemVariants}>
          <h2 className="text-xl font-semibold mb-4">Pending Appointment Requests</h2>
          {pendingAppointments.length > 0 ? (
            <motion.div className="space-y-4" variants={containerVariants}>
              {pendingAppointments.map((appointment) => (
                <motion.div key={appointment.id} variants={itemVariants} whileHover={{ scale: 1.02 }}>
                  <Card className="bg-card card-hover-effect">
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <h3 className="font-medium">{appointment.subject}</h3>
                          <p className="text-sm text-muted-foreground">
                            with {appointment.student} • {appointment.date} at {appointment.time}
                          </p>
                          {appointment.description && <p className="text-sm mt-2">{appointment.description}</p>}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                            onClick={() => handleReject(appointment.id)}
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                          <Button size="sm" onClick={() => handleApprove(appointment.id)}>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <Card className="bg-card">
              <CardContent className="p-6 text-center text-muted-foreground">
                No pending appointment requests.
              </CardContent>
            </Card>
          )}
        </motion.div>

        <motion.div variants={itemVariants}>
          <h2 className="text-xl font-semibold mb-4">Upcoming Appointments</h2>
          {upcomingAppointments.length > 0 ? (
            <motion.div className="space-y-4" variants={containerVariants}>
              {upcomingAppointments.map((appointment) => (
                <motion.div key={appointment.id} variants={itemVariants} whileHover={{ scale: 1.02 }}>
                  <Card className="bg-card card-hover-effect">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium">{appointment.subject}</h3>
                          <p className="text-sm text-muted-foreground">
                            with {appointment.student} • {appointment.date} at {appointment.time}
                          </p>
                          {appointment.description && <p className="text-sm mt-2">{appointment.description}</p>}
                        </div>
                        <div className="flex items-center text-primary">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          <span className="text-xs">Approved</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <Card className="bg-card">
              <CardContent className="p-6 text-center text-muted-foreground">No upcoming appointments.</CardContent>
            </Card>
          )}
        </motion.div>
      </motion.div>
    </DashboardLayout>
  )
}

