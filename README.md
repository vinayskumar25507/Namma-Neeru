# NammaNeeru — Bangalore Water Crisis & Verified Tanker Dispatch Portal

A full-stack **MERN** (MongoDB, Express.js, React, Node.js) web application built to address Bangalore's urban water shortage and unregulated private water tanker pricing.

## Features & Role-Based Access Control (RBAC)
1. **Resident (Citizen)**
   - Request a verified BWSSB/regulated water tanker (6,000L at ₹600 or 12,000L at ₹1,000) by Bangalore ward.
   - Track real-time request status (`Pending` → `Assigned` → `Delivered`) and view assigned tanker details.
   - Report private water tanker overcharging with registration number and ward details.
2. **Tanker Operator**
   - View available water requests across Bangalore wards (with ward filtering).
   - Accept requests and mark deliveries as completed (requires Admin verification).
3. **BWSSB Admin**
   - Analytics dashboard with live KPIs and a ward-wise demand bar chart.
   - Verify or revoke Tanker Operator accounts.
   - Monitor all dispatch requests and take action on citizen overcharging complaints.

---

## Tech Stack
- **Frontend:** React 18 (Vite), React Router v6, Axios, Recharts, Lucide Icons
- **Backend:** Node.js, Express.js, Mongoose, JWT, bcryptjs
- **Database:** MongoDB (MongoDB Atlas or Local)

---

## Local Setup Instructions

### 1. Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas URI (or local MongoDB running on `mongodb://127.0.0.1:27017/namma_neeru`)

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` and set your `MONGO_URI` and `JWT_SECRET`.

Seed realistic Bangalore demo data (Admin, Operators, Residents, Requests, Complaints):
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```
Backend runs at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs at `http://localhost:5173`.

---

## Demo Accounts (Created by `npm run seed`)
| Role | Email | Password |
| :--- | :--- | :--- |
| **BWSSB Admin** | `admin@nammaneeru.in` | `password123` |
| **Resident (Whitefield)** | `ananya@example.com` | `password123` |
| **Resident (Bellandur)** | `rohan@example.com` | `password123` |
| **Verified Operator** | `ramesh.tanker@example.com` | `password123` |
| **Unverified Operator** | `suresh.tanker@example.com` | `password123` |

---

## Deployment Guide (Free Tier)

### 1. Database (MongoDB Atlas)
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Under **Network Access**, add `0.0.0.0/0` (Allow Access from Anywhere).
3. Copy your connection string and replace `<password>`.

### 2. Backend (Render)
1. Push this repository to GitHub.
2. Create a new **Web Service** on [Render](https://render.com).
3. Set **Root Directory** to `backend`.
4. **Build Command:** `npm install`
5. **Start Command:** `npm start`
6. Add Environment Variables:
   - `MONGO_URI`: your Atlas connection string
   - `JWT_SECRET`: any long random string
   - `CLIENT_URL`: your Vercel frontend URL (e.g., `https://namma-neeru.vercel.app`)

### 3. Frontend (Vercel)
1. Import the same GitHub repository on [Vercel](https://vercel.com).
2. Set **Root Directory** to `frontend`.
3. Add Environment Variable:
   - `VITE_API_URL`: `https://<your-render-service>.onrender.com/api`
4. Deploy! (`vercel.json` is already included for React Router SPA support.)
