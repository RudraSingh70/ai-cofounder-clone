<div align="center">

  # 🤖 AI Cofounder — Automated Startup Validation & Research Platform

  <p align="center">
    <strong>An end-to-end fullstack platform designed to validate business ideas, run competitive intelligence queries, and generate actionable startup roadmaps in minutes.</strong>
  </p>

  <p align="center">
    <a href="#-key-features">Key Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-system-architecture">Architecture</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-api-documentation">API Docs</a> •
    <a href="#-database-schema">Database</a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
    <img src="https://img.shields.io/badge/JWT-Authenticated-black?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  </p>

</div>

---

## 🌟 Key Features

- **💡 Idea Validation Pipeline**: Brainstorm startup concepts or input customized prompts to calculate instantaneous market demand scores and industry fit ratings.
- **📊 Real-time Market & Competitor Analysis**: Automatically mines simulated sentiment metrics, active community discussions (Reddit, Twitter/X), and competitive gaps.
- **🔐 JWT Authentication & User Profiles**: Secure user sign-up and sign-in pipelines built with `bcryptjs` password hashing and session tokens.
- **⚡ Interactive Multi-Step Onboarding**: Smooth step-by-step registration wizard seamlessly preserving draft ideas typed from the landing page.
- **🗄️ Supabase PostgreSQL Integration**: Direct database connection using service-role level security for users and validated startup projects.
- **🎨 Glassmorphism & Modern UI Design**: Tailored visual identity featuring custom HSL color tokens (Warm Ivory, Charcoal, Copper), dynamic grid backgrounds, infinite marquee sliders, and responsive navigation drawers.

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + Custom HSL Design Tokens
- **Icons & UI**: Lucide Icons & Custom Vector Illustrations

### **Backend**
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **Authentication**: JSON Web Tokens (JWT) + `bcryptjs`
- **CORS & Middleware**: Configured for secure cross-origin requests

---

## 🏗️ System Architecture

```mermaid
graph TD
    Client[Next.js 14 Frontend - Port 3000]
    API[Express.js Node Backend - Port 3001]
    DB[(Supabase PostgreSQL Database)]
    Auth[JWT Authentication & bcryptjs]

    Client -->|REST API Requests & JWT Header| API
    API -->|Auth Middleware Check| Auth
    API -->|Async Queries via Service Role| DB
```

---

## 📁 Repository Structure

```
.
├── backend/                  # Node.js + Express REST API Server
│   ├── src/
│   │   ├── index.ts          # Server entry point & CORS configuration
│   │   ├── middleware/       # JWT Authorization Middleware
│   │   │   └── auth.ts
│   │   ├── routes/           # Auth & Project Endpoints
│   │   │   ├── auth.ts
│   │   │   └── projects.ts
│   │   └── utils/            # Database & Supabase helper functions
│   │       ├── db.ts
│   │       └── supabase.ts
│   ├── .env                  # Environment Variables
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                 # Next.js 14 Web Application
│   ├── src/
│   │   ├── app/              # App Router Pages (Docs, Pricing, Story, Signin, Onboarding)
│   │   └── components/       # Reusable UI Components (Hero, Navbar, Features, Marquee)
│   ├── package.json
│   └── tailwind.config.ts
│
└── README.md
```

---

## 🗄️ Database Schema

Execute the following SQL in your **Supabase SQL Editor** to initialize your PostgreSQL tables:

```sql
-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  project_type TEXT,
  primary_blocker TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  tag TEXT NOT NULL,
  description TEXT NOT NULL,
  emoji TEXT NOT NULL,
  validated BOOLEAN DEFAULT TRUE NOT NULL,
  milestones TEXT[] NOT NULL,
  competitors JSONB NOT NULL,
  market_demand_score INT NOT NULL,
  audited_channels JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

---

## 🚀 Getting Started

### **Prerequisites**
- [Node.js](https://nodejs.org/) (v18.0 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A free [Supabase](https://supabase.com/) account

---

### **1. Backend Setup**

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` directory:
   ```env
   PORT=3001
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development

   # Supabase Credentials
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server will start listening at `http://localhost:3001`.*

---

### **2. Frontend Setup**

1. Open a new terminal tab and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📡 API Endpoints

### **Authentication**
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user profile | ❌ |
| `POST` | `/api/auth/login` | Authenticate & return JWT token | ❌ |
| `GET` | `/api/auth/me` | Fetch authenticated user data | ✅ |

### **Projects & Validation**
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/projects` | Fetch user's validated projects | ✅ |
| `POST` | `/api/projects` | Submit a draft idea for AI validation | ✅ |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check out the [issues page](../../issues).

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
