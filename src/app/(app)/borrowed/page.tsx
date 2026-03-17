'use client'

import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { getUserBorrowedBooks, getUserReservations, cancelReservation } from '@/lib/books'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  BookMarked, 
  ChevronRight,
  Search,
  ChevronDown,
  Loader2,
  Calendar,
  AlertCircle
} from 'lucide-react'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { format } from 'date-fns'
import { toast } from 'sonner'

const LoanTabs = () => (
  <div className="flex bg-slate-100 p-1.5 rounded-2xl w-fit mb-12 animate-fade-in">
    <Button variant="ghost" className="bg-white text-slate-900 shadow-xl shadow-black/5 font-bold text-xs h-10 px-8 rounded-xl">Active Loans</Button>
    <Button variant="ghost" className="text-slate-400 hover:text-slate-600 font-bold text-xs h-10 px-8 rounded-xl transition-all">History</Button>
  </div>
)

export default function BorrowedPage() {
  const supabase = createClient()
  const queryClient = useQueryClient()

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser()
      return user
    }
  })

  const { data: loans, isLoading, error } = useQuery({
    queryKey: ['loans', user?.id],
    queryFn: () => getUserBorrowedBooks(user!.id),
    enabled: !!user?.id
  })

  const { data: reservations, isLoading: reservationsLoading } = useQuery({
    queryKey: ['reservations', user?.id],
    queryFn: () => getUserReservations(user!.id),
    enabled: !!user?.id
  })

  const handleReturn = async (loanId: string, bookId: string) => {
    try {
      // 1. Update borrow record
      const { error: returnError } = await supabase
        .from('borrow_records')
        .update({ 
          return_date: new Date().toISOString(), 
          status: 'returned' 
        })
        .eq('id', loanId)
      
      if (returnError) throw returnError

      // 2. Increment available copies
      const { data: book } = await supabase.from('books').select('available_copies').eq('id', bookId).single()
      await supabase.from('books').update({ 
        available_copies: (book?.available_copies || 0) + 1,
        status: 'available'
      }).eq('id', bookId)

      toast.success('Book returned successfully.')
      queryClient.invalidateQueries({ queryKey: ['loans'] })
      queryClient.invalidateQueries({ queryKey: ['books'] })
    } catch (err: any) {
      toast.error(err.message || 'Failed to return book.')
    }
  }

  const handleCancelReservation = async (reservationId: string) => {
    try {
      await cancelReservation(reservationId)
      toast.success('Reservation cancelled.')
      queryClient.invalidateQueries({ queryKey: ['reservations'] })
    } catch (err: any) {
      toast.error(err.message || 'Failed to cancel reservation.')
    }
  }

  return (
    <div className="max-w-[1400px] mx-auto space-y-10 pb-20 animate-fade-in">
      <div className="flex items-center justify-between">
         <div className="space-y-1">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Borrowed Books</h1>
            <p className="text-sm font-medium text-slate-500">Manage your active loans and return books.</p>
         </div>
      </div>

      <LoanTabs />

      <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl shadow-black/[0.02] overflow-hidden animate-fade-up">
        {isLoading ? (
            <div className="p-20 flex flex-col items-center justify-center gap-4 text-slate-400">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p className="text-xs font-bold text-slate-400">Loading your books...</p>
            </div>
        ) : loans?.length === 0 ? (
            <div className="p-32 flex flex-col items-center justify-center gap-6 text-center">
                <div className="h-20 w-20 bg-slate-50 rounded-[2rem] flex items-center justify-center border border-slate-100">
                    <BookMarked className="h-8 w-8 text-slate-200" />
                </div>
                <div className="space-y-2">
                    <p className="text-base font-bold text-slate-900">No active loans</p>
                    <p className="text-xs font-medium text-slate-500">You haven't borrowed any books yet.</p>
                </div>
            </div>
        ) : (
            <Table>
            <TableHeader className="bg-slate-50/50">
                <TableRow className="hover:bg-transparent border-slate-100">
                <TableHead className="h-16 font-bold text-slate-500 text-xs px-12">Book Detail</TableHead>
                <TableHead className="h-16 font-bold text-slate-500 text-xs px-12">Due Date</TableHead>
                <TableHead className="h-16 font-bold text-slate-500 text-xs px-12">Status</TableHead>
                <TableHead className="h-16 text-right px-12"></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {loans?.map((loan: any, i: number) => {
                    const isOverdue = new Date(loan.due_date) < new Date()
                    return (
                        <TableRow key={loan.id} className="hover:bg-slate-50/50 border-slate-50 transition-colors animate-fade-in group" style={{ animationDelay: `${i * 100}ms` }}>
                             <TableCell className="py-8 px-12">
                                <div className="flex items-center gap-6">
                                    <div className="h-12 w-9 rounded-lg bg-slate-100 overflow-hidden shadow-sm border border-slate-200 flex-shrink-0">
                                        {loan.books.cover_image && <img src={loan.books.cover_image} alt="" className="w-full h-full object-cover" />}
                                    </div>
                                     <div className="space-y-1">
                                        <p className="text-sm font-bold text-slate-900 tracking-tight">{loan.books.title}</p>
                                        <p className="text-[10px] font-medium text-slate-400">{loan.books.isbn}</p>
                                    </div>
                                </div>
                             </TableCell>
                             <TableCell className="py-8 px-12">
                                <div className="flex items-center gap-3">
                                    <Calendar className="h-4 w-4 text-slate-300" />
                                    <p className="text-sm font-bold text-slate-700">{format(new Date(loan.due_date), 'MMMM dd, yyyy')}</p>
                                </div>
                             </TableCell>
                             <TableCell className="py-8 px-12">
                                {isOverdue ? (
                                    <Badge className="bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-50 text-[10px] font-bold px-3 py-1">Overdue</Badge>
                                ) : (
                                    <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-50 text-[10px] font-bold px-3 py-1">On Loan</Badge>
                                )}
                             </TableCell>
                              <TableCell className="text-right py-8 px-12">
                                <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                                    <Button 
                                      onClick={() => handleReturn(loan.id, loan.books.id)} 
                                      className="h-9 px-6 bg-slate-900 text-white font-bold text-xs rounded-lg hover:bg-slate-800 transition-all active:scale-95 shadow-sm"
                                    >
                                      Return Book
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-slate-100">
                                        <ChevronDown className="h-4 w-4 text-slate-400" />
                                    </Button>
                                </div>
                             </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
            </Table>
        )}
      </div>

      <section className="space-y-8 pt-12">
         <div className="flex items-center gap-4">
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Reservations</h3>
            <Badge className="bg-amber-50 text-amber-600 border-amber-100 text-[10px] font-bold px-3 py-1">
              {reservations?.length || 0} {reservations?.length === 1 ? 'Pending' : 'Pending'}
            </Badge>
         </div>

         {reservationsLoading ? (
            <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] animate-pulse h-32" />
         ) : reservations?.length === 0 ? (
            <div className="p-16 border border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center text-center space-y-3">
               <BookMarked className="h-8 w-8 text-slate-200" />
               <p className="text-xs font-bold text-slate-400">No pending reservations found.</p>
            </div>
         ) : (
            <div className="space-y-6">
               {reservations?.map((res: any) => (
                  <div key={res.id} className="bg-white border border-slate-100 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between gap-10 shadow-sm relative overflow-hidden group">
                     <div className="absolute top-0 right-0 p-8 opacity-5">
                        <AlertCircle className="h-40 w-40 text-slate-900" />
                     </div>
                     <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
                        <div className="h-20 w-20 rounded-[1.8rem] bg-amber-50 flex items-center justify-center shadow-inner border border-amber-100/50">
                           <BookMarked className="h-10 w-10 text-amber-600" />
                        </div>
                        <div className="space-y-1.5 text-center md:text-left">
                           <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">Pending Reservation</p>
                           <p className="text-xl font-bold text-slate-900 tracking-tight">{res.books?.title}</p>
                           <p className="text-xs font-semibold text-slate-400">Requested on {format(new Date(res.request_date), 'MMM dd, yyyy')}</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-6 relative z-10 w-full md:w-auto">
                        <Badge className="bg-slate-50 text-slate-500 border-slate-100 h-12 px-6 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center">
                           Status: {res.status}
                        </Badge>
                        <Button 
                          onClick={() => handleCancelReservation(res.id)}
                          className="h-12 px-10 border border-slate-200 bg-white text-slate-900 font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
                        >
                           Terminate
                        </Button>
                     </div>
                  </div>
               ))}
            </div>
         )}
      </section>
    </div>
  )
}

