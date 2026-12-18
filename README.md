# JobTrack – MERN Job Application Tracker

A full-stack MERN application designed to help job seekers efficiently manage, track, and organize their job applications through a centralized dashboard.

## Overview

JobTrack is a job application management platform developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

It allows users to maintain job application records, monitor application statuses, search and filter opportunities, and view application statistics through an intuitive dashboard.

## Features

- **Job Application Management:** Create, view, update, and delete job applications.
- **Dashboard Statistics:** View application statistics and track application progress.
- **Search Functionality:** Search applications by relevant details.
- **Filtering:** Filter applications based on status, company, job type, and salary range.
- **Application Status Tracking:** Track applications using Applied, Interview, Selected, and Rejected statuses.
- **Pagination:** Navigate through application records efficiently.
- **Data Validation:** Validate incoming data to maintain data integrity.
- **RESTful API:** Structured backend API following MVC architecture.
- **Error Handling:** Consistent API error responses.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Joi

### Development & Testing
- Git and GitHub
- Postman
- Jest
- Supertest
- npm

## Project Structure

```text
JobTrack/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── tests/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js 20 or above
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd JobTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

Health Check:

```text
http://localhost:5000/api/health
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

## API Endpoints

Base URL:

```text
http://localhost:5000/api
```

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend server status |

### Job Applications

| Method | Endpoint | Description |
|---|---|---|
| POST | `/applications` | Create a job application |
| GET | `/applications` | Retrieve job applications |
| GET | `/applications/:id` | Retrieve a specific application |
| PUT/PATCH | `/applications/:id` | Update an application |
| DELETE | `/applications/:id` | Delete an application |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard/stats` | Retrieve dashboard statistics |

### Supported Query Parameters

- `status` – Filter by application status.
- `company` – Filter by company.
- `jobType` – Filter by job type.
- `salaryMin` – Minimum salary.
- `salaryMax` – Maximum salary.
- `search` – Search applications.
- `page` – Pagination page number.
- `limit` – Number of records per page.

## Application Data Model

Each job application contains the following information:

| Field | Description |
|---|---|
| title | Job position title |
| company | Company name |
| location | Job location |
| status | Application status |
| jobType | Employment type |
| salary | Expected or offered salary |
| jobUrl | Job posting URL |

The database uses MongoDB with Mongoose for schema definition, validation, timestamps, and data management.

## Error Handling

The backend follows a consistent error response structure:

```json
{
  "success": false,
  "message": "Error description",
  "details": []
}
```

## Running Tests

Navigate to the backend directory:

```bash
npm test
```

## Production Build

Navigate to the frontend directory:

```bash
npm run build
```

## Project Objective

The primary objective of JobTrack is to simplify the job application process by providing a centralized platform for managing applications, monitoring progress, and organizing job opportunities.

The project demonstrates practical implementation of full-stack web development concepts, REST API development, database integration, frontend-backend communication, validation, and software architecture.

---

**Project:** JobTrack – MERN Job Application Tracker  
**Developed by:** Vinay Kore  
**Year:** 2026  
**Technology:** MERN Stack