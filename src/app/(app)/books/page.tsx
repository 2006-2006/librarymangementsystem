'use client'

import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { getBooks, borrowBook, reserveBook } from '@/lib/books'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { 
  Search, 
  ChevronRight,
  Loader2,
  BookOpen,
  Filter,
  ArrowUpDown
} from 'lucide-react'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import Link from 'next/link'

const BookItem = ({ book, index, userId }: { book: any, index: number, userId?: string }) => {
  const queryClient = useQueryClient()
  const { mutate: handleBorrow, isPending: isBorrowPending } = useMutation({
    mutationFn: () => borrowBook(book.id, userId!),
    onSuccess: () => {
      toast.success(`Borrowed "${book.title}" successfully!`)
      queryClient.invalidateQueries({ queryKey: ['books'] })
      queryClient.invalidateQueries({ queryKey: ['loans'] })
    },
    onError: (err: any) => {
      toast.error(err.message || 'Failed to borrow book')
    }
  })

  const { mutate: handleReserve, isPending: isReservePending } = useMutation({
    mutationFn: () => reserveBook(book.id, userId!),
    onSuccess: () => {
      toast.success(`Reserved "${book.title}" successfully!`)
      queryClient.invalidateQueries({ queryKey: ['books'] })
      queryClient.invalidateQueries({ queryKey: ['reservations'] })
    },
    onError: (err: any) => {
      toast.error(err.message || 'Failed to reserve book')
    }
  })

  const isPending = isBorrowPending || isReservePending

  return (
    <div className="flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group animate-fade-up" style={{ animationDelay: `${index * 50}ms` }}>
      <Link href={`/books/${book.id}`} className="block aspect-[3/4] overflow-hidden bg-slate-50 relative">
        {book.cover_image ? (
            <img src={book.cover_image} alt={book.title} className="object-cover w-full h-full transition-transform group-hover:scale-105" />
        ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-200">
                <BookOpen className="h-10 w-10 mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">No Image</span>
            </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
      </Link>
      <div className="p-4 flex flex-col gap-3">
         <div className="space-y-1">
            <p className="text-xs font-bold text-slate-900 truncate leading-tight">{book.title}</p>
            <p className="text-[10px] font-bold text-slate-400 truncate">{book.author}</p>
         </div>
         <Button 
            onClick={() => book.available_copies > 0 ? handleBorrow() : handleReserve()}
            disabled={isPending}
            className={`w-full text-white text-[10px] font-bold h-8 rounded-lg shadow-sm transition-all active:scale-95 ${book.available_copies > 0 ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-amber-600 hover:bg-amber-700'}`}
         >
            {isPending ? (
               <Loader2 className="h-4 w-4 animate-spin" />
            ) : book.available_copies > 0 ? (
               "Borrow"
            ) : (
               "Reserve"
            )}
         </Button>
      </div>
    </div>
  )
}

export default function BooksPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const supabase = createClient()
  
  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser()
      return user
    }
  })

  const { data: books, isLoading, error } = useQuery({
    queryKey: ['books', category, query],
    queryFn: async () => {
      let q = supabase.from('books').select('*')
      if (category !== 'all') {
        q = q.eq('category', category)
      }
      if (query) {
        q = q.or(`title.ilike.%${query}%,author.ilike.%${query}%,isbn.ilike.%${query}%`)
      }
      const { data, error } = await q.order('created_at', { ascending: false })
      if (error) throw error
      return data
    }
  })

  return (
    <div className="max-w-[1400px] mx-auto space-y-10 pb-20 animate-fade-in">
      <div className="flex items-center justify-between">
         <div className="space-y-1">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Explore Catalog</h1>
            <p className="text-sm font-semibold text-slate-400 tracking-tight">Discover and borrow from our collection.</p>
         </div>
      </div>

      <div className="p-6 bg-white border border-slate-100 rounded-[2rem] shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-center animate-fade-down">
         <div className="md:col-span-6 relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-300 group-focus-within:text-slate-900 transition-colors" />
            <Input 
               placeholder="Search by title, author, or ISBN..." 
               className="h-12 pl-12 bg-slate-50 border-slate-50 focus:bg-white focus:border-slate-200 transition-all rounded-xl text-sm font-bold placeholder:text-slate-300"
               value={query}
               onChange={(e) => setQuery(e.target.value)}
            />
         </div>
         <div className="md:col-span-3">
            <Select value={category} onValueChange={(val) => setCategory(val || 'all')}>
               <SelectTrigger className="h-12 bg-slate-50 border-slate-50 rounded-xl text-xs font-bold text-slate-500">
                  <SelectValue placeholder="All Categories" />
               </SelectTrigger>
               <SelectContent className="rounded-2xl border-slate-100 p-2 shadow-2xl">
                  <SelectItem value="all" className="text-xs font-bold py-3">All Categories</SelectItem>
                  <SelectItem value="Fiction" className="text-xs font-bold py-3">Fiction</SelectItem>
                  <SelectItem value="Technology" className="text-xs font-bold py-3">Technology</SelectItem>
                  <SelectItem value="Science" className="text-xs font-bold py-3">Science</SelectItem>
                  <SelectItem value="History" className="text-xs font-bold py-3">History</SelectItem>
               </SelectContent>
            </Select>
         </div>
         <div className="md:col-span-3">
            <Button variant="outline" className="h-12 w-full bg-slate-50 border-slate-50 rounded-xl text-xs font-bold text-slate-500 gap-3">
               <ArrowUpDown className="h-4 w-4" /> Latest First
            </Button>
         </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6">
           {Array.from({ length: 16 }).map((_, i) => (
             <div key={i} className="aspect-[3/4] rounded-2xl bg-slate-50 animate-pulse border border-slate-100" />
           ))}
        </div>
      ) : error ? (
        <div className="text-center py-32 space-y-4">
           <p className="text-sm font-bold text-rose-500">Failed to load repository nodes.</p>
           <Button variant="ghost" className="text-xs font-black uppercase tracking-widest" onClick={() => window.location.reload()}>Retry Sync</Button>
        </div>
      ) : books?.length === 0 ? (
        <div className="text-center py-32 space-y-6">
           <div className="h-20 w-20 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-center justify-center mx-auto">
              <BookOpen className="h-8 w-8 text-slate-200" />
           </div>
           <div className="space-y-2">
              <p className="text-base font-bold text-slate-900">No assets found</p>
              <p className="text-xs font-semibold text-slate-400">Search refinement or index update required.</p>
           </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6">
           {books?.map((book, i) => (
              <BookItem key={book.id} book={book} index={i} userId={user?.id} />
           ))}
        </div>
      )}

      <div className="flex justify-center pt-10">
         <Button variant="ghost" className="text-xs font-bold text-slate-400 hover:text-slate-900 flex items-center gap-2 group">
            You've reached the end <div className="h-1 w-1 rounded-full bg-slate-300" /> <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
         </Button>
      </div>
    </div>
  )
}

