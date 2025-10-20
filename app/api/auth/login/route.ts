import { type NextRequest, NextResponse } from "next/server"
import { facultyMembers, students } from "@/lib/sample-data"

export async function POST(request: NextRequest) {
  try {
    const { email, password, role } = await request.json()

    // Validate input
    if (!email || !password || !role) {
      return NextResponse.json({ error: "Email, password, and role are required" }, { status: 400 })
    }

    // Check credentials based on role
    let user = null
    if (role === "student") {
      user = students.find((s) => s.email === email && s.password === password)
    } else if (role === "faculty") {
      user = facultyMembers.find((f) => f.email === email && f.password === password)
    }

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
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

    return NextResponse.json({ user: sanitizedUser })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

