"use client"

import { useState, useEffect, useRef } from "react"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { chatbotFAQs, facultyMembers, initialDirectMessages } from "@/lib/sample-data"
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

export default function StudentMessages() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState("")
  const [directMessages, setDirectMessages] = useState<DirectMessageThread[]>([])
  const [selectedFaculty, setSelectedFaculty] = useState<number | null>(null)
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
    const storedMessages = localStorage.getItem("chatMessages")
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages))
    } else {
      const initialMessage: Message = {
        id: 1,
        sender: "bot",
        content:
          "Hello! How can I assist you today? You can ask me about booking appointments, faculty availability, or any other questions about the system.",
        timestamp: new Date().toISOString(),
      }
      setMessages([initialMessage])
      localStorage.setItem("chatMessages", JSON.stringify([initialMessage]))
    }

    // Load direct messages
    const storedDirectMessages = localStorage.getItem("directMessages")
    if (storedDirectMessages) {
      setDirectMessages(JSON.parse(storedDirectMessages))
    } else {
      // Filter messages for the current user
      const userMessages = initialDirectMessages.filter((thread) => thread.studentId === userId)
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
  }, [messages, directMessages, selectedFaculty])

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
    localStorage.setItem("chatMessages", JSON.stringify(updatedMessages))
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
      localStorage.setItem("chatMessages", JSON.stringify(finalMessages))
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

    // Default responses based on common topics
    if (query.includes("appointment") && query.includes("book")) {
      return "To book an appointment, go to the 'Book Appointment' page from your dashboard. You can select a faculty member, choose an available date and time, and provide details about your meeting."
    } else if (query.includes("appointment") && query.includes("cancel")) {
      return "You can cancel an appointment by going to the 'Upcoming' page and finding the appointment you wish to cancel."
    } else if (query.includes("faculty") && (query.includes("busy") || query.includes("available"))) {
      return "You can see faculty availability on the dashboard or when booking an appointment. If a faculty member is marked as busy, they are temporarily not accepting appointments."
    } else if (query.includes("timetable") || query.includes("schedule")) {
      return "You can view a faculty member's teaching schedule when booking an appointment. Select the faculty member and click on the 'View Timetable' tab."
    } else if (query.includes("message") && query.includes("faculty")) {
      return "You can send direct messages to faculty members through the 'Direct Messages' tab in the Messages section. Select the faculty member you wish to contact and start a conversation."
    } else if (query.includes("hello") || query.includes("hi") || query.includes("hey")) {
      return "Hello! How can I help you today? Feel free to ask me any questions about appointments, faculty availability, or using the system."
    } else if (query.includes("thank")) {
      return "You're welcome! Is there anything else I can help you with?"
    } else {
      return "I'm not sure I understand your question. You can ask me about booking appointments, faculty availability, timetables, or other features of the appointment system."
    }
  }

  const handleSendDirectMessage = () => {
    if (!selectedFaculty || directMessageInput.trim() === "") return

    // Find existing thread or create new one
    const thread = directMessages.find((t) => t.facultyId === selectedFaculty && t.studentId === userId)

    const newMessage = {
      id: thread ? thread.messages.length + 1 : 1,
      sender: "student" as const,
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
        studentId: userId || 0,
        facultyId: selectedFaculty,
        messages: [newMessage],
      }
      updatedThreads = [...directMessages, newThread]
    }

    setDirectMessages(updatedThreads)
    localStorage.setItem("directMessages", JSON.stringify(updatedThreads))
    setDirectMessageInput("")
  }

  const getCurrentThreadMessages = () => {
    if (!selectedFaculty) return []
    const thread = directMessages.find((t) => t.facultyId === selectedFaculty && t.studentId === userId)
    return thread ? thread.messages : []
  }

  const getFacultyName = (id: number) => {
    const faculty = facultyMembers.find((f) => f.id === id)
    return faculty ? faculty.name : "Faculty"
  }

  const getFacultyImage = (id: number) => {
    const faculty = facultyMembers.find((f) => f.id === id)
    return faculty ? faculty.profileImage : ""
  }

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight gradient-text">Messages</h1>
          <p className="text-muted-foreground">Chat with our AI assistant or message faculty members directly</p>
        </div>

        <Tabs defaultValue="chatbot" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="chatbot">AI Assistant</TabsTrigger>
            <TabsTrigger value="direct">Direct Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="chatbot" className="mt-6">
            <Card className="bg-card">
              <CardHeader>
                <CardTitle>Chat Assistant</CardTitle>
                <CardDescription>
                  Get instant answers to your questions about appointments and scheduling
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
                                <AvatarFallback>U</AvatarFallback>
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
                  <CardTitle>Faculty Members</CardTitle>
                  <CardDescription>Select a faculty member to message</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {facultyMembers.map((faculty) => (
                      <div
                        key={faculty.id}
                        className={`flex items-center gap-3 p-2 rounded-md cursor-pointer transition-colors ${
                          selectedFaculty === faculty.id ? "bg-primary/10" : "hover:bg-muted"
                        }`}
                        onClick={() => setSelectedFaculty(faculty.id)}
                      >
                        <Avatar>
                          <AvatarImage src={faculty.profileImage} alt={faculty.name} />
                          <AvatarFallback>{faculty.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{faculty.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{faculty.department}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card md:col-span-2">
                {selectedFaculty ? (
                  <>
                    <CardHeader className="border-b">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={getFacultyImage(selectedFaculty)} alt={getFacultyName(selectedFaculty)} />
                          <AvatarFallback>{getFacultyName(selectedFaculty).charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{getFacultyName(selectedFaculty)}</CardTitle>
                          <CardDescription>
                            {facultyMembers.find((f) => f.id === selectedFaculty)?.department}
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
                                className={`flex ${message.sender === "student" ? "justify-end" : "justify-start"}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <div
                                  className={`flex items-end space-x-2 ${
                                    message.sender === "student" ? "flex-row-reverse" : "flex-row"
                                  }`}
                                >
                                  <Avatar className="w-8 h-8">
                                    {message.sender === "student" ? (
                                      <AvatarFallback>
                                        <User className="h-4 w-4" />
                                      </AvatarFallback>
                                    ) : (
                                      <>
                                        <AvatarImage
                                          src={getFacultyImage(selectedFaculty)}
                                          alt={getFacultyName(selectedFaculty)}
                                        />
                                        <AvatarFallback>{getFacultyName(selectedFaculty).charAt(0)}</AvatarFallback>
                                      </>
                                    )}
                                  </Avatar>
                                  <div
                                    className={`max-w-[80%] rounded-lg p-3 ${
                                      message.sender === "student" ? "bg-primary text-primary-foreground" : "bg-muted"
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
                          placeholder={`Message ${getFacultyName(selectedFaculty)}...`}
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
                    <p>Select a faculty member to start messaging</p>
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

