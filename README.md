# Personal Finance Management System

This repository contains the source code for a Personal Finance Management System built using the MERN stack (MongoDB, Express.js, React, and Node.js).

The application helps users manage their personal finances by tracking income and expenses, creating budgets, setting savings goals, managing investments, and viewing financial analytics through a dashboard.

## Features

- User authentication using JWT
- User signup and login
- Track income and expenses
- Manage transactions with search and filters
- Create and manage monthly budgets
- Track savings goals
- Manage investment portfolio
- Dashboard with charts and analytics

## Tech Stack

Frontend:
- React
- Vite
- Axios
- Recharts

Backend:
- Node.js
- Express.js

Database:
- MongoDB
- Mongoose

Authentication:
- JWT
- bcrypt

## Getting Started

Clone the repository:

```bash
git clone https://github.com/aryasharma29/Personal-Finance-Management-System.git
```

Install the required packages:

Frontend:

```bash
cd frontend
npm install
```

Backend:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm start
```

Start the frontend:

```bash
npm run dev
```

## Project Structure

- frontend: Contains React frontend code
- backend: Contains Node.js and Express backend code
- models: Contains MongoDB schemas
- routes: Contains API routes
- controllers: Contains backend logic