"use client"

import { useState, useEffect, useRef } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { chatbotFAQs, initialDirectMessages, students } from "@/lib/sample-data"
import { Bot, Send, User } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

type Message = {
  id: number
  sender: "user" | "bot"
  content: string
  timestamp: string
}

type DirectMessage = {
  id: number
  sender: "student" | "faculty"
  content: string
  timestamp: string
  read: boolean
}

type DirectMessageThread = {
  id: number
  studentId: number
  facultyId: number
  messages: DirectMessage[]
}

export default function FacultyMessages() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState("")
  const [directMessages, setDirectMessages] = useState<DirectMessageThread[]>([])
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null)
  const [directMessageInput, setDirectMessageInput] = useState("")
  const [userId, setUserId] = useState<number | null>(null)
  const [userName, setUserName] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const directMessageScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Get user from localStorage
    const user = localStorage.getItem("user")
    if (user) {
      const parsedUser = JSON.parse(user)
      setUserId(parsedUser.id)
      setUserName(parsedUser.name)
    }

    // Load messages from localStorage or initialize with a welcome message
    const storedMessages = localStorage.getItem("facultyChatMessages")
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages))
    } else {
      const initialMessage: Message = {
        id: 1,
        sender: "bot",
        content: "Welcome, Professor! How can I assist you with managing your appointments and availability today?",
        timestamp: new Date().toISOString(),
      }
      setMessages([initialMessage])
      localStorage.setItem("facultyChatMessages", JSON.stringify([initialMessage]))
    }

    // Load direct messages
    const storedDirectMessages = localStorage.getItem("directMessages")
    if (storedDirectMessages) {
      setDirectMessages(JSON.parse(storedDirectMessages))
    } else {
      // Filter messages for the current user
      const userMessages = initialDirectMessages.filter((thread) => thread.facultyId === userId)
      localStorage.setItem("directMessages", JSON.stringify(initialDirectMessages))
      setDirectMessages(userMessages)
    }
  }, [userId])

  useEffect(() => {
    // Scroll to bottom when messages change
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
    if (directMessageScrollRef.current) {
      directMessageScrollRef.current.scrollTop = directMessageScrollRef.current.scrollHeight
    }
  }, [messages, directMessages, selectedStudent])

  const handleSendMessage = () => {
    if (inputMessage.trim() === "") return

    const newUserMessage: Message = {
      id: messages.length + 1,
      sender: "user",
      content: inputMessage,
      timestamp: new Date().toISOString(),
    }

    const updatedMessages = [...messages, newUserMessage]
    setMessages(updatedMessages)
    localStorage.setItem("facultyChatMessages", JSON.stringify(updatedMessages))
    setInputMessage("")
    setIsTyping(true)

    // Simulate bot response with typing indicator
    setTimeout(() => {
      const botResponse: Message = {
        id: updatedMessages.length + 1,
        sender: "bot",
        content: generateBotResponse(inputMessage),
        timestamp: new Date().toISOString(),
      }
      const finalMessages = [...updatedMessages, botResponse]
      setMessages(finalMessages)
      localStorage.setItem("facultyChatMessages", JSON.stringify(finalMessages))
      setIsTyping(false)
    }, 1500)
  }

  const generateBotResponse = (userMessage: string): string => {
    // Convert to lowercase for easier matching
    const query = userMessage.toLowerCase()

    // Check for matches in the FAQ database
    for (const faq of chatbotFAQs) {
      // Create an array of keywords from the question
      const keywords = faq.question
        .toLowerCase()
        .split(" ")
        .filter((word) => word.length > 3) // Only consider words longer than 3 characters
        .map((word) => word.replace(/[?.,!]/g, "")) // Remove punctuation

      // Check if the query contains multiple keywords from the question
      const matchCount = keywords.filter((keyword) => query.includes(keyword)).length

      // If there's a good match (at least 2 keywords or 30% of keywords)
      if (matchCount >= 2 || matchCount >= keywords.length * 0.3) {
        return faq.answer
      }
    }

    // Faculty-specific responses
    if (query.includes("availability") || query.includes("available")) {
      return "You can manage your availability on the 'Availability' page. There you can set your weekly schedule and block specific dates when you're not available."
    } else if (query.includes("busy")) {
      return "You can mark yourself as busy using the toggle on your dashboard. This will notify students with pending appointments and prevent new bookings until you're available again."
    } else if (query.includes("appointment") && query.includes("approve")) {
      return "To approve appointment requests, go to the 'Appointments' page or use the dashboard where pending requests are displayed. Click the 'Approve' button for each request you want to accept."
    } else if (query.includes("appointment") && query.includes("reject")) {
      return "To reject appointment requests, go to the 'Appointments' page or use the dashboard where pending requests are displayed. Click the 'Reject' button for each request you want to decline."
    } else if (query.includes("timetable") || query.includes("schedule")) {
      return "You can upload and manage your teaching timetable on the 'Timetable' page. Students will be able to view this when booking appointments with you."
    } else if (query.includes("message") && query.includes("student")) {
      return "You can send direct messages to students through the 'Direct Messages' tab in the Messages section. Select the student you wish to contact and start a conversation."
    } else if (query.includes("hello") || query.includes("hi") || query.includes("hey")) {
      return "Hello Professor! How can I help you today? Feel free to ask me any questions about managing appointments, your availability, or using the system."
    } else if (query.includes("thank")) {
      return "You're welcome! Is there anything else I can help you with?"
    } else {
      return "I'm not sure I understand your question. You can ask me about managing appointments, setting your availability, uploading timetables, or other features of the appointment system."
    }
  }

  const handleSendDirectMessage = () => {
    if (!selectedStudent || directMessageInput.trim() === "") return

    // Find existing thread or create new one
    const thread = directMessages.find((t) => t.studentId === selectedStudent && t.facultyId === userId)

    const newMessage = {
      id: thread ? thread.messages.length + 1 : 1,
      sender: "faculty" as const,
      content: directMessageInput,
      timestamp: new Date().toISOString(),
      read: false,
    }

    let updatedThreads

    if (thread) {
      // Update existing thread
      updatedThreads = directMessages.map((t) =>
        t.id === thread!.id ? { ...t, messages: [...t.messages, newMessage] } : t,
      )
    } else {
      // Create new thread
      const newThread = {
        id: directMessages.length + 1,
        studentId: selectedStudent,
        facultyId: userId || 0,
        messages: [newMessage],
      }
      updatedThreads = [...directMessages, newThread]
    }

    setDirectMessages(updatedThreads)
    localStorage.setItem("directMessages", JSON.stringify(updatedThreads))
    setDirectMessageInput("")
  }

  const getCurrentThreadMessages = () => {
    if (!selectedStudent) return []
    const thread = directMessages.find((t) => t.studentId === selectedStudent && t.facultyId === userId)
    return thread ? thread.messages : []
  }

  const getStudentName = (id: number) => {
    const student = students.find((s) => s.id === id)
    return student ? student.name : "Student"
  }

  const getStudentImage = (id: number) => {
    const student = students.find((s) => s.id === id)
    return student ? student.profileImage : ""
  }

  // Get students who have messaged this faculty
  const getMessagedStudents = () => {
    const studentIds = new Set<number>()

    directMessages.forEach((thread) => {
      if (thread.facultyId === userId) {
        studentIds.add(thread.studentId)
      }
    })

    return students.filter((student) => studentIds.has(student.id) || student.id <= 3) // Show first 3 students by default
  }

  return (
    <DashboardLayout role="faculty">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight gradient-text">Faculty Assistant</h1>
          <p className="text-muted-foreground">
            Get assistance with managing appointments or message students directly
          </p>
        </div>

        <Tabs defaultValue="chatbot" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="chatbot">AI Assistant</TabsTrigger>
            <TabsTrigger value="direct">Direct Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="chatbot" className="mt-6">
            <Card className="bg-card">
              <CardHeader>
                <CardTitle>Faculty Assistant</CardTitle>
                <CardDescription>
                  Get help with managing appointments, availability, and student interactions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px] pr-4" ref={scrollAreaRef}>
                  <div className="space-y-4">
                    <AnimatePresence>
                      {messages.map((message) => (
                        <motion.div
                          key={message.id}
                          className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div
                            className={`flex items-end space-x-2 ${
                              message.sender === "user" ? "flex-row-reverse" : "flex-row"
                            }`}
                          >
                            <Avatar className="w-8 h-8">
                              {message.sender === "user" ? (
                                <AvatarFallback>F</AvatarFallback>
                              ) : (
                                <>
                                  <AvatarFallback>
                                    <Bot className="h-4 w-4" />
                                  </AvatarFallback>
                                </>
                              )}
                            </Avatar>
                            <div
                              className={`max-w-[80%] rounded-lg p-3 ${
                                message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                              }`}
                            >
                              <p className="text-sm">{message.content}</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {new Date(message.timestamp).toLocaleTimeString()}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                      {isTyping && (
                        <motion.div
                          className="flex justify-start"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                        >
                          <div className="flex items-end space-x-2">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback>
                                <Bot className="h-4 w-4" />
                              </AvatarFallback>
                            </Avatar>
                            <div className="max-w-[80%] rounded-lg p-3 bg-muted">
                              <div className="flex space-x-1">
                                <div
                                  className="w-2 h-2 rounded-full bg-primary animate-bounce"
                                  style={{ animationDelay: "0ms" }}
                                ></div>
                                <div
                                  className="w-2 h-2 rounded-full bg-primary animate-bounce"
                                  style={{ animationDelay: "300ms" }}
                                ></div>
                                <div
                                  className="w-2 h-2 rounded-full bg-primary animate-bounce"
                                  style={{ animationDelay: "600ms" }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleSendMessage()
                  }}
                  className="flex w-full items-center space-x-2"
                >
                  <Input
                    type="text"
                    placeholder="Type your message..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                  />
                  <Button type="submit" size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="direct" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-card md:col-span-1">
                <CardHeader>
                  <CardTitle>Students</CardTitle>
                  <CardDescription>Select a student to message</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {getMessagedStudents().map((student) => (
                      <div
                        key={student.id}
                        className={`flex items-center gap-3 p-2 rounded-md cursor-pointer transition-colors ${
                          selectedStudent === student.id ? "bg-primary/10" : "hover:bg-muted"
                        }`}
                        onClick={() => setSelectedStudent(student.id)}
                      >
                        <Avatar>
                          <AvatarImage src={student.profileImage} alt={student.name} />
                          <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{student.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{student.department}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card md:col-span-2">
                {selectedStudent ? (
                  <>
                    <CardHeader className="border-b">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={getStudentImage(selectedStudent)} alt={getStudentName(selectedStudent)} />
                          <AvatarFallback>{getStudentName(selectedStudent).charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{getStudentName(selectedStudent)}</CardTitle>
                          <CardDescription>
                            {students.find((s) => s.id === selectedStudent)?.department} -{" "}
                            {students.find((s) => s.id === selectedStudent)?.year}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <ScrollArea className="h-[300px] p-4" ref={directMessageScrollRef}>
                        <div className="space-y-4">
                          <AnimatePresence>
                            {getCurrentThreadMessages().map((message) => (
                              <motion.div
                                key={message.id}
                                className={`flex ${message.sender === "faculty" ? "justify-end" : "justify-start"}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <div
                                  className={`flex items-end space-x-2 ${
                                    message.sender === "faculty" ? "flex-row-reverse" : "flex-row"
                                  }`}
                                >
                                  <Avatar className="w-8 h-8">
                                    {message.sender === "faculty" ? (
                                      <AvatarFallback>
                                        <User className="h-4 w-4" />
                                      </AvatarFallback>
                                    ) : (
                                      <>
                                        <AvatarImage
                                          src={getStudentImage(selectedStudent)}
                                          alt={getStudentName(selectedStudent)}
                                        />
                                        <AvatarFallback>{getStudentName(selectedStudent).charAt(0)}</AvatarFallback>
                                      </>
                                    )}
                                  </Avatar>
                                  <div
                                    className={`max-w-[80%] rounded-lg p-3 ${
                                      message.sender === "faculty" ? "bg-primary text-primary-foreground" : "bg-muted"
                                    }`}
                                  >
                                    <p className="text-sm">{message.content}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                      {new Date(message.timestamp).toLocaleTimeString()}
                                    </p>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                          {getCurrentThreadMessages().length === 0 && (
                            <div className="text-center py-10 text-muted-foreground">
                              <p>No messages yet. Start a conversation!</p>
                            </div>
                          )}
                        </div>
                      </ScrollArea>
                    </CardContent>
                    <CardFooter className="border-t p-3">
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          handleSendDirectMessage()
                        }}
                        className="flex w-full items-center space-x-2"
                      >
                        <Input
                          type="text"
                          placeholder={`Message ${getStudentName(selectedStudent)}...`}
                          value={directMessageInput}
                          onChange={(e) => setDirectMessageInput(e.target.value)}
                        />
                        <Button type="submit" size="icon">
                          <Send className="h-4 w-4" />
                        </Button>
                      </form>
                    </CardFooter>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-[400px] text-muted-foreground">
                    <p>Select a student to start messaging</p>
                  </div>
                )}
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

