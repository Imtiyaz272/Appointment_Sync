"use client"

import { useState, useEffect } from "react"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"

type Notification = {
  id: number
  userId: number
  userRole: string
  message: string
  read: boolean
  timestamp: string
}

export default function NotificationBell() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [currentUser, setCurrentUser] = useState<{ id: number; role: string } | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Get current user from localStorage
    const user = localStorage.getItem("user")
    if (user) {
      const parsedUser = JSON.parse(user)
      setCurrentUser({
        id: parsedUser.id,
        role: parsedUser.role,
      })
    }
  }, []) // Empty dependency array - only run once on mount

  useEffect(() => {
    if (!currentUser) return // Don't proceed if no user yet

    // Get notifications from localStorage
    const storedNotifications = localStorage.getItem("notifications")
    if (storedNotifications) {
      const parsedNotifications = JSON.parse(storedNotifications)

      // Filter notifications for the current user or general notifications
      const userNotifications = parsedNotifications.filter(
        (notification: Notification) =>
          (notification.userId === currentUser.id && notification.userRole === currentUser.role) ||
          notification.userId === 0 || // General notifications
          (currentUser.role === "student" && notification.userRole === "student" && notification.userId === 0), // Faculty busy notifications for all students
      )

      setNotifications(userNotifications)

      // Count unread notifications
      const unread = userNotifications.filter((notification: Notification) => !notification.read).length
      setUnreadCount(unread)
    }
  }, [currentUser]) // Only run when currentUser changes

  const markAllAsRead = () => {
    const updatedNotifications = notifications.map((notification) => ({
      ...notification,
      read: true,
    }))

    // Update local state
    setNotifications(updatedNotifications)
    setUnreadCount(0)

    // Update in localStorage (only mark as read for this user)
    const storedNotifications = localStorage.getItem("notifications")
    if (storedNotifications) {
      const allNotifications = JSON.parse(storedNotifications)

      // Mark as read only notifications for this user
      const updatedAllNotifications = allNotifications.map((notification: Notification) => {
        if (
          (notification.userId === currentUser?.id && notification.userRole === currentUser?.role) ||
          notification.userId === 0 ||
          (currentUser?.role === "student" && notification.userRole === "student" && notification.userId === 0)
        ) {
          return { ...notification, read: true }
        }
        return notification
      })

      localStorage.setItem("notifications", JSON.stringify(updatedAllNotifications))
    }
  }

  const markAsRead = (id: number) => {
    const updatedNotifications = notifications.map((notification) =>
      notification.id === id ? { ...notification, read: true } : notification,
    )

    // Update local state
    setNotifications(updatedNotifications)
    setUnreadCount(unreadCount - 1)

    // Update in localStorage
    const storedNotifications = localStorage.getItem("notifications")
    if (storedNotifications) {
      const allNotifications = JSON.parse(storedNotifications)
      const updatedAllNotifications = allNotifications.map((notification: Notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      )
      localStorage.setItem("notifications", JSON.stringify(updatedAllNotifications))
    }
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button variant="ghost" size="icon" className="relative">
            <motion.div
              animate={unreadCount > 0 ? { rotate: [0, -10, 10, -10, 10, 0] } : {}}
              transition={{ duration: 0.5, repeat: unreadCount > 0 ? 1 : 0 }}
            >
              <Bell className="h-5 w-5 text-blue-500" />
            </motion.div>
            <AnimatePresence>
              {unreadCount > 0 && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                >
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs animate-pulse"
                  >
                    {unreadCount}
                  </Badge>
                </motion.div>
              )}
            </AnimatePresence>
            <span className="sr-only">Notifications</span>
          </Button>
        </motion.div>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 border border-blue-500/20" align="end">
        <div className="flex items-center justify-between p-4 border-b border-blue-500/20">
          <h4 className="font-medium gradient-text">Notifications</h4>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-blue-500 hover:text-blue-400">
              Mark all as read
            </Button>
          )}
        </div>
        <ScrollArea className="h-80">
          {notifications.length > 0 ? (
            <div className="divide-y divide-blue-500/10">
              <AnimatePresence>
                {notifications.map((notification) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`p-4 ${!notification.read ? "bg-blue-500/5" : ""} hover:bg-blue-500/10 transition-colors cursor-pointer`}
                    onClick={() => !notification.read && markAsRead(notification.id)}
                  >
                    <p className="text-sm">{notification.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(notification.timestamp).toLocaleString()}
                    </p>
                    {!notification.read && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 absolute top-4 right-4 animate-pulse"></div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="p-4 text-center text-muted-foreground">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="py-8"
              >
                <Bell className="h-12 w-12 mx-auto text-muted-foreground/30 mb-3" />
                <p>No notifications</p>
              </motion.div>
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  )
}

