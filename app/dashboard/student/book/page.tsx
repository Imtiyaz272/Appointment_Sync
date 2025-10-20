"use client"

import type React from "react"

import { useState, useEffect } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/components/ui/use-toast"
import { format } from "date-fns"
import { facultyMembers, facultyTimetables } from "@/lib/sample-data"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarClock, AlertTriangle } from "lucide-react"

export default function BookAppointment() {
  const [selectedFaculty, setSelectedFaculty] = useState("")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState("")
  const [subject, setSubject] = useState("")
  const [description, setDescription] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [availableTimeSlots, setAvailableTimeSlots] = useState<string[]>([])
  const [facultyList, setFacultyList] = useState(facultyMembers)
  const [selectedFacultyData, setSelectedFacultyData] = useState<any>(null)
  const [timetableData, setTimetableData] = useState<any>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Get faculty list from localStorage or use sample data
    const storedFaculty = localStorage.getItem("facultyMembers")
    if (storedFaculty) {
      setFacultyList(JSON.parse(storedFaculty))
    } else {
      localStorage.setItem("facultyMembers", JSON.stringify(facultyMembers))
    }

    // Get timetables from localStorage or use sample data
    const storedTimetables = localStorage.getItem("facultyTimetables")
    if (!storedTimetables) {
      localStorage.setItem("facultyTimetables", JSON.stringify(facultyTimetables))
    }
  }, [])

  // Update available time slots when date changes
  useEffect(() => {
    if (selectedDate && selectedFaculty) {
      const faculty = facultyList.find((f) => f.id.toString() === selectedFaculty)
      if (faculty) {
        // Check if faculty is busy
        if (faculty.isBusy) {
          setAvailableTimeSlots([])
          toast({
            title: "Faculty unavailable",
            description: `${faculty.name} is currently marked as busy and not accepting appointments.`,
            variant: "destructive",
          })
          return
        }

        const dayOfWeek = format(selectedDate, "EEEE")
        if (faculty.availableDays.includes(dayOfWeek)) {
          setAvailableTimeSlots(faculty.availableTimeSlots[dayOfWeek] || [])
        } else {
          setAvailableTimeSlots([])
          toast({
            title: "No availability",
            description: `${faculty.name} is not available on ${dayOfWeek}s. Please select another date.`,
            variant: "destructive",
          })
        }
      }
    } else {
      setAvailableTimeSlots([])
    }
  }, [selectedDate, selectedFaculty, facultyList])

  // Update selected faculty data when faculty changes
  useEffect(() => {
    if (selectedFaculty) {
      const faculty = facultyList.find((f) => f.id.toString() === selectedFaculty)
      setSelectedFacultyData(faculty)

      // Get timetable data
      const storedTimetables = localStorage.getItem("facultyTimetables") || JSON.stringify(facultyTimetables)
      const timetables = JSON.parse(storedTimetables)
      const facultyTimetable = timetables.find((t: any) => t.facultyId.toString() === selectedFaculty)
      setTimetableData(facultyTimetable)
    } else {
      setSelectedFacultyData(null)
      setTimetableData(null)
    }
  }, [selectedFaculty])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedFaculty || !selectedDate || !selectedTime || !subject) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const faculty = facultyList.find((f) => f.id.toString() === selectedFaculty)

      // In a real app, you would send this data to your backend
      const appointmentData = {
        facultyId: Number.parseInt(selectedFaculty),
        facultyName: faculty?.name,
        date: format(selectedDate, "yyyy-MM-dd"),
        time: selectedTime,
        subject,
        description,
        status: "pending",
      }

      // Store in localStorage for demo purposes
      const existingAppointments = JSON.parse(localStorage.getItem("appointments") || "[]")
      const newAppointment = {
        id: existingAppointments.length + 1,
        student: "Ashish Kumar",
        faculty: appointmentData.facultyName,
        facultyId: appointmentData.facultyId,
        date: appointmentData.date,
        time: appointmentData.time,
        subject: appointmentData.subject,
        description: appointmentData.description,
        status: "pending",
      }

      localStorage.setItem("appointments", JSON.stringify([...existingAppointments, newAppointment]))

      // Add notification for faculty
      const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")
      const newNotification = {
        id: notifications.length + 1,
        userId: Number.parseInt(selectedFaculty),
        userRole: "faculty",
        message: `New appointment request from Ashish Kumar for ${format(selectedDate, "MMMM d, yyyy")} at ${selectedTime}.`,
        read: false,
        timestamp: new Date().toISOString(),
      }

      localStorage.setItem("notifications", JSON.stringify([...notifications, newNotification]))

      toast({
        title: "Appointment requested",
        description: "Your appointment request has been sent to the faculty.",
      })

      // Reset form
      setSelectedDate(undefined)
      setSelectedTime("")
      setSubject("")
      setDescription("")
    } catch (error) {
      toast({
        title: "Request failed",
        description: "An error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!mounted) return null

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight gradient-text">Book an Appointment</h1>
          <p className="text-muted-foreground">Schedule a meeting with a faculty member</p>
        </div>

        <Card className="bg-card card-hover-effect">
          <CardHeader>
            <CardTitle>Select Faculty</CardTitle>
            <CardDescription>Choose a faculty member to schedule an appointment with</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {facultyList.map((faculty) => (
                <Card
                  key={faculty.id}
                  className={`bg-card cursor-pointer transition-all ${
                    selectedFaculty === faculty.id.toString() ? "ring-2 ring-primary" : "hover:bg-accent"
                  } ${faculty.isBusy ? "opacity-50" : ""}`}
                  onClick={() => setSelectedFaculty(faculty.id.toString())}
                >
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-2 overflow-hidden">
                      {faculty.profileImage ? (
                        <img
                          src={faculty.profileImage || "/placeholder.svg"}
                          alt={faculty.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-lg font-bold">
                          {faculty.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      )}
                    </div>
                    <h3 className="font-medium truncate w-full">{faculty.name}</h3>
                    <p className="text-xs text-muted-foreground truncate w-full">{faculty.department}</p>

                    {faculty.isBusy && (
                      <div className="mt-2 flex items-center text-destructive text-xs">
                        <AlertTriangle className="h-3 w-3 mr-1 flex-shrink-0" />
                        <span className="truncate">Currently Busy</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {selectedFacultyData && (
          <Tabs defaultValue="appointment">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="appointment">Book Appointment</TabsTrigger>
              <TabsTrigger value="timetable">View Timetable</TabsTrigger>
            </TabsList>

            <TabsContent value="appointment" className="mt-6">
              <Card className="bg-card">
                <form onSubmit={handleSubmit}>
                  <CardHeader>
                    <CardTitle>Appointment Details</CardTitle>
                    <CardDescription>
                      Fill in the details to request an appointment with {selectedFacultyData.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>Selected Faculty</Label>
                      <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                          <span className="text-sm font-bold text-primary">
                            {selectedFacultyData.name
                              .split(" ")
                              .map((n: string) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">{selectedFacultyData.name}</p>
                          <p className="text-xs text-muted-foreground">{selectedFacultyData.department}</p>
                        </div>

                        {selectedFacultyData.isBusy && (
                          <div className="ml-auto flex items-center text-destructive text-xs">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Currently Busy
                          </div>
                        )}
                      </div>
                      {selectedFacultyData && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Available on: {selectedFacultyData.availableDays.join(", ")}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Select Date</Label>
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={(date) => {
                            setSelectedDate(date)
                            setSelectedTime("")
                          }}
                          className="border rounded-md"
                          disabled={(date) => {
                            // Disable past dates
                            const today = new Date()
                            today.setHours(0, 0, 0, 0)

                            // Disable days when faculty is not available
                            if (selectedFacultyData) {
                              const dayOfWeek = format(date, "EEEE")
                              return date < today || !selectedFacultyData.availableDays.includes(dayOfWeek)
                            }

                            return date < today
                          }}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="time">Select Time</Label>
                        <Select
                          value={selectedTime}
                          onValueChange={setSelectedTime}
                          disabled={!selectedDate || availableTimeSlots.length === 0 || selectedFacultyData.isBusy}
                        >
                          <SelectTrigger id="time">
                            <SelectValue
                              placeholder={
                                selectedFacultyData.isBusy
                                  ? "Faculty is currently busy"
                                  : availableTimeSlots.length === 0
                                    ? "No available slots"
                                    : "Select a time slot"
                              }
                            />
                          </SelectTrigger>
                          <SelectContent>
                            {availableTimeSlots.map((time) => (
                              <SelectItem key={time} value={time}>
                                {time}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        {selectedDate && (
                          <p className="text-xs text-muted-foreground mt-2">
                            You selected: {format(selectedDate, "EEEE, MMMM do, yyyy")}
                          </p>
                        )}

                        <div className="mt-6 space-y-2">
                          <Label htmlFor="subject">Subject</Label>
                          <Input
                            id="subject"
                            placeholder="Brief topic of discussion"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            disabled={selectedFacultyData.isBusy}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="description">Description (Optional)</Label>
                          <Textarea
                            id="description"
                            placeholder="Provide more details about the meeting"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={4}
                            disabled={selectedFacultyData.isBusy}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      type="submit"
                      disabled={
                        isSubmitting ||
                        !selectedFaculty ||
                        !selectedDate ||
                        !selectedTime ||
                        !subject ||
                        selectedFacultyData.isBusy
                      }
                      className="w-full"
                    >
                      {isSubmitting ? "Submitting..." : "Request Appointment"}
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            </TabsContent>

            <TabsContent value="timetable" className="mt-6">
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle>{selectedFacultyData.name}'s Timetable</CardTitle>
                  <CardDescription>View the faculty's teaching schedule</CardDescription>
                </CardHeader>
                <CardContent>
                  {timetableData ? (
                    <div className="space-y-6">
                      {timetableData.timetableUrl && (
                        <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                          <img
                            src={timetableData.timetableUrl || "/placeholder.svg"}
                            alt="Timetable"
                            className="max-h-full max-w-full object-contain rounded-lg"
                          />
                        </div>
                      )}

                      <div className="space-y-4">
                        {Object.keys(timetableData.timetableData).map((day) => (
                          <div key={day}>
                            <h3 className="font-medium text-lg">{day}</h3>
                            {timetableData.timetableData[day] && timetableData.timetableData[day].length > 0 ? (
                              <div className="space-y-2 mt-2">
                                {timetableData.timetableData[day].map((entry: any, index: number) => (
                                  <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded-md">
                                    <CalendarClock className="h-4 w-4 text-primary" />
                                    <div>
                                      <p className="text-sm font-medium">{entry.time}</p>
                                      <p className="text-xs text-muted-foreground">{entry.course}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-sm text-muted-foreground mt-2">No classes scheduled</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">No timetable available for this faculty member.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </DashboardLayout>
  )
}

