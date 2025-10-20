import { type NextRequest, NextResponse } from "next/server"

// GET a specific appointment
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)

    // In a real app, this would fetch from a database
    // For now, we'll simulate fetching an appointment
    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
    const appointment = appointments.find((a: any) => a.id === id)

    if (!appointment) {
      return NextResponse.json({ error: "Appointment not found" }, { status: 404 })
    }

    return NextResponse.json({ appointment })
  } catch (error) {
    console.error("Error fetching appointment:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// PATCH to update an appointment status
export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const { status } = await request.json()

    if (!status || !["pending", "approved", "rejected", "completed", "cancelled"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 })
    }

    // In a real app, this would update in a database
    // For now, we'll simulate updating an appointment
    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
    const appointmentIndex = appointments.findIndex((a: any) => a.id === id)

    if (appointmentIndex === -1) {
      return NextResponse.json({ error: "Appointment not found" }, { status: 404 })
    }

    appointments[appointmentIndex].status = status
    localStorage.setItem("appointments", JSON.stringify(appointments))

    return NextResponse.json({
      appointment: appointments[appointmentIndex],
      message: "Appointment updated successfully",
    })
  } catch (error) {
    console.error("Error updating appointment:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// DELETE an appointment
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)

    // In a real app, this would delete from a database
    // For now, we'll simulate deleting an appointment
    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
    const appointmentIndex = appointments.findIndex((a: any) => a.id === id)

    if (appointmentIndex === -1) {
      return NextResponse.json({ error: "Appointment not found" }, { status: 404 })
    }

    appointments.splice(appointmentIndex, 1)
    localStorage.setItem("appointments", JSON.stringify(appointments))

    return NextResponse.json({
      message: "Appointment deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting appointment:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

