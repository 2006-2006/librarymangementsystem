'use client'

import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { borrowBook, reserveBook } from '@/lib/books'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { 
  ArrowLeft, 
  BookOpen, 
  Calendar, 
  ShieldCheck, 
  Star, 
  History,
  Activity,
  ChevronRight,
  Bookmark,
  ExternalLink,
  Layers,
  Database,
  Hash,
  User,
  Info
} from 'lucide-react'


export default function BookDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const supabase = createClient()
  const queryClient = useQueryClient()
  const bookId = params.id as string

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser()
      return user
    }
  })

  const { data: book, isLoading } = useQuery({
    queryKey: ['book', bookId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .eq('id', bookId)
        .single()
      if (error) throw error
      return data
    }
  })

  const { mutate: handleBorrow, isPending: isBorrowPending } = useMutation({
    mutationFn: () => borrowBook(bookId, user!.id),
    onSuccess: () => {
      toast.success('Asset serialized and loaned successfully.')
      queryClient.invalidateQueries({ queryKey: ['book', bookId] })
      queryClient.invalidateQueries({ queryKey: ['loans'] })
    },
    onError: (err: any) => toast.error(err.message)
  })

  const { mutate: handleReserve, isPending: isReservePending } = useMutation({
    mutationFn: () => reserveBook(bookId, user!.id),
    onSuccess: () => {
      toast.success('Asset reservation recorded in ledger.')
      queryClient.invalidateQueries({ queryKey: ['book', bookId] })
      queryClient.invalidateQueries({ queryKey: ['reservations'] })
    },
    onError: (err: any) => toast.error(err.message)
  })

  if (isLoading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div className="h-12 w-12 border-4 border-slate-100 border-t-slate-900 rounded-full animate-spin" />
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Fetching Asset Data...</p>
    </div>
  )

  if (!book) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
       <div className="h-16 w-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-200">
          <BookOpen className="h-8 w-8" />
       </div>
       <p className="text-xl font-bold text-slate-900">Asset Record Not Found</p>
       <Button onClick={() => router.push('/books')} variant="outline" className="rounded-xl px-8 h-12 font-bold text-sm">Return to Archive</Button>
    </div>
  )

  return (
    <div className="space-y-16 pb-32 animate-fade-in">
      {/* Precision Navigation */}
      <div className="flex items-center justify-between animate-fade-down">
         <Button 
           variant="ghost" 
           onClick={() => router.back()}
           className="h-12 px-6 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 gap-3 group"
         >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to Archive
         </Button>
         <div className="flex gap-4">
            <Button variant="outline" className="h-12 w-12 rounded-2xl bg-white border-slate-100 flex items-center justify-center hover:bg-slate-50 transition-all">
               <Bookmark className="h-5 w-5 text-slate-400" />
            </Button>
            <Button variant="outline" className="h-12 w-12 rounded-2xl bg-white border-slate-100 flex items-center justify-center hover:bg-slate-50 transition-all">
               <History className="h-5 w-5 text-slate-400" />
            </Button>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        {/* Visual Asset Node */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-12">
           <div className="relative group overflow-hidden rounded-[3rem] border border-slate-100 bg-slate-50 aspect-[3.5/5] shadow-2xl shadow-black/[0.05] animate-scale-in">
              {book.cover_image ? (
                <img src={book.cover_image} alt={book.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center space-y-6">
                  <div className="h-20 w-20 rounded-[1.5rem] bg-white shadow-xl flex items-center justify-center text-slate-200">
                      <BookOpen className="h-10 w-10" />
                  </div>
                  <div className="space-y-2">
                      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">Archive_Visual_Ref</p>
                      <p className="text-sm font-bold text-slate-400 italic">Institutional Asset Indexing Sequence {book.id.slice(0, 8)}</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-transparent pointer-events-none" />
           </div>

           <div className="grid grid-cols-2 gap-6 animate-fade-up delay-300">
              <div className="p-8 rounded-[1.8rem] bg-slate-50/50 border border-slate-100 space-y-3">
                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Inventory Status</p>
                 <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full animate-pulse ${book.available_copies > 0 ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    <p className="text-lg font-black text-slate-900">{book.available_copies} Safe Copies</p>
                 </div>
              </div>
              <div className="p-8 rounded-[1.8rem] bg-slate-50/50 border border-slate-100 space-y-3">
                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Archive Node</p>
                 <div className="flex items-center gap-3">
                    <Database className="h-4 w-4 text-indigo-500" />
                    <p className="text-lg font-black text-slate-900">A-102</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Informational Core */}
         <div className="lg:col-span-12 xl:col-span-7 space-y-16">
            <div className="space-y-8 animate-slide-in-right">
               <div className="flex flex-wrap items-center gap-4">
                  <Badge className="bg-indigo-50 text-indigo-600 border-none px-4 py-1.5 text-[10px] uppercase font-black tracking-widest">{book.category || 'Classified'}</Badge>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-100">
                     <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                     <span className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Global Favorite</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white">
                     <ShieldCheck className="h-3 w-3" />
                     <span className="text-[10px] font-black uppercase tracking-widest">Verified Archive</span>
                  </div>
               </div>

               <div className="space-y-4">
                  <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-none">{book.title}</h1>
                  <p className="text-xl md:text-2xl font-medium text-slate-400">by {book.author}</p>
               </div>

               <p className="text-lg font-medium text-slate-500 leading-relaxed max-w-2xl border-l-[3px] border-slate-100 pl-8">
                  {book.description || 'Institutional descriptive data currently undergoing re-indexing. Primary source material available for physical inspection.'}
               </p>
            </div>

            {/* Metadata Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 animate-fade-up delay-500">
               <div className="space-y-4">
                  <div className="flex items-center gap-3 text-indigo-500">
                     <Hash className="h-4 w-4" />
                     <span className="text-[10px] font-black uppercase tracking-widest">Protocol ID</span>
                  </div>
                  <p className="text-base font-bold text-slate-900">{book.isbn}</p>
               </div>
               <div className="space-y-4">
                  <div className="flex items-center gap-3 text-emerald-500">
                     <Calendar className="h-4 w-4" />
                     <span className="text-[10px] font-black uppercase tracking-widest">Asset Year</span>
                  </div>
                  <p className="text-base font-bold text-slate-900">{book.published_year || 'Circa 1920'}</p>
               </div>
               <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sky-500">
                     <Layers className="h-4 w-4" />
                     <span className="text-[10px] font-black uppercase tracking-widest">Access Mode</span>
                  </div>
                  <p className="text-base font-bold text-slate-900">Institutional / Research</p>
               </div>
            </div>

           {/* Action Deployment */}
           <div className="flex flex-col sm:flex-row gap-6 pt-12 animate-fade-up delay-700">
              <Button 
                onClick={() => book.available_copies > 0 ? handleBorrow() : handleReserve()}
                disabled={isBorrowPending || isReservePending}
                className={`h-16 px-12 text-white font-bold text-lg rounded-[1.5rem] shadow-2xl transition-all hover:scale-105 active:scale-95 group flex items-center justify-between min-w-[300px] ${book.available_copies > 0 ? 'bg-slate-900 shadow-slate-900/10 hover:shadow-slate-900/30' : 'bg-amber-600 shadow-amber-900/10 hover:shadow-amber-900/30'}`}
              >
                {(isBorrowPending || isReservePending) ? (
                   <>Processing Node... <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /></>
                ) : book.available_copies > 0 ? (
                   <>Initialize Asset Loan <ArrowRight className="ml-4 h-6 w-6 group-hover:translate-x-1 transition-transform" /> </>
                ) : (
                   <>Archive Reservation <ArrowRight className="ml-4 h-6 w-6 group-hover:translate-x-1 transition-transform" /> </>
                )}
              </Button>
              <Button onClick={() => router.push('/dashboard')} variant="outline" className="h-16 px-12 text-slate-600 hover:text-slate-900 font-bold text-lg rounded-[1.5rem] border-slate-200 gap-4 transition-all hover:border-slate-400 active:scale-[0.98]">
                 <Activity className="h-5 w-5" /> View Logistics
              </Button>
           </div>

           {/* Institutional Footnote */}
           <div className="pt-12 flex items-center gap-6 opacity-30 animate-fade-in delay-1000 grayscale hover:grayscale-0 transition-all">
              <Info className="h-5 w-5" />
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">
                 Assets managed by LibSys Infrastructure Node A-12. <br />
                 All transactions are logged in the immutable Ledger Protocol.
              </p>
           </div>
        </div>
      </div>
    </div>
  )
}
