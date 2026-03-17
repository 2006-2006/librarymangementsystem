import { createClient } from '@/lib/supabase/client'
import { Book, BorrowRecord } from '@/types'

export async function getBooks() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data as Book[]
}

export async function getBookById(id: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('books')
    .select('*, reviews(*)')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data
}

export async function borrowBook(bookId: string, userId: string) {
  const supabase = createClient()
  
  // Check if book is available
  const { data: book, error: fetchError } = await supabase
    .from('books')
    .select('available_copies, status')
    .eq('id', bookId)
    .single()
    
  if (fetchError) throw fetchError
  if (book.available_copies <= 0) throw new Error('No copies available')

  // Create borrow record
  const dueDate = new Date()
  dueDate.setDate(dueDate.getDate() + 14) // 2 weeks loan

  const { error: borrowError } = await supabase
    .from('borrow_records')
    .insert({
      user_id: userId,
      book_id: bookId,
      due_date: dueDate.toISOString(),
      status: 'active'
    })

  if (borrowError) throw borrowError

  // Update book availability
  const { error: updateError } = await supabase
    .from('books')
    .update({ 
      available_copies: book.available_copies - 1,
      status: book.available_copies - 1 === 0 ? 'borrowed' : 'available'
    })
    .eq('id', bookId)

  if (updateError) throw updateError
  
  return true
}

export async function getUserBorrowedBooks(userId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('borrow_records')
    .select('*, books(*)')
    .eq('user_id', userId)
    .is('return_date', null)
    .eq('status', 'active')
  
  if (error) throw error
  return data
}

export async function getUserReservations(userId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('reservations')
    .select('*, books(*)')
    .eq('user_id', userId)
    .eq('status', 'pending')
  
  if (error) throw error
  return data
}

export async function reserveBook(bookId: string, userId: string) {
  const supabase = createClient()
  
  const { error } = await supabase
    .from('reservations')
    .insert({
      user_id: userId,
      book_id: bookId,
      status: 'pending'
    })

  if (error) throw error
  return true
}

export async function cancelReservation(reservationId: string) {
  const supabase = createClient()
  
  const { error } = await supabase
    .from('reservations')
    .update({ status: 'cancelled' })
    .eq('id', reservationId)

  if (error) throw error
  return true
}
