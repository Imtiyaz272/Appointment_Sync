# oop_classes.py
# Represents the core OOP structure for Appointment Sync project

class User:
    """Base class for both Students and Faculty"""
    def __init__(self, name, email, role):
        self.name = name
        self.email = email
        self.role = role
        self.is_logged_in = False

    def login(self):
        self.is_logged_in = True
        return f"{self.role} {self.name} logged in successfully"

    def logout(self):
        self.is_logged_in = False
        return f"{self.role} {self.name} logged out"


class Student(User):
    """Derived class representing a Student"""
    def __init__(self, name, email):
        super().__init__(name, email, role="Student")
        self.booked_appointments = []

    def book_appointment(self, faculty_name, date, time, topic):
        appointment = {
            "faculty": faculty_name,
            "date": date,
            "time": time,
            "topic": topic
        }
        self.booked_appointments.append(appointment)
        return f"Appointment with {faculty_name} on {date} at {time} booked successfully"

    def send_message(self, recipient, message):
        return f"Message sent to {recipient}: '{message}'"


class Faculty(User):
    """Derived class representing a Faculty"""
    def __init__(self, name, email):
        super().__init__(name, email, role="Faculty")
        self.availability = []

    def set_availability(self, day):
        self.availability.append(day)
        return f"{self.name} is available on {day}"

    def accept_appointment(self, student_name, topic):
        return f"Accepted appointment from {student_name} for topic: {topic}"
