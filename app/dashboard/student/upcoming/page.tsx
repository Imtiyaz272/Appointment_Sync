"use client"

import { useEffect, useState } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, Clock, XCircle } from "lucide-react"

// Type for appointments
type Appointment = {
  id: number
  student: string
  faculty: string
  date: string
  time: string
  status: "pending" | "approved" | "rejected"
  subject: string
  description?: string
}

// Initial sample data
const initialAppointments = [
  {
    id: 1,
    student: "Ashish Kumar",
    faculty: "Rahul Patil",
    date: "2025-04-02",
    time: "10:00 AM",
    status: "approved" as const,
    subject: "Project Discussion",
    description: "Discussion about the final year project progress and next steps.",
  },
  {
    id: 2,
    student: "Ashish Kumar",
    faculty: "Rahul Patil",
    date: "2025-04-10",
    time: "2:30 PM",
    status: "pending" as const,
    subject: "Thesis Review",
    description: "Review of thesis draft and feedback on methodology section.",
  },
]

export default function StudentUpcomingAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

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

  if (!mounted) return null

  // Filter appointments for the current student
  const studentAppointments = appointments.filter((a) => a.student === "Ashish Kumar")
  const pendingAppointments = studentAppointments.filter((a) => a.status === "pending")
  const approvedAppointments = studentAppointments.filter((a) => a.status === "approved")
  const rejectedAppointments = studentAppointments.filter((a) => a.status === "rejected")

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Appointments</h1>
          <p className="text-muted-foreground">View all your upcoming and past appointments</p>
        </div>

        <Tabs defaultValue="upcoming">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="upcoming">Upcoming ({approvedAppointments.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({pendingAppointments.length})</TabsTrigger>
            <TabsTrigger value="rejected">Rejected ({rejectedAppointments.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="mt-6">
            {approvedAppointments.length > 0 ? (
              <div className="space-y-4">
                {approvedAppointments.map((appointment) => (
                  <Card key={appointment.id} className="bg-card">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{appointment.subject}</CardTitle>
                        <div className="flex items-center text-primary">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          <span className="text-xs">Approved</span>
                        </div>
                      </div>
                      <CardDescription>With {appointment.faculty}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">
                          <strong>Date & Time:</strong> {appointment.date} at {appointment.time}
                        </p>
                        {appointment.description && <p className="text-sm">{appointment.description}</p>}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-card">
                <CardContent className="p-6 text-center text-muted-foreground">No upcoming appointments.</CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="pending" className="mt-6">
            {pendingAppointments.length > 0 ? (
              <div className="space-y-4">
                {pendingAppointments.map((appointment) => (
                  <Card key={appointment.id} className="bg-card">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{appointment.subject}</CardTitle>
                        <div className="flex items-center text-muted-foreground">
                          <Clock className="h-4 w-4 mr-1" />
                          <span className="text-xs">Pending</span>
                        </div>
                      </div>
                      <CardDescription>With {appointment.faculty}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">
                          <strong>Date & Time:</strong> {appointment.date} at {appointment.time}
                        </p>
                        <p className="text-sm text-muted-foreground">Waiting for faculty approval</p>
                        {appointment.description && <p className="text-sm">{appointment.description}</p>}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-card">
                <CardContent className="p-6 text-center text-muted-foreground">No pending appointments.</CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="rejected" className="mt-6">
            {rejectedAppointments.length > 0 ? (
              <div className="space-y-4">
                {rejectedAppointments.map((appointment) => (
                  <Card key={appointment.id} className="bg-card">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{appointment.subject}</CardTitle>
                        <div className="flex items-center text-destructive">
                          <XCircle className="h-4 w-4 mr-1" />
                          <span className="text-xs">Rejected</span>
                        </div>
                      </div>
                      <CardDescription>With {appointment.faculty}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">
                          <strong>Date & Time:</strong> {appointment.date} at {appointment.time}
                        </p>
                        {appointment.description && <p className="text-sm">{appointment.description}</p>}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-card">
                <CardContent className="p-6 text-center text-muted-foreground">No rejected appointments.</CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

