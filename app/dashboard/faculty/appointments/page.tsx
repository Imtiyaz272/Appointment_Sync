"use client"

import { useEffect, useState } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, XCircle } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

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

export default function FacultyAppointments() {
  const [appointmentList, setAppointmentList] = useState<Appointment[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Get appointments from localStorage or use initial data
    const storedAppointments = localStorage.getItem("appointments")
    if (storedAppointments) {
      setAppointmentList(JSON.parse(storedAppointments))
    } else {
      // Initialize with sample data if nothing in localStorage
      localStorage.setItem("appointments", JSON.stringify(initialAppointments))
      setAppointmentList(initialAppointments)
    }
  }, [])

  const handleApprove = (id: number) => {
    const updatedAppointments = appointmentList.map((appointment) =>
      appointment.id === id ? { ...appointment, status: "approved" as const } : appointment,
    )

    setAppointmentList(updatedAppointments)
    localStorage.setItem("appointments", JSON.stringify(updatedAppointments))

    toast({
      title: "Appointment approved",
      description: "The student has been notified of your approval.",
    })
  }

  const handleReject = (id: number) => {
    const updatedAppointments = appointmentList.map((appointment) =>
      appointment.id === id ? { ...appointment, status: "rejected" as const } : appointment,
    )

    setAppointmentList(updatedAppointments)
    localStorage.setItem("appointments", JSON.stringify(updatedAppointments))

    toast({
      title: "Appointment rejected",
      description: "The student has been notified of your rejection.",
    })
  }

  if (!mounted) return null

  // Filter appointments for the current faculty
  const facultyAppointments = appointmentList.filter((a) => a.faculty === "Rahul Patil")
  const pendingAppointments = facultyAppointments.filter((a) => a.status === "pending")
  const approvedAppointments = facultyAppointments.filter((a) => a.status === "approved")
  const rejectedAppointments = facultyAppointments.filter((a) => a.status === "rejected")

  return (
    <DashboardLayout role="faculty">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Appointments</h1>
          <p className="text-muted-foreground">View and manage student appointment requests</p>
        </div>

        <Tabs defaultValue="pending">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pending">Pending ({pendingAppointments.length})</TabsTrigger>
            <TabsTrigger value="approved">Approved ({approvedAppointments.length})</TabsTrigger>
            <TabsTrigger value="rejected">Rejected ({rejectedAppointments.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="mt-6">
            {pendingAppointments.length > 0 ? (
              <div className="space-y-4">
                {pendingAppointments.map((appointment) => (
                  <Card key={appointment.id} className="bg-card">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{appointment.subject}</CardTitle>
                      <CardDescription>Requested by {appointment.student}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            <strong>Date & Time:</strong> {appointment.date} at {appointment.time}
                          </p>
                          <p className="text-sm mt-2">{appointment.description}</p>
                        </div>

                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                            onClick={() => handleReject(appointment.id)}
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                          <Button onClick={() => handleApprove(appointment.id)}>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-card">
                <CardContent className="p-6 text-center text-muted-foreground">
                  No pending appointment requests.
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="approved" className="mt-6">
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
                      <CardDescription>With {appointment.student}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            <strong>Date & Time:</strong> {appointment.date} at {appointment.time}
                          </p>
                          <p className="text-sm mt-2">{appointment.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-card">
                <CardContent className="p-6 text-center text-muted-foreground">No approved appointments.</CardContent>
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
                      <CardDescription>Requested by {appointment.student}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          <strong>Date & Time:</strong> {appointment.date} at {appointment.time}
                        </p>
                        <p className="text-sm mt-2">{appointment.description}</p>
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

