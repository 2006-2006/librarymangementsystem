/**
 * Advanced Type Definitions for Library Management System
 * Built for scalability and strict type safety.
 */

export type UserRole = 'admin' | 'librarian' | 'student';

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  full_name?: string;
  avatar_url?: string;
  last_sign_in?: string;
  created_at: string;
}

export type BookStatus = 'available' | 'reserved' | 'borrowed' | 'maintenance';

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  description: string;
  cover_image: string;
  total_copies: number;
  available_copies: number;
  status: BookStatus;
  metadata?: Record<string, unknown>;
  created_at: string;
  updated_at?: string;
}

export type BorrowStatus = 'active' | 'returned' | 'overdue' | 'lost';

export interface BorrowRecord {
  id: string;
  user_id: string;
  book_id: string;
  borrow_date: string;
  due_date: string;
  return_date?: string;
  status: BorrowStatus;
  fine_amount: number;
  renewals: number;
}

export interface ApiResponse<T> {
  data: T | null;
  error: {
    message: string;
    code?: string;
  } | null;
}

export interface LibraryAnalytics {
  total_books: number;
  active_borrows: number;
  overdue_count: number;
  total_members: number;
  trends: Array<{
    date: string;
    count: number;
  }>;
}
