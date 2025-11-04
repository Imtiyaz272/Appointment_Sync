# 🚀 AppointmentSync - Local Development Setup Commands

## Prerequisites Installation

### 1. Install Node.js (if not installed)
```bash
# Download from https://nodejs.org/ (LTS version recommended)
# Or using chocolatey on Windows:
choco install nodejs

# Verify installation
node --version
npm --version
```

### 2. Install Python (for testing)
```bash
# Download from https://python.org/ (Python 3.8+)
# Verify installation
python --version
pip --version
```

### 3. Install MongoDB (if using local database)
```bash
# Download from https://www.mongodb.com/try/download/community
# Or using chocolatey:
choco install mongodb

# Start MongoDB service
mongod
```

## Project Setup Commands

### 1. Navigate to Project Directory
```bash
cd C:\Appoint
```

### 2. Install Node.js Dependencies
```bash
# Install all project dependencies
npm install

# If package.json doesn't exist, initialize and install common dependencies
npm init -y
npm install next react react-dom tailwindcss
npm install mongodb mongoose
npm install socket.io
npm install @next/font lucide-react
npm install -D @types/node typescript
```

### 3. Install Python Testing Dependencies
```bash
pip install selenium
pip install webdriver-manager
pip install pytest
pip install beautifulsoup4
pip install jinja2
```

### 4. Environment Configuration
```bash
# Create .env.local file with:
echo MONGODB_URI=mongodb://localhost:27017/appointmentsync > .env.local
echo NEXTAUTH_SECRET=your-secret-key-here >> .env.local
echo NEXTAUTH_URL=http://localhost:3000 >> .env.local
echo OPENAI_API_KEY=your-openai-api-key >> .env.local
```

## Running the Project

### 1. Start Development Server
```bash
# Start the Next.js development server
npm run dev

# Alternative if npm run dev doesn't work:
npx next dev

# Or if using a custom server:
node server.js
```

### 2. Access the Application
```
Open your browser and navigate to:
http://localhost:3000
```

### 3. Default Login Credentials
```
Student Login:
Email: ashish@example.com
Password: student123

Faculty Login:
Email: rahul.patil@example.com
Password: faculty123
```

## Database Setup (if needed)

### 1. Start MongoDB
```bash
# Start MongoDB daemon
mongod

# Or as Windows service:
net start MongoDB
```

### 2. Create Database Collections (optional)
```bash
# Connect to MongoDB
mongo

# Switch to appointmentsync database
use appointmentsync

# Create collections
db.users.insertOne({name: "test", email: "test@test.com"})
db.appointments.insertOne({title: "test appointment"})
```

## Running Tests

### 1. Run Individual Test Scripts
```bash
# Navigate to testing directory
cd AppointmentSync_Testing

# Run specific tests
python test_student_ai_message.py
python test_faculty_profile_update.py
python test_student_booking_final_perfect.py
python test_faculty_availability.py

# Run OOP tests
python test_oop_appointment_sync.py
python test_appointments_unit.py
```

### 2. Run Quality Assurance Suite
```bash
# Run SQM Stage 1 - Quality Planning
python test_quality_planning.py

# Run SQM Stage 2 - Quality Assurance
python test_quality_assurance.py

# Run SQM Stage 3 - Quality Control
python test_quality_control.py
```

### 3. View Test Reports
```bash
# Open generated HTML report
start sqm_reports/final_quality_control.html

# Or view screenshots
start screenshots/
```

## Production Build

### 1. Build for Production
```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

### 2. Docker Deployment (optional)
```bash
# Build Docker image
docker build -t appointmentsync .

# Run container
docker run -p 3000:3000 appointmentsync
```

## Troubleshooting Commands

### 1. Clear Cache and Reinstall
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rmdir /s node_modules
del package-lock.json
npm install
```

### 2. Update WebDriver
```bash
# Update Chrome WebDriver for tests
pip install --upgrade webdriver-manager
```

### 3. Port Issues
```bash
# Kill process on port 3000 (if port is busy)
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or use different port
npm run dev -- -p 3001
```

### 4. Database Connection Issues
```bash
# Check MongoDB status
mongod --version

# Restart MongoDB service
net stop MongoDB
net start MongoDB
```

## Quick Start (All-in-One)
```bash
# 1. Navigate to project
cd C:\Appoint

# 2. Install dependencies
npm install
pip install selenium webdriver-manager pytest beautifulsoup4 jinja2

# 3. Start MongoDB (in separate terminal)
mongod

# 4. Start development server
npm run dev

# 5. Open browser to http://localhost:3000
```

## Verification Steps

### 1. Check if Server is Running
```bash
# Test if server responds
curl http://localhost:3000
# Or open in browser: http://localhost:3000
```

### 2. Verify Database Connection
```bash
# Check MongoDB connection
mongo --eval "db.adminCommand('ismaster')"
```

### 3. Test Login Functionality
```bash
# Run basic test
python AppointmentSync_Testing/test_quality_planning.py
```

## Common URLs After Setup
- **Main App**: http://localhost:3000
- **Login Page**: http://localhost:3000/login
- **Student Dashboard**: http://localhost:3000/dashboard/student
- **Faculty Dashboard**: http://localhost:3000/dashboard/faculty
- **Book Appointment**: http://localhost:3000/dashboard/student/book
- **Messages**: http://localhost:3000/dashboard/student/messages
- **Settings**: http://localhost:3000/dashboard/student/settings

## Support
If you encounter issues:
1. Check that all dependencies are installed
2. Ensure MongoDB is running
3. Verify port 3000 is available
4. Check console for error messages
5. Review the generated screenshots in `screenshots/` folder for test debugging
