# PlaceCell — Placement Cell Management System

A full-stack web application for managing college placements built with the **MERN Stack** (MongoDB, Express.js, React, Node.js).

## Features

### Student
- Register and login
- Browse available companies/placement drives
- Apply to companies (one-click)
- Track application status (Pending / Accepted / Rejected)

### Admin
- Add, edit, and delete companies
- View all student applications per company
- Accept or reject applications
- View placement statistics dashboard

### Dashboard
- Total students, companies, applications
- Placement rate (% of placed students)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Backend | Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (JSON Web Tokens) |
| Icons | React Icons |

## Prerequisites

- **Node.js** (v16+)
- **MongoDB** (local or Atlas)

## Getting Started

### 1. Clone / Open the project

```bash
cd placement-cell
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file (already included):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/placement-cell
JWT_SECRET=placement_cell_secret_key_2024
```

### 3. Seed Admin Account

```bash
cd backend
node seed.js
```

This creates an admin account:
- **Email:** admin@placement.com
- **Password:** admin123

### 4. Start Backend Server

```bash
cd backend
npm run dev
```

The backend runs on `http://localhost:5000`

### 5. Setup Frontend

```bash
cd frontend
npm install
```

### 6. Start Frontend

```bash
cd frontend
npm run dev
```

The frontend runs on `http://localhost:5173`

## Usage

1. **Start MongoDB** (make sure it's running)
2. **Start Backend** (`npm run dev` in `/backend`)
3. **Start Frontend** (`npm run dev` in `/frontend`)
4. Open `http://localhost:5173` in your browser

### Admin Login
- Email: `admin@placement.com`
- Password: `admin123`

### Student
- Register a new account from the Register page
- Login and start applying to companies

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register student | No |
| POST | /api/auth/login | Login | No |
| GET | /api/companies | List companies | Yes |
| GET | /api/companies/:id | Get company | Yes |
| POST | /api/companies | Add company | Admin |
| PUT | /api/companies/:id | Edit company | Admin |
| DELETE | /api/companies/:id | Delete company | Admin |
| POST | /api/applications | Apply to company | Student |
| GET | /api/applications/my | My applications | Student |
| GET | /api/applications/company/:id | Company applications | Admin |
| PUT | /api/applications/:id | Update status | Admin |
| GET | /api/stats | Dashboard stats | Yes |

## Project Structure

```
placement-cell/
├── backend/
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Company.js
│   │   └── Application.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── companies.js
│   │   ├── applications.js
│   │   └── stats.js
│   ├── seed.js
│   ├── server.js
│   └── .env
├── frontend/
│   └── src/
│       ├── api/axios.js
│       ├── context/AuthContext.jsx
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── ProtectedRoute.jsx
│       │   └── StatsCard.jsx
│       └── pages/
│           ├── Login.jsx
│           ├── Register.jsx
│           ├── Dashboard.jsx
│           ├── Companies.jsx
│           ├── CompanyForm.jsx
│           ├── MyApplications.jsx
│           └── ManageApplications.jsx
└── README.md
```

## License

This project is for educational purposes.
