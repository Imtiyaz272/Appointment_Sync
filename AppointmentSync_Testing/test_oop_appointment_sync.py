# test_oop_appointment_sync.py
import unittest
from oop_classes import User, Student, Faculty


class TestAppointmentOOP(unittest.TestCase):

    def test_user_login_logout(self):
        user = User("Ashish", "ashish@example.com", "Student")
        self.assertEqual(user.login(), "Student Ashish logged in successfully")
        self.assertEqual(user.logout(), "Student Ashish logged out")

    def test_student_booking(self):
        student = Student("Ashish", "ashish@example.com")
        result = student.book_appointment("Rahul Patil", "15-Oct-2025", "10:00 AM", "DSA")
        self.assertIn("Rahul Patil", result)
        self.assertEqual(len(student.booked_appointments), 1)

    def test_student_message(self):
        student = Student("Ashish", "ashish@example.com")
        result = student.send_message("AI Assistant", "Hi, I have a question!")
        self.assertEqual(result, "Message sent to AI Assistant: 'Hi, I have a question!'")

    def test_faculty_availability(self):
        faculty = Faculty("Rahul Patil", "rahul.patil@example.com")
        result = faculty.set_availability("Tuesday")
        self.assertEqual(result, "Rahul Patil is available on Tuesday")
        self.assertIn("Tuesday", faculty.availability)

    def test_faculty_accept_appointment(self):
        faculty = Faculty("Rahul Patil", "rahul.patil@example.com")
        result = faculty.accept_appointment("Ashish", "DSA Discussion")
        self.assertEqual(result, "Accepted appointment from Ashish for topic: DSA Discussion")

    def test_inheritance_structure(self):
        student = Student("Ashish", "ashish@example.com")
        faculty = Faculty("Rahul", "rahul@example.com")
        self.assertIsInstance(student, User)
        self.assertIsInstance(faculty, User)


if __name__ == "__main__":
    print("\n🧠 Running OOP Testing for Appointment Sync Project...\n")
    unittest.main(verbosity=2)
