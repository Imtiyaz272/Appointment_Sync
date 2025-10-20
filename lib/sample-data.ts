// Sample data for the application

// Faculty members
export const facultyMembers = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul.patil@example.com",
    password: "faculty123",
    department: "Computer Science",
    role: "faculty",
    bio: "Professor of Computer Science with expertise in Artificial Intelligence and Machine Learning.",
    availableDays: ["Monday", "Wednesday", "Friday"],
    availableTimeSlots: {
      Monday: ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM"],
      Wednesday: ["10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "4:00 PM"],
      Friday: ["9:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "5:00 PM"],
    },
    isBusy: false,
    profileImage:
      "https://media.gettyimages.com/id/1765729065/photo/paris-france-lionel-messi-attends-the-67th-ballon-dor-ceremony-at-theatre-du-chatelet-on.jpg?s=612x612&w=0&k=20&c=JSJKDGZ1usOo0fegp5S-bY5mycEq8-JZ3rG8KrWcJr8=",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    password: "faculty123",
    department: "Electrical Engineering",
    role: "faculty",
    bio: "Associate Professor of Electrical Engineering specializing in Power Systems and Renewable Energy.",
    availableDays: ["Tuesday", "Thursday", "Friday"],
    availableTimeSlots: {
      Tuesday: ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM"],
      Thursday: ["10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM"],
      Friday: ["10:00 AM", "11:00 AM", "1:00 PM", "3:00 PM"],
    },
    isBusy: false,
    profileImage: "https://randomuser.me/api/portraits/women/42.jpg",
  },
  {
    id: 3,
    name: "Vikram Desai",
    email: "vikram.desai@example.com",
    password: "faculty123",
    department: "Mechanical Engineering",
    role: "faculty",
    bio: "Professor of Mechanical Engineering with research focus on Thermodynamics and Fluid Mechanics.",
    availableDays: ["Monday", "Tuesday", "Thursday"],
    availableTimeSlots: {
      Monday: ["9:00 AM", "10:00 AM", "2:00 PM", "3:00 PM", "4:00 PM"],
      Tuesday: ["11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM"],
      Thursday: ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM"],
    },
    isBusy: false,
    profileImage: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 4,
    name: "Anjali Mehta",
    email: "anjali.mehta@example.com",
    password: "faculty123",
    department: "Mathematics",
    role: "faculty",
    bio: "Associate Professor of Mathematics specializing in Applied Mathematics and Statistics.",
    availableDays: ["Wednesday", "Thursday", "Friday"],
    availableTimeSlots: {
      Wednesday: ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM"],
      Thursday: ["11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM"],
      Friday: ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM"],
    },
    isBusy: false,
    profileImage: "https://randomuser.me/api/portraits/women/68.jpg",
  },
]

// Students
export const students = [
  {
    id: 1,
    name: "Ashish Kumar",
    email: "ashish@example.com",
    password: "student123",
    role: "student",
    department: "Computer Science",
    year: "3rd Year",
    profileImage: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    id: 2,
    name: "Neha Singh",
    email: "neha.singh@example.com",
    password: "student123",
    role: "student",
    department: "Electrical Engineering",
    year: "2nd Year",
    profileImage: "https://randomuser.me/api/portraits/women/26.jpg",
  },
  {
    id: 3,
    name: "Raj Malhotra",
    email: "raj.malhotra@example.com",
    password: "student123",
    role: "student",
    department: "Mechanical Engineering",
    year: "4th Year",
    profileImage: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: 4,
    name: "Pooja Verma",
    email: "pooja.verma@example.com",
    password: "student123",
    role: "student",
    department: "Mathematics",
    year: "1st Year",
    profileImage: "https://randomuser.me/api/portraits/women/33.jpg",
  },
]

// Initial appointments
export const initialAppointments = [
  {
    id: 1,
    student: "Ashish Kumar",
    faculty: "Rahul Patil",
    facultyId: 1,
    date: "2025-04-02",
    time: "10:00 AM",
    status: "approved",
    subject: "Project Discussion",
    description: "Discussion about the final year project progress and next steps.",
  },
  {
    id: 2,
    student: "Ashish Kumar",
    faculty: "Rahul Patil",
    facultyId: 1,
    date: "2025-04-10",
    time: "2:30 PM",
    status: "pending",
    subject: "Thesis Review",
    description: "Review of thesis draft and feedback on methodology section.",
  },
  {
    id: 3,
    student: "Neha Singh",
    faculty: "Priya Sharma",
    facultyId: 2,
    date: "2025-04-05",
    time: "11:00 AM",
    status: "approved",
    subject: "Lab Report Discussion",
    description: "Review of recent lab experiment results and report formatting.",
  },
  {
    id: 4,
    student: "Raj Malhotra",
    faculty: "Vikram Desai",
    facultyId: 3,
    date: "2025-04-08",
    time: "2:00 PM",
    status: "pending",
    subject: "Research Guidance",
    description: "Discussion about potential research topics for final year project.",
  },
  {
    id: 5,
    student: "Pooja Verma",
    faculty: "Anjali Mehta",
    facultyId: 4,
    date: "2025-04-12",
    time: "10:00 AM",
    status: "approved",
    subject: "Doubt Clearing Session",
    description: "Clarification on complex mathematical concepts from recent lectures.",
  },
]

// Sample timetables for faculty
export const facultyTimetables = [
  {
    facultyId: 1,
    facultyName: "Rahul Patil",
    timetableUrl: "/timetables/rahul-patil-timetable.png",
    timetableData: {
      Monday: [
        { time: "8:00 AM - 9:00 AM", course: "CS101: Intro to Programming" },
        { time: "11:00 AM - 12:00 PM", course: "CS301: Artificial Intelligence" },
        { time: "1:00 PM - 2:00 PM", course: "Office Hours" },
        { time: "3:00 PM - 5:00 PM", course: "Research Work" },
      ],
      Tuesday: [
        { time: "10:00 AM - 12:00 PM", course: "Department Meeting" },
        { time: "2:00 PM - 4:00 PM", course: "CS401: Advanced Machine Learning" },
      ],
      Wednesday: [
        { time: "8:00 AM - 9:00 AM", course: "CS101: Intro to Programming" },
        { time: "12:00 PM - 1:00 PM", course: "Office Hours" },
        { time: "3:00 PM - 5:00 PM", course: "CS501: Research Seminar" },
      ],
      Thursday: [
        { time: "9:00 AM - 11:00 AM", course: "Research Work" },
        { time: "1:00 PM - 3:00 PM", course: "Faculty Meeting" },
      ],
      Friday: [
        { time: "8:00 AM - 9:00 AM", course: "CS101: Intro to Programming" },
        { time: "10:00 AM - 12:00 PM", course: "CS301: Artificial Intelligence" },
        { time: "1:00 PM - 2:00 PM", course: "Office Hours" },
      ],
    },
  },
  {
    facultyId: 2,
    facultyName: "Priya Sharma",
    timetableUrl: "/timetables/priya-sharma-timetable.png",
    timetableData: {
      Monday: [
        { time: "9:00 AM - 11:00 AM", course: "Research Work" },
        { time: "1:00 PM - 3:00 PM", course: "EE201: Circuit Analysis" },
      ],
      Tuesday: [
        { time: "8:00 AM - 10:00 AM", course: "EE101: Basic Electrical Engineering" },
        { time: "12:00 PM - 1:00 PM", course: "Office Hours" },
        { time: "3:00 PM - 5:00 PM", course: "EE301: Power Systems" },
      ],
      Wednesday: [
        { time: "10:00 AM - 12:00 PM", course: "Department Meeting" },
        { time: "2:00 PM - 4:00 PM", course: "Research Work" },
      ],
      Thursday: [
        { time: "8:00 AM - 10:00 AM", course: "EE101: Basic Electrical Engineering" },
        { time: "12:00 PM - 1:00 PM", course: "Office Hours" },
        { time: "3:00 PM - 5:00 PM", course: "EE401: Renewable Energy Systems" },
      ],
      Friday: [
        { time: "9:00 AM - 11:00 AM", course: "EE201: Circuit Analysis" },
        { time: "12:00 PM - 2:00 PM", course: "Faculty Meeting" },
        { time: "3:00 PM - 4:00 PM", course: "Office Hours" },
      ],
    },
  },
  {
    facultyId: 3,
    facultyName: "Vikram Desai",
    timetableUrl: "/timetables/vikram-desai-timetable.png",
    timetableData: {
      Monday: [
        { time: "8:00 AM - 10:00 AM", course: "ME101: Engineering Mechanics" },
        { time: "11:00 AM - 1:00 PM", course: "ME301: Thermodynamics" },
        { time: "2:00 PM - 3:00 PM", course: "Office Hours" },
      ],
      Tuesday: [
        { time: "9:00 AM - 11:00 AM", course: "ME201: Fluid Mechanics" },
        { time: "12:00 PM - 1:00 PM", course: "Office Hours" },
        { time: "2:00 PM - 4:00 PM", course: "Department Meeting" },
      ],
      Wednesday: [
        { time: "10:00 AM - 12:00 PM", course: "Research Work" },
        { time: "2:00 PM - 4:00 PM", course: "ME401: Advanced Thermodynamics" },
      ],
      Thursday: [
        { time: "8:00 AM - 10:00 AM", course: "ME101: Engineering Mechanics" },
        { time: "11:00 AM - 1:00 PM", course: "ME201: Fluid Mechanics" },
        { time: "2:00 PM - 3:00 PM", course: "Office Hours" },
      ],
      Friday: [
        { time: "9:00 AM - 11:00 AM", course: "Research Work" },
        { time: "1:00 PM - 3:00 PM", course: "Faculty Meeting" },
      ],
    },
  },
  {
    facultyId: 4,
    facultyName: "Anjali Mehta",
    timetableUrl: "/timetables/anjali-mehta-timetable.png",
    timetableData: {
      Monday: [
        { time: "10:00 AM - 12:00 PM", course: "Research Work" },
        { time: "2:00 PM - 4:00 PM", course: "MA401: Advanced Statistics" },
      ],
      Tuesday: [
        { time: "9:00 AM - 11:00 AM", course: "MA101: Calculus" },
        { time: "1:00 PM - 3:00 PM", course: "Department Meeting" },
      ],
      Wednesday: [
        { time: "8:00 AM - 10:00 AM", course: "MA201: Linear Algebra" },
        { time: "11:00 AM - 12:00 PM", course: "Office Hours" },
        { time: "2:00 PM - 4:00 PM", course: "MA301: Probability Theory" },
      ],
      Thursday: [
        { time: "9:00 AM - 11:00 AM", course: "MA101: Calculus" },
        { time: "12:00 PM - 1:00 PM", course: "Office Hours" },
        { time: "2:00 PM - 4:00 PM", course: "MA201: Linear Algebra" },
      ],
      Friday: [
        { time: "8:00 AM - 10:00 AM", course: "MA301: Probability Theory" },
        { time: "11:00 AM - 12:00 PM", course: "Office Hours" },
        { time: "1:00 PM - 3:00 PM", course: "Faculty Meeting" },
      ],
    },
  },
]

// Sample notifications
export const initialNotifications = [
  {
    id: 1,
    userId: 1, // Ashish Kumar
    userRole: "student",
    message: "Your appointment with Rahul Patil on April 2nd has been approved.",
    read: false,
    timestamp: "2025-03-30T10:30:00Z",
  },
  {
    id: 2,
    userId: 1, // Rahul Patil (faculty)
    userRole: "faculty",
    message: "New appointment request from Ashish Kumar for April 10th.",
    read: true,
    timestamp: "2025-03-29T14:15:00Z",
  },
  {
    id: 3,
    userId: 0, // All students
    userRole: "student",
    message: "Faculty member Vikram Desai is currently unavailable for appointments.",
    read: false,
    timestamp: "2025-03-31T09:15:00Z",
  },
]

// Sample direct messages between students and faculty
export const initialDirectMessages = [
  {
    id: 1,
    studentId: 1, // Ashish Kumar
    facultyId: 1, // Rahul Patil
    messages: [
      {
        id: 1,
        sender: "student",
        content: "Hello Professor, I had a question about the AI project we discussed last week.",
        timestamp: "2025-03-28T14:30:00Z",
        read: true,
      },
      {
        id: 2,
        sender: "faculty",
        content: "Hi Ashish, sure. What specific aspect of the project are you having trouble with?",
        timestamp: "2025-03-28T15:45:00Z",
        read: true,
      },
      {
        id: 3,
        sender: "student",
        content:
          "I'm struggling with implementing the neural network architecture we discussed. Could we schedule a quick meeting to go over it?",
        timestamp: "2025-03-28T16:10:00Z",
        read: true,
      },
      {
        id: 4,
        sender: "faculty",
        content:
          "Of course. Why don't you book an appointment through the system for next week? I have some availability on Monday and Wednesday.",
        timestamp: "2025-03-28T16:30:00Z",
        read: false,
      },
    ],
  },
  {
    id: 2,
    studentId: 2, // Neha Singh
    facultyId: 2, // Priya Sharma
    messages: [
      {
        id: 1,
        sender: "student",
        content: "Good morning Professor Sharma, I wanted to ask about the lab report submission deadline.",
        timestamp: "2025-03-29T09:15:00Z",
        read: true,
      },
      {
        id: 2,
        sender: "faculty",
        content: "Good morning Neha. The deadline is this Friday at 5 PM. Do you need an extension?",
        timestamp: "2025-03-29T10:20:00Z",
        read: true,
      },
      {
        id: 3,
        sender: "student",
        content: "No, I should be able to complete it by then. Thank you for confirming!",
        timestamp: "2025-03-29T10:45:00Z",
        read: true,
      },
    ],
  },
]

// Chatbot FAQ database
export const chatbotFAQs = [
  {
    question: "How do I book an appointment?",
    answer:
      "To book an appointment, navigate to the 'Book Appointment' page from your student dashboard. Select a faculty member, choose an available date and time, and fill in the appointment details.",
  },
  {
    question: "How can I cancel my appointment?",
    answer:
      "You can cancel your appointment by going to the 'Upcoming' page, finding the appointment you wish to cancel, and clicking the cancel button.",
  },
  {
    question: "What should I do if a faculty member is busy?",
    answer:
      "If a faculty member is marked as busy, they are temporarily unavailable for appointments. You can either wait until they become available again or book an appointment with another faculty member.",
  },
  {
    question: "How do I view a faculty member's timetable?",
    answer:
      "When booking an appointment, select a faculty member and then click on the 'View Timetable' tab to see their teaching schedule.",
  },
  {
    question: "Can I reschedule an approved appointment?",
    answer:
      "Yes, you can reschedule an approved appointment by canceling the current one and booking a new appointment at your preferred time.",
  },
  {
    question: "How will I know if my appointment is approved?",
    answer:
      "You will receive a notification when a faculty member approves or rejects your appointment request. You can also check the status on the 'Upcoming' page.",
  },
  {
    question: "How do I set my availability as a faculty member?",
    answer:
      "As a faculty member, go to the 'Availability' page where you can set your weekly schedule and block specific dates when you are not available.",
  },
  {
    question: "How do I upload my timetable as a faculty member?",
    answer:
      "Faculty members can upload their timetable by going to the 'Timetable' page and using the upload feature. You can also manually enter your schedule.",
  },
  {
    question: "What happens when I mark myself as busy?",
    answer:
      "When you mark yourself as busy, students will be notified, and they won't be able to book new appointments with you until you mark yourself as available again.",
  },
  {
    question: "How do I message a faculty member directly?",
    answer:
      "Students can send direct messages to faculty members through the 'Messages' section. Select the faculty member you wish to contact and start a conversation.",
  },
  {
    question: "Where can I see my appointment history?",
    answer:
      "Both students and faculty can view their appointment history by going to the 'History' page in their dashboard.",
  },
  {
    question: "How do I update my profile information?",
    answer: "You can update your profile information by going to the 'Settings' page in your dashboard.",
  },
]

