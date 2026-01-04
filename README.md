# Aurora Institute of Technology - Academic Management System

A comprehensive, hierarchical academic portal built with the MERN stack + React Native.

## 🚀 Tech Stack

- **Frontend (Web):** Next.js 16+, Tailwind CSS 4, Framer Motion, Lucide Icons.
- **Mobile:** React Native (Expo), React Navigation.
- **Backend:** Node.js, Express, MongoDB (Mongoose).
- **Authentication:** JWT (JSON Web Tokens) with Role-Based Access Control (RBAC).

## 📁 Project Structure

```
/
├── backend/            # Express Server & MongoDB Models
├── frontend/           # Next.js Web Application
└── mobile/             # React Native (Expo) Mobile App
```

## 🛠️ Getting Started

### 1. Backend Setup
1. `cd backend`
2. `npm install`
3. Configure `.env` with your MongoDB URI and JWT Secret.
4. `npm start` (Runs on http://localhost:5000)

### 2. Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev` (Runs on http://localhost:3000)

### 3. Mobile Setup
1. `cd mobile`
2. `npm install`
3. `npx expo start`

## ✨ Features Implemented

- **Public Website:** Professional Home, About Us, Departments, and Admissions pages.
- **User Portals:** Unified Login with role selection (Student/Faculty/Admin).
- **Admin Dashboard:** Stats tracking, recent applications management, and upcoming events.
- **Mobile App:** Student dashboard with attendance and GPA tracking.
- **Business Logic:** Secure authentication, admission process flow, and database schemas.

## 🎨 Design Principles

- **Primary Colors:** Navy Blue (#003366) & Dark Teal (#008080).
- **Accent:** Gold (#FFD700).
- **Typography:** Poppins (Headings) & Inter (Body).
- **Aesthetics:** Glassmorphism, smooth animations, and mobile-first responsive design.
