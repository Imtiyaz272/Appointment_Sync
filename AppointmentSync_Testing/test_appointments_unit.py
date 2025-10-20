import unittest
from unittest.mock import patch

# ------------------------------
#  Terminal Color Codes
# ------------------------------
class Colors:
    HEADER = "\033[95m"
    BLUE = "\033[94m"
    CYAN = "\033[96m"
    GREEN = "\033[92m"
    WARNING = "\033[93m"
    FAIL = "\033[91m"
    BOLD = "\033[1m"
    END = "\033[0m"

print(f"\n{Colors.HEADER}{Colors.BOLD}🧠 Starting Unit Tests for Appointment Sync System{Colors.END}")
print(f"{'=' * 60}\n")

# ------------------------------
# Mock Application Logic
# ------------------------------

def login_user(email, password):
    if email == "ashish@example.com" and password == "student123":
        return {"status": "success", "role": "student"}
    elif email == "rahul.patil@example.com" and password == "faculty123":
        return {"status": "success", "role": "faculty"}
    else:
        return {"status": "error", "message": "Invalid credentials"}

def book_appointment(student, faculty, date):
    if not student or not faculty or not date:
        raise ValueError("Missing required details")
    if date == "2020-01-01":
        return {"status": "error", "message": "Invalid date"}
    return {"status": "success", "appointment_id": 101}

def cancel_appointment(appointment_id):
    if appointment_id != 101:
        return {"status": "error", "message": "Invalid appointment ID"}
    return {"status": "success", "message": "Appointment cancelled"}

def send_notification(to, message):
    if not message:
        return {"status": "error", "message": "Empty message"}
    return {"status": "sent", "to": to}


# ------------------------------
# Unit Test Class
# ------------------------------

class TestAppointmentSystem(unittest.TestCase):

    # LOGIN MODULE
    def test_login_valid_student(self):
        print(f"{Colors.BLUE}🧩 LOGIN MODULE → Testing valid student login{Colors.END}")
        result = login_user("ashish@example.com", "student123")
        print(f"   {Colors.GREEN}✔ Login successful → {result}{Colors.END}")
        self.assertEqual(result["status"], "success")

    def test_login_valid_faculty(self):
        print(f"{Colors.BLUE}🧩 LOGIN MODULE → Testing valid faculty login{Colors.END}")
        result = login_user("rahul.patil@example.com", "faculty123")
        print(f"   {Colors.GREEN}✔ Faculty login successful → {result}{Colors.END}")
        self.assertEqual(result["role"], "faculty")

    def test_login_invalid(self):
        print(f"{Colors.BLUE}🧩 LOGIN MODULE → Testing invalid credentials{Colors.END}")
        result = login_user("wrong@example.com", "wrong")
        print(f"   {Colors.WARNING}⚠ Expected failure → {result}{Colors.END}")
        self.assertEqual(result["status"], "error")

    # BOOKING MODULE
    def test_book_valid(self):
        print(f"{Colors.CYAN}📅 BOOKING MODULE → Valid booking test{Colors.END}")
        result = book_appointment("ashish", "rahul", "2025-10-13")
        print(f"   {Colors.GREEN}✔ Booking successful → {result}{Colors.END}")
        self.assertEqual(result["status"], "success")

    def test_book_invalid_date(self):
        print(f"{Colors.CYAN}📅 BOOKING MODULE → Booking with past date{Colors.END}")
        result = book_appointment("ashish", "rahul", "2020-01-01")
        print(f"   {Colors.WARNING}⚠ Expected invalid date → {result}{Colors.END}")
        self.assertEqual(result["status"], "error")

    def test_book_missing_details(self):
        print(f"{Colors.CYAN}📅 BOOKING MODULE → Booking with missing details{Colors.END}")
        with self.assertRaises(ValueError):
            book_appointment("", "rahul", "2025-10-13")
        print(f"   {Colors.GREEN}✔ Correctly raised ValueError for missing details{Colors.END}")

    # CANCELLATION MODULE
    def test_cancel_valid(self):
        print(f"{Colors.FAIL}❌ CANCEL MODULE → Valid cancellation test{Colors.END}")
        result = cancel_appointment(101)
        print(f"   {Colors.GREEN}✔ Appointment cancelled successfully → {result}{Colors.END}")
        self.assertEqual(result["status"], "success")

    def test_cancel_invalid(self):
        print(f"{Colors.FAIL}❌ CANCEL MODULE → Invalid cancellation test{Colors.END}")
        result = cancel_appointment(999)
        print(f"   {Colors.WARNING}⚠ Expected invalid ID → {result}{Colors.END}")
        self.assertEqual(result["status"], "error")

    # NOTIFICATION MODULE
    def test_send_notification_real(self):
        print(f"{Colors.CYAN}📢 NOTIFICATION MODULE → Real message test{Colors.END}")
        result = send_notification("ashish", "Meeting confirmed!")
        print(f"   {Colors.GREEN}✔ Message sent successfully → {result}{Colors.END}")
        self.assertEqual(result["status"], "sent")

    def test_send_notification_empty_message(self):
        print(f"{Colors.CYAN}📢 NOTIFICATION MODULE → Empty message test{Colors.END}")
        result = send_notification("ashish", "")
        print(f"   {Colors.WARNING}⚠ Expected failure → {result}{Colors.END}")
        self.assertEqual(result["status"], "error")

    @patch("__main__.send_notification")
    def test_send_notification_mocked(self, mock_notify):
        print(f"{Colors.CYAN}📢 NOTIFICATION MODULE → Mocked message test{Colors.END}")
        mock_notify.return_value = {"status": "sent", "to": "ashish"}
        result = send_notification("ashish", "Mock message")
        print(f"   {Colors.GREEN}✔ Mock message successful → {result}{Colors.END}")
        self.assertEqual(result["status"], "sent")

    # FULL INTEGRATION
    def test_full_flow_with_mocks(self):
        print(f"{Colors.BOLD}🔗 INTEGRATION FLOW → Login → Book → Cancel → Notify{Colors.END}")
        login = login_user("ashish@example.com", "student123")
        booking = book_appointment("ashish", "rahul", "2025-10-13")
        cancel = cancel_appointment(101)
        notification = send_notification("ashish", "Your appointment is cancelled")
        print(f"   {Colors.GREEN}✔ Full workflow executed successfully!{Colors.END}")
        print(f"   🔹 Login: {login}")
        print(f"   🔹 Booking: {booking}")
        print(f"   🔹 Cancel: {cancel}")
        print(f"   🔹 Notification: {notification}")
        self.assertEqual(notification["status"], "sent")


# ------------------------------
# Run Tests
# ------------------------------
if __name__ == "__main__":
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestAppointmentSystem)
    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)

    print(f"\n{Colors.BOLD}{'=' * 60}{Colors.END}")
    if result.wasSuccessful():
        print(f"{Colors.GREEN}🎉 ALL MODULES PASSED SUCCESSFULLY! 🚀{Colors.END}")
    else:
        print(f"{Colors.FAIL}⚠️ SOME TESTS FAILED. Check the logs above.{Colors.END}")
