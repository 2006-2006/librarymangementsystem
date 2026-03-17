# Library Management System

A production-ready Library Management System built with Next.js, TypeScript, Tailwind CSS, ShadCN UI, Supabase, and Groq AI.

## Project Structure

```text
/
├── .env.example              # Environment variables template
├── database.sql              # Supabase PostgreSQL schema and RLS policies
├── src/
│   ├── app/
│   │   ├── (app)/            # Authenticated Routes (Layout includes Sidebar/Topbar)
│   │   │   ├── admin/        # Admin Panel
│   │   │   ├── books/        # Library Catalogue
│   │   │   ├── dashboard/    # User/Admin Dashboard with metrics
│   │   │   └── borrowed/     # Borrowed Books Tracking
│   │   ├── api/
│   │   │   └── ai/chat/      # Groq AI backend API route
│   │   ├── login/            # Authentication: Login
│   │   ├── signup/           # Authentication: Signup
│   │   ├── layout.tsx        # Root Layout with React Query Provider
│   │   └── page.tsx          # Landing Page (Hero configuration)
│   ├── components/
│   │   ├── ui/               # Shadcn UI Components
│   │   └── book-card.tsx     # Reusable Book Component
│   ├── lib/
│   │   ├── supabase/         # Supabase client, server, and middleware
│   │   ├── providers.tsx     # TanStack Query configuration
│   │   └── utils.ts          # Utility functions (clsx, tailwind-merge)
│   ├── types/
│   │   └── index.ts          # TypeScript Definitions for DB schema
│   └── middleware.ts         # Next.js Middleware for Route Protection
```

## Setup & Deployment Guide

### 1. Prerequisites
- Node.js 18+
- [Supabase](https://supabase.com/) Account
- [Groq](https://groq.com/) API Key
- [Vercel](https://vercel.com/) Account (for deployment)

### 2. Environment Variables
Copy the `.env.example` to `.env.local` and populate the values:
```bash
cp .env.example .env.local
```
Provide your Supabase URL, Anon Key, and Groq API Key.

### 3. Database Initialization
1. Go to your Supabase project dashboard.
2. Open the **SQL Editor**.
3. Copy the contents of `database.sql` and run it. This will create your tables, apply Row Level Security (RLS) policies, and set up Auth triggers.

### 4. Install Dependencies & Run Locally
```bash
npm install
npm run dev
```
Access the application at `http://localhost:3000`.

### 5. Deployment on Vercel
1. Push your code to a GitHub repository.
2. Go to Vercel and create a new project from your repository.
3. In the Environment Variables section during setup, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GROQ_API_KEY`
4. Click **Deploy**. Vercel will automatically build and host your Next.js application.

## Core Features Implemented
- **Modern UI**: Uses fully accessible components from ShadCN UI and a responsive Tailwind CSS layout. Premium gradients and aesthetic cards are utilized.
- **Authentication**: Fully functional server-side Supabase Auth with Row Level Security.
- **AI Integration**: Endpoint `/api/ai/chat` interfaces seamlessly with Llama 3 models via Groq SDK to act as an AI Librarian.
- **Dashboard Data**: Employs Recharts for dynamic visual metrics and stat tracking.
- **Production Boilerplate**: Strict typings, Next.js App Router optimizations, React Query data fetching readiness.
