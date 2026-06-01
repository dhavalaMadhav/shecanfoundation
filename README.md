# She Can Foundation — Platform Developer Manual

A high-performance, production-quality full-stack platform built for the **She Can Foundation Volunteer & Internship Platform**. This repository pairs a **React + Vite** client layout incorporating a premium glassmorphic UI with a robust **Node + Express + MongoDB** REST API that handles secure resume document uploads, automates email thank-yous, and employs **AI-powered sentiment analysis** to rank volunteer interest statements.

---

## 🏗️ Project Architecture

```
shecanfoundation/
├── package.json              # Workspace root coordinator scripts
├── README.md                 # Master Developer runbook & API specs
├── backend/
│   ├── server.js             # Main server entrypoint
│   ├── config/               # DB and Nodemailer setups
│   ├── models/               # Mongoose schemas (User, Submission)
│   ├── routes/               # Express routing tables
│   ├── controllers/          # Business logic handlers
│   └── middleware/           # Rate limiters, JWT validation, Multer filters
└── frontend/
    ├── index.html            # Main site frame with SEO adjustments
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx           # Tab & Hash state-router
        ├── index.css         # Styling, glass panels, light/dark mode properties
        ├── context/          # Global Dark/Light Theme management
        ├── components/       # Common Header/Footer grids & Stat animators
        └── pages/            # View pages (Home, About, Programs, Contact, Dashboard)
```

---

## 🛠️ Quick Local Setup

Follow these steps to spin up the local database and launching both server and client services.

### Prerequisites
- [Node.js](https://nodejs.org) (v18.0.0 or higher recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally on `mongodb://localhost:27017`)

### 1. Bootstrap Workspace Dependencies
Run the following bootstrap trigger at the root directory of the project. It automatically installs all client, server, and workspace modules sequentially:
```bash
npm run bootstrap
```

### 2. Configure Environment Variables
Inside the `backend/` folder, check that the active `.env` file is initialized:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shecanfoundation
JWT_SECRET=she_can_foundation_super_secret_jwt_key_2026_change_in_production
FRONTEND_URL=http://localhost:5173

# SMTP (Defaults trigger an active console logger fallback)
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=mockuser@ethereal.email
SMTP_PASS=mockpass

# Seed Credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=adminpassword123
```

### 3. Launch Development Servers
Run the unified workspace script to launch both the Express backend and the Vite client simultaneously:
```bash
npm run dev
```
- **Frontend Panel**: `http://localhost:5173`
- **REST API Base**: `http://localhost:5000/api`

*Note: On backend database startup, the server automatically verifies and seeds the initial administrator account: `admin` / `adminpassword123`.*

---

## 📡 REST API Specifications

All request bodies must be sent as `application/json` unless indicated otherwise.

### 🔑 Authentication Routes (`/api/auth`)

#### 1. Admin Login
- **Endpoint**: `POST /api/auth/login`
- **Access**: Public
- **Request Body**:
  ```json
  {
    "username": "admin",
    "password": "adminpassword123"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "60d0fe4f53112b001f3089d1",
      "username": "admin"
    }
  }
  ```

#### 2. Get Admin Context
- **Endpoint**: `GET /api/auth/me`
- **Access**: Protected (Requires `Authorization: Bearer <token>` header)
- **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "user": {
      "_id": "60d0fe4f53112b001f3089d1",
      "username": "admin",
      "createdAt": "2026-06-01T04:15:28.000Z"
    }
  }
  ```

---

### 📝 Volunteer Submissions (`/api/submissions`)

#### 1. Submit Registration Form
- **Endpoint**: `POST /api/submissions`
- **Access**: Public (Subject to IP Rate-Limit: 10 submits per hour)
- **Content-Type**: `multipart/form-data`
- **Parameters**:
  - `name` (String, required)
  - `email` (String, required)
  - `phone` (String, required)
  - `city` (String, required)
  - `message` (String, required)
  - `interestArea` (String, required)
  - `resume` (File, optional - restricted to `.pdf`, `.doc`, `.docx` up to 5MB)
- **Success Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "Volunteer form submitted successfully",
    "data": {
      "name": "Priyah Roy",
      "email": "priyah@example.com",
      "phone": "+91 9876543210",
      "city": "Pune",
      "interestArea": "CodeShe Mentor",
      "message": "I love building backend Express systems and would love to teach!",
      "resumeUrl": "/uploads/resume-1718012345678.pdf",
      "sentiment": {
        "score": 3,
        "comparative": 0.3,
        "label": "Positive"
      },
      "_id": "60d0fe4f53112b001f3089d5",
      "createdAt": "2026-06-01T04:18:15.000Z"
    }
  }
  ```

#### 2. Get Submissions Logs
- **Endpoint**: `GET /api/submissions`
- **Access**: Protected
- **Query Parameters**:
  - `page` (Number, default `1`)
  - `limit` (Number, default `10`)
  - `search` (String keyword)
  - `interestArea` (String filter)
  - `startDate` (ISO Date string `YYYY-MM-DD`)
  - `endDate` (ISO Date string `YYYY-MM-DD`)
- **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": [ ... ],
    "pagination": {
      "total": 45,
      "page": 1,
      "limit": 10,
      "pages": 5
    }
  }
  ```

#### 3. Get Dashboard Analytics Metrics
- **Endpoint**: `GET /api/submissions/analytics/dashboard`
- **Access**: Protected
- **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "totalSubmissions": 45,
      "sentimentStats": { "Positive": 30, "Neutral": 10, "Negative": 5 },
      "interestStats": [ { "name": "CodeShe Mentor", "count": 20 }, ... ],
      "trendStats": [ { "date": "2026-05-26", "count": 2 }, ... ],
      "recentActivity": [ { "name": "Priyah Roy", "interestArea": "CodeShe Mentor", "createdAt": "...", "sentiment": { "label": "Positive" } } ]
    }
  }
  ```

#### 4. Export CSV
- **Endpoint**: `GET /api/submissions/export/csv`
- **Access**: Protected
- **Response**: Triggers an direct binary CSV file stream download (`text/csv`).

#### 5. Delete Volunteer Record
- **Endpoint**: `DELETE /api/submissions/:id`
- **Access**: Protected
- **Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Volunteer submission and files removed successfully"
  }
  ```

---

## 🧠 AI Sentiment Analysis Integration

When volunteer applicants submit messages, the server passes the text payload to the `sentiment` processing engine:
1. It compares input tokens against a localized AFINN-165 word-weight database.
2. It tracks emotional intensifiers (e.g. "very happy" -> score modifier).
3. Evaluates the text block:
   - **Positive**: Total Score $> 1$ (e.g., "I love teaching girls code, it is wonderful!")
   - **Negative**: Total Score $< -1$ (e.g., "I hate seeing poor tech setups and bad systems.")
   - **Neutral**: Total Score between $-1$ and $1$.
4. Aggregated stats render instantly on the Admin Dashboard charts, allowing managers to sort and prioritize highly motivated candidates!

---

## 🚀 Cloud Deployment Instructions

### Backend (Deploy to Render)
1. **Create Account**: Head to [Render.com](https://render.com) and connect your Github repository.
2. **Initialize Web Service**: Create a new **Web Service** referencing the repo.
3. **Runtime & Commands**:
   - **Environment**: `Node`
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
4. **Environment Variables**: Hook up your secret keys inside Render's **Environment** panel:
   - Set `MONGODB_URI` to a cloud-based Atlas URI (`mongodb+srv://...`).
   - Define `JWT_SECRET` with a secure random key.
   - Adjust `FRONTEND_URL` to point to your live Vercel URL.
5. **Launch**: Click Deploy. Serve files statically or download via the provided HTTPS URL.

### Frontend (Deploy to Vercel)
1. **Install CLI or Login**: Log in at [Vercel.com](https://vercel.com).
2. **New Project**: Select your Github repo.
3. **Configure Project Overrides**:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. **Environment Variables**: Add a new environment variable:
   - `VITE_API_URL` = Your live HTTPS backend Render API link (`https://your-service.onrender.com/api`).
5. **Deploy**: Trigger deployment. Vercel compiles the production assets and exposes a secure global CDN domain.
