🎓 Learning Management System (LMS)
A modern, full-stack Learning Management System built with React, Node.js, and MongoDB.
It enables seamless online education with secure authentication, course management, assessments, communication tools, and analytics for students, teachers, and administrators.

✨ Features
🔑 Multi-Role Authentication
Students: Self-registration with email verification

Teachers: Created by admins with welcome emails

Admins: Secure setup with unique registration numbers

JWT-based role access control

👨‍🎓 Student Features
Dashboard showing today’s classes & recent activities

Course access with resources and progress tracking

Personal timetable with responsive UI

MCQ & theory-based assessments

Messaging system for teacher communication

AI-powered study assistant for notes and reminders

👨‍🏫 Teacher Features
Teaching dashboard with scheduled classes & student list

Resource uploads (files, links, and materials)

Assessment creation with auto-grading for MCQs

Student performance analytics

Communication tools for announcements

👨‍💼 Admin Features
User management for students and teachers

Course and timetable assignment with conflict detection

System analytics and monitoring

Configuration and maintenance tools

🔒 Security
Password hashing using bcrypt

JWT-based authentication with role-based access

Data sanitization and validation

File upload type & size restrictions

📂 Project Structure
bash
Copy
Edit
lms-project/
├── lms-client/       # React Frontend
│   ├── components/   # Reusable UI components
│   ├── pages/        # Role-specific pages (Student, Teacher, Admin)
│   ├── routes/       # Protected and public routes
│   ├── context/      # Global state management
│   └── api/          # API communication logic
├── lms-server/       # Node.js Backend
│   ├── controllers/  # Business logic for APIs
│   ├── models/       # Mongoose schemas for MongoDB
│   ├── routes/       # API endpoint definitions
│   ├── middleware/   # Authentication & validation middleware
│   └── utils/        # Helper functions
