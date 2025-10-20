"use server"

import { facultyMembers, students } from "@/lib/sample-data"
import { cookies } from "next/headers"

export async function login(email: string, password: string, role: string) {
  try {
    // Validate input
    if (!email || !password || !role) {
      return { success: false, error: "Email, password, and role are required" }
    }

    // Check credentials based on role
    let user = null
    if (role === "student") {
      user = students.find((s) => s.email === email && s.password === password)
    } else if (role === "faculty") {
      user = facultyMembers.find((f) => f.email === email && f.password === password)
    }

    if (!user) {
      return { success: false, error: "Invalid credentials" }
    }

    // Create a sanitized user object without password
    const sanitizedUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      ...(user.year && { year: user.year }),
      ...(user.bio && { bio: user.bio }),
      ...(user.profileImage && { profileImage: user.profileImage }),
    }

    // In a real app, you would set a secure HTTP-only cookie here
    // For demo purposes, we'll just return the user
    return { success: true, user: sanitizedUser }
  } catch (error) {
    console.error("Login error:", error)
    return { success: false, error: "Internal server error" }
  }
}

export async function logout() {
  try {
    // In a real app, you would clear the auth cookie
    cookies().delete("auth")
    return { success: true }
  } catch (error) {
    console.error("Logout error:", error)
    return { success: false, error: "Internal server error" }
  }
}

