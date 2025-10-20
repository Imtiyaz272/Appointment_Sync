"use client"

import { useState } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import { format } from "date-fns"

// Days of the week
const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

// Time slots
const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

// Initial availability data
const initialAvailability = {
  days: ["Monday", "Wednesday", "Friday"],
  timeSlots: {
    Monday: ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM"],
    Wednesday: ["10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "4:00 PM"],
    Friday: ["9:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "5:00 PM"],
  },
  blockedDates: [],
}

export default function FacultyAvailability() {
  const [availability, setAvailability] = useState(initialAvailability)
  const [selectedDay, setSelectedDay] = useState("Monday")
  const [blockedDates, setBlockedDates] = useState<Date[]>(initialAvailability.blockedDates)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Handle day selection
  const handleDayToggle = (day: string) => {
    if (availability.days.includes(day)) {
      // Remove day and its time slots
      const newDays = availability.days.filter((d) => d !== day)
      const newTimeSlots = { ...availability.timeSlots }
      delete newTimeSlots[day]

      setAvailability({
        ...availability,
        days: newDays,
        timeSlots: newTimeSlots,
      })
    } else {
      // Add day with default time slots
      setAvailability({
        ...availability,
        days: [...availability.days, day],
        timeSlots: {
          ...availability.timeSlots,
          [day]: ["9:00 AM", "10:00 AM", "11:00 AM"],
        },
      })
    }
  }

  // Handle time slot selection for a specific day
  const handleTimeSlotToggle = (day: string, timeSlot: string) => {
    const currentTimeSlots = availability.timeSlots[day] || []

    if (currentTimeSlots.includes(timeSlot)) {
      // Remove time slot
      setAvailability({
        ...availability,
        timeSlots: {
          ...availability.timeSlots,
          [day]: currentTimeSlots.filter((t) => t !== timeSlot),
        },
      })
    } else {
      // Add time slot
      setAvailability({
        ...availability,
        timeSlots: {
          ...availability.timeSlots,
          [day]: [...currentTimeSlots, timeSlot].sort((a, b) => {
            return timeSlots.indexOf(a) - timeSlots.indexOf(b)
          }),
        },
      })
    }
  }

  // Handle blocked date selection
  const handleBlockedDateChange = (date: Date | undefined) => {
    if (!date) return

    const dateExists = blockedDates.some(
      (blockedDate) => format(blockedDate, "yyyy-MM-dd") === format(date, "yyyy-MM-dd"),
    )

    if (dateExists) {
      // Remove date
      setBlockedDates(
        blockedDates.filter((blockedDate) => format(blockedDate, "yyyy-MM-dd") !== format(date, "yyyy-MM-dd")),
      )
    } else {
      // Add date
      setBlockedDates([...blockedDates, date])
    }
  }

  // Save availability
  const handleSaveAvailability = async () => {
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Save to localStorage
      localStorage.setItem(
        "facultyAvailability",
        JSON.stringify({
          ...availability,
          blockedDates,
        }),
      )

      toast({
        title: "Availability updated",
        description: "Your availability settings have been saved.",
      })
    } catch (error) {
      toast({
        title: "Update failed",
        description: "An error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <DashboardLayout role="faculty">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Availability</h1>
          <p className="text-muted-foreground">Set your weekly schedule and block specific dates</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle>Weekly Schedule</CardTitle>
              <CardDescription>Select the days and times you are available for appointments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {daysOfWeek.map((day) => (
                    <Button
                      key={day}
                      variant={availability.days.includes(day) ? "default" : "outline"}
                      onClick={() => handleDayToggle(day)}
                      className="flex-1 min-w-[100px]"
                    >
                      {day}
                    </Button>
                  ))}
                </div>

                <div className="space-y-2">
                  <Label>Select day to configure time slots:</Label>
                  <div className="flex flex-wrap gap-2">
                    {availability.days.map((day) => (
                      <Button
                        key={day}
                        variant={selectedDay === day ? "default" : "outline"}
                        onClick={() => setSelectedDay(day)}
                        size="sm"
                      >
                        {day}
                      </Button>
                    ))}
                  </div>
                </div>

                {selectedDay && availability.days.includes(selectedDay) && (
                  <div className="space-y-2">
                    <Label>Available time slots for {selectedDay}:</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((timeSlot) => (
                        <div key={timeSlot} className="flex items-center space-x-2">
                          <Checkbox
                            id={`${selectedDay}-${timeSlot}`}
                            checked={(availability.timeSlots[selectedDay] || []).includes(timeSlot)}
                            onCheckedChange={() => handleTimeSlotToggle(selectedDay, timeSlot)}
                          />
                          <Label htmlFor={`${selectedDay}-${timeSlot}`}>{timeSlot}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card">
            <CardHeader>
              <CardTitle>Block Specific Dates</CardTitle>
              <CardDescription>Select dates when you are not available</CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="multiple"
                selected={blockedDates}
                onSelect={(dates) => {
                  if (Array.isArray(dates)) {
                    setBlockedDates(dates)
                  }
                }}
                onDayClick={handleBlockedDateChange}
                className="border rounded-md"
                disabled={(date) => {
                  // Disable past dates
                  const today = new Date()
                  today.setHours(0, 0, 0, 0)
                  return date < today
                }}
              />

              <div className="mt-4 text-sm text-muted-foreground">
                <p>Selected blocked dates:</p>
                {blockedDates.length > 0 ? (
                  <ul className="mt-2 space-y-1">
                    {blockedDates.map((date, index) => (
                      <li key={index}>{format(date, "EEEE, MMMM do, yyyy")}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2">No dates blocked</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <h3 className="text-lg font-medium">Current Availability Summary</h3>
              <div className="text-sm text-muted-foreground">
                <p>You are available on: {availability.days.join(", ")}</p>
                <p className="mt-2">Time slots:</p>
                <ul className="mt-1 space-y-1">
                  {availability.days.map((day) => (
                    <li key={day}>
                      <strong>{day}:</strong> {(availability.timeSlots[day] || []).join(", ")}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleSaveAvailability} disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Saving..." : "Save Availability"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </DashboardLayout>
  )
}

