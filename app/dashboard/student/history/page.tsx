"use client"

import { useEffect, useState } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle } from "lucide-react"
import { format } from "date-fns"

// Type for appointments
type Appointment = {
  id: number
  student: string
  faculty: string
  date: string
  time: string
  status: "completed" | "cancelled"
  subject: string
  description?: string
}

export default function StudentHistory() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Get appointments from localStorage
    const storedAppointments = localStorage.getItem("appointments")
    if (storedAppointments) {
      const allAppointments = JSON.parse(storedAppointments)
      // Filter for completed and cancelled appointments
      const historyAppointments = allAppointments.filter(
        (a: Appointment) => a.student === "Ashish Kumar" && (a.status === "completed" || a.status === "cancelled"),
      )
      setAppointments(historyAppointments)
    }
  }, [])

  if (!mounted) return null

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Appointment History</h1>
          <p className="text-muted-foreground">View your past appointments and their outcomes</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {appointments.length > 0 ? (
            appointments.map((appointment) => (
              <Card key={appointment.id} className="bg-card hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{appointment.subject}</CardTitle>
                    <div
                      className={`flex items-center ${appointment.status === "completed" ? "text-green-500" : "text-red-500"}`}
                    >
                      {appointment.status === "completed" ? (
                        <CheckCircle className="h-4 w-4 mr-1" />
                      ) : (
                        <XCircle className="h-4 w-4 mr-1" />
                      )}
                      <span className="text-xs capitalize">{appointment.status}</span>
                    </div>
                  </div>
                  <CardDescription>With {appointment.faculty}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      <strong>Date & Time:</strong> {format(new Date(appointment.date), "MMMM d, yyyy")} at{" "}
                      {appointment.time}
                    </p>
                    {appointment.description && <p className="text-sm">{appointment.description}</p>}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="col-span-2 bg-card">
              <CardContent className="p-6 text-center text-muted-foreground">No past appointments found.</CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}

