-- Run these commands in your Supabase SQL Editor

-- 1. Create tables

-- Users table (Custom fields extending auth.users)
CREATE TABLE public.users (
  id UUID references auth.users not null primary key,
  email TEXT not null,
  role TEXT not null check (role in ('admin', 'librarian', 'student')) default 'student',
  created_at TIMESTAMP WITH TIME ZONE default timezone('utc'::text, now()) not null
);

-- Categories table
CREATE TABLE public.categories (
  id UUID default gen_random_uuid() primary key,
  name TEXT not null unique
);

-- Books table
CREATE TABLE public.books (
  id UUID default gen_random_uuid() primary key,
  title TEXT not null,
  author TEXT not null,
  isbn TEXT not null unique,
  category TEXT references public.categories(name),
  description TEXT,
  cover_image TEXT,
  total_copies INTEGER not null default 1,
  available_copies INTEGER not null default 1,
  status TEXT not null default 'available' check (status in ('available', 'reserved', 'borrowed', 'maintenance')),
  created_at TIMESTAMP WITH TIME ZONE default timezone('utc'::text, now()) not null
);

-- Borrow records table
CREATE TABLE public.borrow_records (
  id UUID default gen_random_uuid() primary key,
  user_id UUID references public.users(id) not null,
  book_id UUID references public.books(id) not null,
  borrow_date TIMESTAMP WITH TIME ZONE default timezone('utc'::text, now()) not null,
  due_date TIMESTAMP WITH TIME ZONE not null,
  return_date TIMESTAMP WITH TIME ZONE,
  status TEXT not null default 'active' check (status in ('active', 'returned', 'overdue', 'lost')),
  fine_amount NUMERIC default 0
);

-- Reservations table
CREATE TABLE public.reservations (
  id UUID default gen_random_uuid() primary key,
  user_id UUID references public.users(id) not null,
  book_id UUID references public.books(id) not null,
  request_date TIMESTAMP WITH TIME ZONE default timezone('utc'::text, now()) not null,
  status TEXT not null default 'pending' check (status in ('pending', 'approved', 'cancelled', 'expired')),
  notification_sent BOOLEAN default false,
  created_at TIMESTAMP WITH TIME ZONE default timezone('utc'::text, now()) not null
);

-- Reviews table
CREATE TABLE public.reviews (
  id UUID default gen_random_uuid() primary key,
  book_id UUID references public.books(id) not null,
  user_id UUID references public.users(id) not null,
  rating INTEGER not null check (rating >= 1 and rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE default timezone('utc'::text, now()) not null
);

-- 2. Setup Row Level Security (RLS)

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.borrow_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Admins can view all profiles" ON public.users FOR SELECT USING (
  exists (select 1 from public.users where id = auth.uid() and role in ('admin', 'librarian'))
);
CREATE POLICY "Users can insert their own profile" ON public.users FOR INSERT WITH CHECK (auth.uid() = id);

-- Books policies
CREATE POLICY "Anyone can view books" ON public.books FOR SELECT USING (true);
CREATE POLICY "Librarians/Admins can manage books" ON public.books FOR ALL USING (
  exists (select 1 from public.users where id = auth.uid() and role in ('admin', 'librarian'))
);

-- Borrow records policies
CREATE POLICY "Users can view their own borrow records" ON public.borrow_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Librarians/Admins can view all borrow records" ON public.borrow_records FOR SELECT USING (
  exists (select 1 from public.users where id = auth.uid() and role in ('admin', 'librarian'))
);
CREATE POLICY "Users can borrow books" ON public.borrow_records FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Librarians/Admins can update borrow records" ON public.borrow_records FOR UPDATE USING (
  exists (select 1 from public.users where id = auth.uid() and role in ('admin', 'librarian'))
);

-- Categories policies
CREATE POLICY "Anyone can view categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Admins can manage categories" ON public.categories FOR ALL USING (
  exists (select 1 from public.users where id = auth.uid() and role in ('admin', 'librarian'))
);

-- Reviews policies
CREATE POLICY "Anyone can view reviews" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Users can insert their own reviews" ON public.reviews FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own reviews" ON public.reviews FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own reviews" ON public.reviews FOR DELETE USING (auth.uid() = user_id);

-- Reservations policies
CREATE POLICY "Users can view their own reservations" ON public.reservations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Librarians/Admins can view all reservations" ON public.reservations FOR SELECT USING (
  exists (select 1 from public.users where id = auth.uid() and role in ('admin', 'librarian'))
);
CREATE POLICY "Users can create reservations" ON public.reservations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can cancel their own reservations" ON public.reservations FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Librarians/Admins can manage reservations" ON public.reservations FOR ALL USING (
  exists (select 1 from public.users where id = auth.uid() and role in ('admin', 'librarian'))
);

-- 3. Triggers / Functions
-- We need a trigger when a new user signs up in auth.users to create the profile in public.users
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
