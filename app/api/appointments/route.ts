import { type NextRequest, NextResponse } from "next/server"
import { initialAppointments } from "@/lib/sample-data"

// GET all appointments
export async function GET(request: NextRequest) {
  try {
    // In a real app, this would fetch from a database
    // For now, we'll use the sample data
    return NextResponse.json({ appointments: initialAppointments })
  } catch (error) {
    console.error("Error fetching appointments:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST a new appointment
export async function POST(request: NextRequest) {
  try {
    const appointmentData = await request.json()

    // Validate required fields
    if (
      !appointmentData.student ||
      !appointmentData.faculty ||
      !appointmentData.date ||
      !appointmentData.time ||
      !appointmentData.subject
    ) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // In a real app, this would save to a database
    // For now, we'll simulate creating a new appointment
    const newAppointment = {
      id: Date.now(), // Generate a unique ID
      ...appointmentData,
      status: "pending", // New appointments are always pending
    }

    return NextResponse.json(
      {
        appointment: newAppointment,
        message: "Appointment created successfully",
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error creating appointment:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

