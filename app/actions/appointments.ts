"use server"

import { initialAppointments } from "@/lib/sample-data"

// Get all appointments
export async function getAppointments() {
  try {
    // In a real app, this would fetch from a database
    // For now, we'll use the sample data
    return { success: true, appointments: initialAppointments }
  } catch (error) {
    console.error("Error fetching appointments:", error)
    return { success: false, error: "Failed to fetch appointments" }
  }
}

// Create a new appointment
export async function createAppointment(appointmentData: {
  student: string
  faculty: string
  facultyId: number
  date: string
  time: string
  subject: string
  description?: string
}) {
  try {
    // Validate required fields
    if (
      !appointmentData.student ||
      !appointmentData.faculty ||
      !appointmentData.date ||
      !appointmentData.time ||
      !appointmentData.subject
    ) {
      return { success: false, error: "Missing required fields" }
    }

    // In a real app, this would save to a database
    // For now, we'll simulate creating a new appointment
    const newAppointment = {
      id: Date.now(), // Generate a unique ID
      ...appointmentData,
      status: "pending", // New appointments are always pending
    }

    return {
      success: true,
      appointment: newAppointment,
      message: "Appointment created successfully",
    }
  } catch (error) {
    console.error("Error creating appointment:", error)
    return { success: false, error: "Failed to create appointment" }
  }
}

// Update an appointment status
export async function updateAppointmentStatus(id: number, status: string) {
  try {
    if (!status || !["pending", "approved", "rejected", "completed", "cancelled"].includes(status)) {
      return { success: false, error: "Invalid status" }
    }

    // In a real app, this would update in a database
    // For now, we'll simulate updating an appointment
    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
    const appointmentIndex = appointments.findIndex((a: any) => a.id === id)

    if (appointmentIndex === -1) {
      return { success: false, error: "Appointment not found" }
    }

    appointments[appointmentIndex].status = status
    localStorage.setItem("appointments", JSON.stringify(appointments))

    return {
      success: true,
      appointment: appointments[appointmentIndex],
      message: "Appointment updated successfully",
    }
  } catch (error) {
    console.error("Error updating appointment:", error)
    return { success: false, error: "Failed to update appointment" }
  }
}

// Delete an appointment
export async function deleteAppointment(id: number) {
  try {
    // In a real app, this would delete from a database
    // For now, we'll simulate deleting an appointment
    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
    const appointmentIndex = appointments.findIndex((a: any) => a.id === id)

    if (appointmentIndex === -1) {
      return { success: false, error: "Appointment not found" }
    }

    appointments.splice(appointmentIndex, 1)
    localStorage.setItem("appointments", JSON.stringify(appointments))

    return {
      success: true,
      message: "Appointment deleted successfully",
    }
  } catch (error) {
    console.error("Error deleting appointment:", error)
    return { success: false, error: "Failed to delete appointment" }
  }
}

