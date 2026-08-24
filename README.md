# FitZone Gym & Class Booking System

## Project Setup

This project uses a monorepo structure with a React frontend and Express backend.

### Prerequisites
- Node.js
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or change the connection string in `backend/.env`)

### Database Setup
1. Ensure MongoDB is running.
2. The database name is `fitzone`.
3. To seed the database with initial trainers, make a POST request to `http://localhost:5000/api/v1/trainers/seed` after starting the backend.
   Alternatively, run the following curl command:
   ```bash
   curl -X POST http://localhost:5000/api/v1/trainers/seed
   ```

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and adjust variables if needed.
4. Start the server:
   ```bash
   npm start
   ```
   *(or `node server.js`)*

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```

## Tech Stack
- **Frontend**: React, Vite, React Router, TailwindCSS, Lucide-React, Axios
- **Backend**: Express.js, MongoDB, Mongoose, JWT Auth

## Developer Notes
- The login endpoint `POST /api/v1/auth/login` is designed to auto-register a user if their email does not exist in the database, to make testing easy for the exam. Just enter any email and a password. If the email exists, the password must match.
- Admin Panel is accessible at `/admin` (lazy-loaded). The auto-register sets role to "Member" by default.

## License
MIT
