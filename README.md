# Next.js 14 Task Manager

A full-stack, production-ready task management application built with Next.js App Router, TypeScript, Mongoose, and Tailwind CSS.

## Features

- **Next.js App Router**: Uses the latest features of Next.js for routing, data fetching, and layouts.
- **Server Actions**: Uses Next.js Server Actions for secure and highly performant data mutations (Create, Update, Delete).
- **API Routes**: Includes fully functional REST API routes (`/api/tasks`) capable of filtering and querying the database directly.
- **MongoDB**: Connects locally to MongoDB using Mongoose, with a strict and strongly-typed schema.
- **Tailwind CSS**: A beautiful dark mode interface with glassmorphic effects, responsive design, and smooth transitions.
- **TypeScript**: Written entirely in TypeScript for maximum type safety.
- **Client & Server Components**: Proper separation of concerns; combining fast initial server renders with interactive client components.
- **Notifications**: Includes `react-hot-toast` for real-time user feedback.

## Setup Instructions

### 1. Prerequisites

Make sure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/) installed and running locally.

### 2. Environment Variables

Create a `.env.local` file in the root directory and add your MongoDB connection string. (This is already set up to use your local MongoDB instance by default).

```bash
MONGODB_URI="mongodb://127.0.0.1:27017/nextjs-task3"
```

### 3. Install Dependencies

Install the project dependencies using npm:

```bash
npm install
```

### 4. Run the Development Server

Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## API Documentation

- `GET /api/tasks` - Fetches all tasks. Accepts a `?search=` query parameter to filter by title or description.
- `POST /api/tasks` - Creates a new task.
- `GET /api/tasks/:id` - Fetches a single task by ID.
- `PUT /api/tasks/:id` - Updates a task by ID.
- `DELETE /api/tasks/:id` - Deletes a task by ID.
