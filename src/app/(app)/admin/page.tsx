'use client'

import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { redirect } from 'next/navigation'
import { 
  Users, 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Loader2,
  Shield,
  ArrowRight,
  Plus,
  Search,
  BookMarked,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { format } from 'date-fns'
import { toast } from 'sonner'

export default function AdminPage() {
  const supabase = createClient()
  const queryClient = useQueryClient()

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['user-role'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return null
      const { data: profile } = await supabase.from('users').select('role').eq('id', user.id).single()
      return { ...user, role: profile?.role }
    }
  })

  // Role check
  if (!userLoading && user && user.role !== 'admin' && user.role !== 'librarian') {
    redirect('/dashboard')
  }

  const { data: reservations, isLoading: reservationsLoading } = useQuery({
    queryKey: ['admin-reservations'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('reservations')
        .select('*, books(*), users(*)')
        .eq('status', 'pending')
      if (error) throw error
      return data
    }
  })

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const [books, loans, users, activeReservations] = await Promise.all([
        supabase.from('books').select('count', { count: 'exact', head: true }),
        supabase.from('borrow_records').select('count', { count: 'exact', head: true }).is('return_date', null),
        supabase.from('users').select('count', { count: 'exact', head: true }),
        supabase.from('reservations').select('count', { count: 'exact', head: true }).eq('status', 'pending')
      ])
      return {
        totalBooks: books.count || 0,
        activeLoans: loans.count || 0,
        totalUsers: users.count || 0,
        pendingReservations: activeReservations.count || 0
      }
    }
  })

  const { mutate: handleApprove } = useMutation({
    mutationFn: async (reservationId: string) => {
      // 1. Approve reservation
      const { data: res } = await supabase.from('reservations').select('*').eq('id', reservationId).single()
      const { error: approveError } = await supabase
        .from('reservations')
        .update({ status: 'approved' })
        .eq('id', reservationId)
      if (approveError) throw approveError

      // 2. Create borrow record automatically (or we can just leave it as approved)
      // For this system, let's say approve means "ready to pick up"
    },
    onSuccess: () => {
      toast.success('Reservation approved.')
      queryClient.invalidateQueries({ queryKey: ['admin-reservations'] })
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] })
    }
  })

  const { mutate: handleReject } = useMutation({
    mutationFn: async (reservationId: string) => {
      const { error } = await supabase
        .from('reservations')
        .update({ status: 'cancelled' })
        .eq('id', reservationId)
      if (error) throw error
    },
    onSuccess: () => {
      toast.success('Reservation rejected.')
      queryClient.invalidateQueries({ queryKey: ['admin-reservations'] })
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] })
    }
  })

  return (
    <div className="max-w-[1400px] mx-auto space-y-16 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
         <div className="space-y-1.5">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Administrative Portal</h1>
            <p className="text-sm font-medium text-slate-500">Node Management & Institutional Overviews.</p>
         </div>
         <div className="flex items-center gap-4">
            <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-6 h-12 font-bold text-sm shadow-xl flex items-center gap-2">
               <Plus className="h-4 w-4" /> Add New Asset
            </Button>
         </div>
      </div>

      {/* Admin Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         {[
            { label: 'Total Inventory', val: stats?.totalBooks, icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Active Circulation', val: stats?.activeLoans, icon: Clock, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Registered Nodes', val: stats?.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Awaiting Approvals', val: stats?.pendingReservations, icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' }
         ].map((stat, i) => (
            <div key={i} className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm space-y-6 animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
               <div className={`h-12 w-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center border border-slate-100/50`}>
                  <stat.icon className="h-6 w-6" />
               </div>
               <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-4xl font-bold text-slate-900 tracking-tight">{statsLoading ? '...' : stat.val}</p>
               </div>
            </div>
         ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-16">
         {/* Pending Reservations Table */}
         <div className="xl:col-span-12 space-y-8">
            <div className="flex items-center justify-between">
               <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Reservation Requests</h3>
               <Badge className="bg-slate-100 text-slate-900 border-none font-bold text-[10px] px-3 py-1">Institutional Priority</Badge>
            </div>

            <div className="bg-white border border-slate-100 rounded-[3rem] shadow-2xl shadow-black/[0.02] overflow-hidden">
               {reservationsLoading ? (
                  <div className="p-20 flex flex-col items-center justify-center gap-4 text-slate-400">
                     <Loader2 className="h-8 w-8 animate-spin" />
                     <p className="text-xs font-bold uppercase tracking-widest">Scanning Repository...</p>
                  </div>
               ) : reservations?.length === 0 ? (
                  <div className="p-32 flex flex-col items-center justify-center text-center space-y-6">
                     <div className="h-16 w-16 bg-slate-50 rounded-[1.5rem] flex items-center justify-center border border-slate-100">
                        <CheckCircle2 className="h-8 w-8 text-slate-200" />
                     </div>
                     <p className="text-sm font-bold text-slate-400">All reservation nodes synchronized. No pending requests.</p>
                  </div>
               ) : (
                  <Table>
                     <TableHeader className="bg-slate-50/50">
                        <TableRow className="border-slate-100 hover:bg-transparent">
                           <TableHead className="h-20 px-12 text-xs font-bold text-slate-400 uppercase tracking-widest">Requester</TableHead>
                           <TableHead className="h-20 px-12 text-xs font-bold text-slate-400 uppercase tracking-widest">Asset Details</TableHead>
                           <TableHead className="h-20 px-12 text-xs font-bold text-slate-400 uppercase tracking-widest">Requested On</TableHead>
                           <TableHead className="h-20 px-12 text-right"></TableHead>
                        </TableRow>
                     </TableHeader>
                     <TableBody>
                        {reservations?.map((res: any, i: number) => (
                           <TableRow key={res.id} className="border-slate-50 group transition-all animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                              <TableCell className="py-10 px-12">
                                 <div className="flex items-center gap-6">
                                    <div className="h-14 w-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200 font-bold uppercase text-xs">
                                       {res.users?.email?.charAt(0)}
                                    </div>
                                    <div className="space-y-1">
                                       <p className="text-sm font-bold text-slate-900 tracking-tight">{res.users?.email}</p>
                                       <p className="text-[10px] font-bold text-slate-400 uppercase">Role: {res.users?.role}</p>
                                    </div>
                                 </div>
                              </TableCell>
                              <TableCell className="py-10 px-12">
                                 <div className="space-y-1">
                                    <p className="text-sm font-bold text-slate-900 tracking-tight">{res.books?.title}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">ISBN: {res.books?.isbn}</p>
                                 </div>
                              </TableCell>
                              <TableCell className="py-10 px-12 text-sm font-bold text-slate-600">
                                 {format(new Date(res.request_date), 'MMM dd, HH:mm')}
                              </TableCell>
                              <TableCell className="py-10 px-12 text-right">
                                 <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                                    <Button 
                                      onClick={() => handleApprove(res.id)}
                                      className="h-10 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] uppercase tracking-widest rounded-xl transition-all active:scale-95 shadow-lg shadow-emerald-500/10"
                                    > Approve </Button>
                                    <Button 
                                      onClick={() => handleReject(res.id)}
                                      className="h-10 px-6 bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold text-[10px] uppercase tracking-widest rounded-xl transition-all active:scale-95 border border-rose-100"
                                    > Reject </Button>
                                 </div>
                              </TableCell>
                           </TableRow>
                        ))}
                     </TableBody>
                  </Table>
               )}
            </div>
         </div>
      </div>
    </div>
  )
}
