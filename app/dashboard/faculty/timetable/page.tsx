"use client"

import type React from "react"

import { useState, useEffect } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "@/components/ui/use-toast"
import { facultyTimetables } from "@/lib/sample-data"
import { CalendarClock, Upload, Download, Plus, Trash } from "lucide-react"
import { motion } from "framer-motion"

type TimetableEntry = {
  time: string
  course: string
}

type TimetableData = {
  [day: string]: TimetableEntry[]
}

type Timetable = {
  facultyId: number
  facultyName: string
  timetableUrl: string
  timetableData: TimetableData
}

export default function FacultyTimetable() {
  const [userId, setUserId] = useState<number | null>(null)
  const [userName, setUserName] = useState("")
  const [timetable, setTimetable] = useState<Timetable | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [editedTimetable, setEditedTimetable] = useState<TimetableData>({})
  const [mounted, setMounted] = useState(false)

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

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

  useEffect(() => {
    setMounted(true)

    // Get user from localStorage
    const user = localStorage.getItem("user")
    if (user) {
      const parsedUser = JSON.parse(user)
      setUserId(parsedUser.id)
      setUserName(parsedUser.name)

      // Get timetable from localStorage or use sample data
      const storedTimetables = localStorage.getItem("facultyTimetables")
      const timetables = storedTimetables ? JSON.parse(storedTimetables) : facultyTimetables

      if (!storedTimetables) {
        localStorage.setItem("facultyTimetables", JSON.stringify(facultyTimetables))
      }

      const userTimetable = timetables.find((t: Timetable) => t.facultyId === parsedUser.id)
      if (userTimetable) {
        setTimetable(userTimetable)
        setEditedTimetable(JSON.parse(JSON.stringify(userTimetable.timetableData)))
      }
    }
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleUpload = () => {
    if (!selectedFile) {
      toast({
        title: "No file selected",
        description: "Please select a file to upload.",
        variant: "destructive",
      })
      return
    }

    setIsUploading(true)

    // Simulate upload
    setTimeout(() => {
      // In a real app, you would upload the file to a server
      // For now, we'll just update the local state

      const fileUrl = URL.createObjectURL(selectedFile)

      const newTimetable: Timetable = {
        facultyId: userId || 0,
        facultyName: userName,
        timetableUrl: fileUrl,
        timetableData: timetable?.timetableData || {},
      }

      setTimetable(newTimetable)

      // Update localStorage
      const storedTimetables = localStorage.getItem("facultyTimetables")
      const timetables = storedTimetables ? JSON.parse(storedTimetables) : []

      const existingIndex = timetables.findIndex((t: Timetable) => t.facultyId === userId)
      if (existingIndex >= 0) {
        timetables[existingIndex] = newTimetable
      } else {
        timetables.push(newTimetable)
      }

      localStorage.setItem("facultyTimetables", JSON.stringify(timetables))

      setIsUploading(false)
      setSelectedFile(null)

      toast({
        title: "Timetable uploaded",
        description: "Your timetable has been updated successfully.",
      })
    }, 1500)
  }

  const handleAddEntry = (day: string) => {
    setEditedTimetable((prev) => ({
      ...prev,
      [day]: [...(prev[day] || []), { time: "", course: "" }],
    }))
  }

  const handleRemoveEntry = (day: string, index: number) => {
    setEditedTimetable((prev) => ({
      ...prev,
      [day]: prev[day].filter((_, i) => i !== index),
    }))
  }

  const handleEntryChange = (day: string, index: number, field: "time" | "course", value: string) => {
    setEditedTimetable((prev) => ({
      ...prev,
      [day]: prev[day].map((entry, i) => (i === index ? { ...entry, [field]: value } : entry)),
    }))
  }

  const handleSaveChanges = () => {
    if (!timetable) return

    const updatedTimetable = {
      ...timetable,
      timetableData: editedTimetable,
    }

    setTimetable(updatedTimetable)

    // Update localStorage
    const storedTimetables = localStorage.getItem("facultyTimetables")
    const timetables = storedTimetables ? JSON.parse(storedTimetables) : []

    const existingIndex = timetables.findIndex((t: Timetable) => t.facultyId === userId)
    if (existingIndex >= 0) {
      timetables[existingIndex] = updatedTimetable
    } else {
      timetables.push(updatedTimetable)
    }

    localStorage.setItem("facultyTimetables", JSON.stringify(timetables))

    setEditMode(false)

    toast({
      title: "Timetable updated",
      description: "Your timetable has been updated successfully.",
    })

    // Notify students
    const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")
    const newNotification = {
      id: notifications.length + 1,
      userId: 0, // All students
      userRole: "student",
      message: `${userName} has updated their teaching timetable.`,
      read: false,
      timestamp: new Date().toISOString(),
    }

    localStorage.setItem("notifications", JSON.stringify([...notifications, newNotification]))
  }

  if (!mounted) return null

  return (
    <DashboardLayout role="faculty">
      <motion.div className="space-y-6" initial="hidden" animate="visible" variants={containerVariants}>
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold tracking-tight gradient-text">Manage Timetable</h1>
          <p className="text-muted-foreground">Upload and edit your teaching schedule to share with students</p>
        </motion.div>

        <Tabs defaultValue="view">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="view">View Timetable</TabsTrigger>
            <TabsTrigger value="edit">Edit Schedule</TabsTrigger>
            <TabsTrigger value="upload">Upload Timetable</TabsTrigger>
          </TabsList>

          <TabsContent value="view" className="mt-6">
            <motion.div variants={itemVariants}>
              <Card className="bg-card card-hover-effect">
                <CardHeader>
                  <CardTitle>Current Timetable</CardTitle>
                  <CardDescription>Your teaching schedule for the semester</CardDescription>
                </CardHeader>
                <CardContent>
                  {timetable ? (
                    <div className="space-y-6">
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        <img
                          src={timetable.timetableUrl || "/placeholder.svg?height=400&width=600"}
                          alt="Timetable"
                          className="max-h-full max-w-full object-contain rounded-lg"
                        />
                      </div>

                      <div className="space-y-4">
                        {days.map((day) => (
                          <motion.div key={day} variants={itemVariants} whileHover={{ scale: 1.01 }}>
                            <h3 className="font-medium text-lg">{day}</h3>
                            {timetable.timetableData[day] && timetable.timetableData[day].length > 0 ? (
                              <div className="space-y-2 mt-2">
                                {timetable.timetableData[day].map((entry, index) => (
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
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">No timetable available. Please upload or create one.</p>
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Timetable
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="edit" className="mt-6">
            <motion.div variants={itemVariants}>
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle>Edit Schedule</CardTitle>
                  <CardDescription>Manage your weekly teaching schedule</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {days.map((day) => (
                      <motion.div key={day} className="space-y-2" variants={itemVariants}>
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium">{day}</h3>
                          <Button variant="outline" size="sm" onClick={() => handleAddEntry(day)}>
                            <Plus className="h-4 w-4 mr-1" />
                            Add Class
                          </Button>
                        </div>

                        {editedTimetable[day] && editedTimetable[day].length > 0 ? (
                          <div className="space-y-3">
                            {editedTimetable[day].map((entry, index) => (
                              <motion.div
                                key={index}
                                className="flex items-end gap-2"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <div className="flex-1 space-y-1">
                                  <Label htmlFor={`${day}-time-${index}`}>Time</Label>
                                  <Input
                                    id={`${day}-time-${index}`}
                                    value={entry.time}
                                    onChange={(e) => handleEntryChange(day, index, "time", e.target.value)}
                                    placeholder="e.g. 9:00 AM - 11:00 AM"
                                  />
                                </div>
                                <div className="flex-1 space-y-1">
                                  <Label htmlFor={`${day}-course-${index}`}>Course/Activity</Label>
                                  <Input
                                    id={`${day}-course-${index}`}
                                    value={entry.course}
                                    onChange={(e) => handleEntryChange(day, index, "course", e.target.value)}
                                    placeholder="e.g. CS101: Intro to Programming"
                                  />
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleRemoveEntry(day, index)}
                                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                >
                                  <Trash className="h-4 w-4" />
                                </Button>
                              </motion.div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">No classes scheduled for {day}</p>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button onClick={handleSaveChanges} className="w-full">
                    Save Changes
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="upload" className="mt-6">
            <motion.div variants={itemVariants}>
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle>Upload Timetable</CardTitle>
                  <CardDescription>Upload an image of your timetable to share with students</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <motion.div
                      className="border-2 border-dashed border-border rounded-lg p-6 text-center"
                      whileHover={{ scale: 1.02, borderColor: "hsl(var(--primary))" }}
                      transition={{ duration: 0.3 }}
                    >
                      <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Drag and drop your timetable image here, or click to browse
                      </p>
                      <Input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        id="timetable-upload"
                        onChange={handleFileChange}
                      />
                      <Label
                        htmlFor="timetable-upload"
                        className="inline-block bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium cursor-pointer"
                      >
                        Select File
                      </Label>
                    </motion.div>

                    {selectedFile && (
                      <motion.div
                        className="bg-muted p-2 rounded-md flex items-center justify-between"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <span className="text-sm truncate">{selectedFile.name}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedFile(null)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    )}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button onClick={handleUpload} disabled={!selectedFile || isUploading} className="w-full">
                    {isUploading ? "Uploading..." : "Upload Timetable"}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </DashboardLayout>
  )
}

