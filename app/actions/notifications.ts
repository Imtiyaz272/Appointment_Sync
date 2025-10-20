"use server"

import { initialNotifications } from "@/lib/sample-data"

// Get notifications for a specific user
export async function getUserNotifications(userId: number, userRole: string) {
  try {
    // In a real app, this would fetch from a database
    // For now, we'll use the sample data
    const notifications = initialNotifications.filter(
      (notification) =>
        (notification.userId === userId && notification.userRole === userRole) ||
        notification.userId === 0 || // General notifications
        (userRole === "student" && notification.userRole === "student" && notification.userId === 0),
    )

    return { success: true, notifications }
  } catch (error) {
    console.error("Error fetching notifications:", error)
    return { success: false, error: "Failed to fetch notifications" }
  }
}

// Create a new notification
export async function createNotification(notification: {
  userId: number
  userRole: string
  message: string
}) {
  try {
    // Validate required fields
    if (notification.userId === undefined || !notification.userRole || !notification.message) {
      return { success: false, error: "Missing required fields" }
    }

    // In a real app, this would save to a database
    // For now, we'll simulate creating a new notification
    const newNotification = {
      id: Date.now(), // Generate a unique ID
      ...notification,
      read: false,
      timestamp: new Date().toISOString(),
    }

    return {
      success: true,
      notification: newNotification,
      message: "Notification created successfully",
    }
  } catch (error) {
    console.error("Error creating notification:", error)
    return { success: false, error: "Failed to create notification" }
  }
}

// Mark notification as read
export async function markNotificationAsRead(id: number) {
  try {
    // In a real app, this would update in a database
    // For now, we'll simulate updating a notification
    const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")
    const notificationIndex = notifications.findIndex((n: any) => n.id === id)

    if (notificationIndex === -1) {
      return { success: false, error: "Notification not found" }
    }

    notifications[notificationIndex].read = true
    localStorage.setItem("notifications", JSON.stringify(notifications))

    return {
      success: true,
      message: "Notification marked as read",
    }
  } catch (error) {
    console.error("Error updating notification:", error)
    return { success: false, error: "Failed to update notification" }
  }
}

