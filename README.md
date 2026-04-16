# 🌍 EcoQuest — Gamified Environmental Education Platform

A full-stack MERN (MongoDB, Express, React, Node.js) web application that gamifies environmental education for schools and colleges. Students earn eco-points, complete real-world challenges, take interactive quizzes, and compete on leaderboards.

## 🌟 Features

- **🧠 Interactive Quizzes** — 6 environmental categories (Water, Waste, Energy, Biodiversity, Climate, Sustainable Living) with 30 curated questions
- **🎯 Real-World Challenges** — Plant trees, segregate waste, save energy — complete eco-tasks and earn points
- **🏆 Leaderboard** — Global and school-level rankings with podium display
- **🎖️ 10+ Digital Badges** — From Common to Legendary rarity, unlocked as you progress
- **📊 Eco-Points System** — Gamified point tracking with level-ups every 100 points
- **👤 User Profiles** — Track progress, badges, category breakdown, and activity timeline
- **🔐 JWT Authentication** — Secure login/register for students and teachers
- **👩‍🏫 Teacher Role** — Teachers can create quizzes and challenges

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Auth | JSON Web Tokens (JWT) + bcryptjs |
| Styling | Custom CSS with glassmorphism, animations |
| UI | React Icons, React Hot Toast |

## 📁 Project Structure

```
├── server/                 # Express.js backend
│   ├── config/db.js        # MongoDB connection
│   ├── middleware/auth.js   # JWT middleware
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API endpoints
│   ├── seeds/seed.js       # Sample data
│   └── server.js           # Entry point
│
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # Navbar, Sidebar, ProtectedRoute
│       ├── context/        # AuthContext
│       ├── pages/          # All application pages
│       ├── utils/api.js    # Axios instance
│       └── index.css       # Design system
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)

### Backend Setup
```bash
cd server
npm install
# Edit .env with your MongoDB URI
npm run seed    # Populate database with sample data
npm run dev     # Start on port 5000
```

### Frontend Setup
```bash
cd client
npm install
npm run dev     # Start on port 5173
```

### Demo Accounts (after seeding)
| Role | Email | Password |
|------|-------|----------|
| Student | student@demo.com | demo123 |
| Teacher | meera@demo.com | demo123 |
| Top Student | ananya@demo.com | demo123 |

## 📖 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login & get JWT |
| GET | /api/auth/me | Get current user |
| GET | /api/quizzes | List all quizzes |
| GET | /api/quizzes/:id | Get quiz with questions |
| POST | /api/quizzes/:id/attempt | Submit quiz answers |
| GET | /api/challenges | List active challenges |
| POST | /api/challenges/:id/join | Join a challenge |
| POST | /api/challenges/:id/complete | Complete a challenge |
| GET | /api/leaderboard | Global leaderboard |
| GET | /api/leaderboard/school/:name | School leaderboard |
| GET | /api/users/profile | User profile |
| GET | /api/users/badges | Badge collection |
| GET | /api/users/stats | User statistics |

## 🎓 Alignment

- **UN SDG Goals** — Quality Education (SDG 4), Climate Action (SDG 13), Life on Land (SDG 15)
- **NEP 2020** — Experiential learning, environmental awareness integration
- **UNESCO** — Gamified learning increases retention by 70%+

## 👥 Stakeholders

- School and college students
- Teachers and eco-club coordinators
- Environmental NGOs and government departments

---

Built with 💚 for the Planet
