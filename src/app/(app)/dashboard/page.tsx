'use client'

import React from "react"
import { useQuery } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { 
  Library, 
  Users, 
  CalendarDays,
  AlertCircle,
  PlayCircle,
  BookOpen,
  ArrowRight,
  TrendingUp,
  BookMarked
} from 'lucide-react'
import { Button } from "@/components/ui/button"
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Cell, PieChart, Pie
} from 'recharts'

// Mock Data for Charts
const monthlyData = [
  { name: 'Jan', loans: 100, returns: 80 },
  { name: 'Feb', loans: 120, returns: 90 },
  { name: 'Mar', loans: 250, returns: 180 },
  { name: 'Apr', loans: 200, returns: 220 },
  { name: 'May', loans: 280, returns: 200 },
  { name: 'Jun', loans: 320, returns: 260 },
]

const inventoryData = [
  { name: 'Available', value: 3034, color: '#3b82f6' },
  { name: 'On Loan', value: 187, color: '#22c55e' },
  { name: 'Reserved', value: 100, color: '#f97316' },
]

const pieData = [
  { name: 'On Loan', value: 187, color: '#3b82f6' },
  { name: 'Overdue', value: 24, color: '#ef4444' },
  { name: 'Available', value: 3034, color: '#22c55e' },
]

const popularBooks = [
  { id: 1, title: 'To Kill a Mockingbird', author: 'Harper Lee', rank: 1, cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=200&h=300&auto=format&fit=crop' },
  { id: 2, title: '1984', author: 'George Orwell', rank: 2, cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=200&h=300&auto=format&fit=crop' },
  { id: 3, title: 'The Catcher in the Rye', author: 'J.D. Salinger', rank: 3, cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=200&h=300&auto=format&fit=crop' },
  { id: 4, title: 'The Hobbit', author: 'J.R.R. Tolkien', rank: 4, cover: 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?q=80&w=200&h=300&auto=format&fit=crop' },
  { id: 5, title: 'The Da Vinci Code', author: 'Dan Brown', rank: 5, cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=200&h=300&auto=format&fit=crop' },
]

const recentActivity = [
  { id: 1, user: 'John Smith', action: 'borrowed', book: '"The Great Gatsby"', time: '2 hrs ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
  { id: 2, user: 'Sarah Lee', action: 'returned', book: '"Moby Dick"', time: '5 hrs ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: 3, user: 'David Brown', action: 'reserved', book: '"Sapiens: A Brief History of Humankind"', time: 'Yesterday', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David' },
  { id: 4, user: 'Emily Wilson', action: 'joined the library', type: 'New Member', time: '2 days ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily' },
]

const dueSoon = [
  { id: 1, title: 'Modern Romance', due: 'Due in 2 Days' },
  { id: 2, title: 'History of Time', due: 'Due in 3 Days' },
  { id: 3, title: 'Python Programming', due: 'Due in 4 Days' },
  { id: 4, title: 'Little Women', due: 'Due in 5 Days' },
]

const StatCard = ({ icon: Icon, value, label, color }: { icon: any, value: string, label: string, color: string }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 group hover:shadow-md transition-all">
    <div className={`h-14 w-14 rounded-xl flex items-center justify-center ${color} text-white shadow-lg`}>
      <Icon className="h-7 w-7" />
    </div>
    <div className="space-y-0.5">
       <p className="text-2xl font-black text-slate-900 leading-none">{value}</p>
       <p className="text-xs font-bold text-slate-400 uppercase tracking-tight">{label}</p>
    </div>
  </div>
)

export default function DashboardPage() {
  const supabase = createClient()

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser()
      return user
    }
  })

  const { data: stats } = useQuery({
    queryKey: ['stats', user?.id],
    queryFn: async () => {
        const [books, members, borrowed, overdue] = await Promise.all([
            supabase.from('books').select('count', { count: 'exact', head: true }),
            supabase.from('users').select('count', { count: 'exact', head: true }),
            supabase.from('borrow_records').select('count', { count: 'exact', head: true }).is('return_date', null).eq('status', 'active'),
            supabase.from('borrow_records').select('count', { count: 'exact', head: true }).is('return_date', null).eq('status', 'overdue')
        ])
        return {
            totalBooks: books.count || 3245,
            totalMembers: members.count || 1238,
            activeBorrows: borrowed.count || 187,
            overdueCount: overdue.count || 24
        }
    },
    enabled: !!user?.id
  })

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#1e40af] to-[#3b82f6] rounded-[2.5rem] p-12 lg:p-16 text-white shadow-2xl shadow-blue-100">
         <div className="relative z-10 grid lg:grid-cols-2 items-center gap-12">
            <div className="space-y-8">
               <div className="space-y-4">
                  <h1 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight uppercase">
                    Efficient Library <br />
                    Management System
                  </h1>
                  <p className="text-lg text-white/80 font-medium max-w-lg leading-relaxed">
                    Simplify the way you manage your library with our powerful software.
                  </p>
               </div>
               <div className="flex flex-wrap gap-4 pt-4">
                  <Button className="h-12 px-8 bg-white text-[#1e40af] hover:bg-slate-50 rounded-lg font-bold text-sm shadow-xl transition-all hover:scale-105">
                    Get Started
                  </Button>
                  <Button variant="outline" className="h-12 px-8 border-2 border-white/30 text-white hover:bg-white/10 rounded-lg font-bold text-sm bg-transparent backdrop-blur-md">
                    <PlayCircle className="mr-2 h-5 w-5" /> Watch Demo
                  </Button>
               </div>
            </div>
            <div className="hidden lg:block">
               <img 
                 src="/hero-illustration.png" 
                 alt="Library System" 
                 className="w-full h-auto drop-shadow-2xl animate-float" 
               />
            </div>
         </div>
         {/* Decorative elements */}
         <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-[30deg] translate-x-1/2 pointer-events-none" />
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
         <StatCard icon={BookOpen} value={(stats?.totalBooks || 3245).toLocaleString()} label="Total Books" color="bg-[#1e40af]" />
         <StatCard icon={Users} value={(stats?.totalMembers || 1238).toLocaleString()} label="Active Members" color="bg-orange-500" />
         <StatCard icon={CalendarDays} value={(stats?.activeBorrows || 187).toLocaleString()} label="Books on Loan" color="bg-emerald-500" />
         <StatCard icon={AlertCircle} value={(stats?.overdueCount || 24).toLocaleString()} label="Overdue Books" color="bg-rose-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         {/* Left Column */}
         <div className="lg:col-span-12 xl:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Loan Status Overview */}
               <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
                  <h3 className="text-lg font-black text-slate-800 tracking-tight">Loan Status Overview</h3>
                  <div className="flex items-center gap-8 h-[200px]">
                     <div className="w-1/2 h-full">
                        <ResponsiveContainer width="100%" height="100%">
                           <PieChart>
                              <Pie
                                 data={pieData}
                                 innerRadius={50}
                                 outerRadius={80}
                                 paddingAngle={5}
                                 dataKey="value"
                                 stroke="none"
                              >
                                 {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                 ))}
                              </Pie>
                              <Tooltip />
                           </PieChart>
                        </ResponsiveContainer>
                     </div>
                     <div className="w-1/2 space-y-4">
                        {pieData.map((item) => (
                           <div key={item.name} className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: item.color }} />
                                 <span className="text-xs font-bold text-slate-500">{item.name}</span>
                              </div>
                              <span className="text-xs font-black text-slate-800">{item.value.toLocaleString()}</span>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>

               {/* Recent Activity */}
               <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
                  <h3 className="text-lg font-black text-slate-800 tracking-tight">Recent Activity</h3>
                  <div className="space-y-4">
                     {recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-center gap-4 group">
                           <img src={activity.avatar} alt={activity.user} className="h-10 w-10 rounded-full bg-slate-100 border-2 border-white shadow-sm" />
                           <div className="flex-1 min-w-0">
                              <p className="text-xs text-slate-800 font-bold truncate">
                                 <span className="font-black">{activity.user}</span> {activity.action} <span className="italic">{activity.book}</span>
                              </p>
                              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{activity.time}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* Popular Books */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
               <h3 className="text-lg font-black text-slate-800 tracking-tight">Popular Books</h3>
               <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-6">
                  {popularBooks.map((book) => (
                     <div key={book.id} className="space-y-3 group cursor-pointer hover:-translate-y-1 transition-all">
                        <div className="aspect-[3/4] relative rounded-xl overflow-hidden shadow-lg shadow-slate-200">
                           <img src={book.book_id ? '' : book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 duration-700 transition-transform" />
                           <div className="absolute top-2 left-2 h-6 w-6 rounded-lg bg-black/50 backdrop-blur-sm flex items-center justify-center text-[10px] font-black text-white">{book.rank}</div>
                        </div>
                        <div className="space-y-0.5">
                           <p className="text-xs font-black text-slate-900 truncate leading-tight">{book.title}</p>
                           <p className="text-[10px] font-bold text-slate-400 truncate">{book.author}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Monthly Trends */}
               <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
                  <h3 className="text-lg font-black text-slate-800 tracking-tight">Monthly Borrowing Trends</h3>
                  <div className="h-[250px] w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={monthlyData}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                           <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                           <YAxis stroke="#94a3b8" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                           <Tooltip />
                           <Legend />
                           <Line type="monotone" dataKey="loans" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
                           <Line type="monotone" dataKey="returns" stroke="#22c55e" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
                        </LineChart>
                     </ResponsiveContainer>
                  </div>
               </div>

               {/* Inventory Status */}
               <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
                  <h3 className="text-lg font-black text-slate-800 tracking-tight">Inventory Status</h3>
                  <div className="h-[250px] w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={inventoryData}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                           <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                           <YAxis stroke="#94a3b8" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                           <Tooltip />
                           <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                              {inventoryData.map((entry, index) => (
                                 <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                           </Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  </div>
               </div>
            </div>
         </div>

         {/* Right Column / Side Widgets */}
         <div className="lg:col-span-12 xl:col-span-4 space-y-8">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
               <h3 className="text-lg font-black text-slate-800 tracking-tight">Due Soon</h3>
               <div className="space-y-1">
                  {dueSoon.map((item) => (
                     <div key={item.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-all cursor-pointer group">
                        <div className="flex items-center gap-4">
                           <div className="h-10 w-10 rounded-lg bg-blue-50 text-[#1e40af] flex items-center justify-center">
                              <CalendarDays className="h-5 w-5" />
                           </div>
                           <p className="text-sm font-black text-slate-900">{item.title}</p>
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.due}</p>
                     </div>
                  ))}
               </div>
               <Button variant="ghost" className="w-full text-xs font-bold text-slate-400 hover:text-slate-900 h-10 rounded-xl">
                  View All Detailed Schedule
               </Button>
            </div>

            {/* Support Widget */}
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-3xl p-8 text-white space-y-6 shadow-xl shadow-indigo-100 relative overflow-hidden">
               <div className="relative z-10 space-y-4">
                  <h3 className="text-xl font-black italic">Need assistance?</h3>
                  <p className="text-sm text-indigo-100 font-medium leading-relaxed">Our librarians are ready to help you find your next great read.</p>
                  <Button className="w-full bg-white text-indigo-600 hover:bg-slate-50 font-black rounded-xl h-12 shadow-lg transition-all hover:scale-[1.02]">
                     Contact Support
                  </Button>
               </div>
               <Library className="absolute -right-6 -bottom-6 h-32 w-32 text-white/10 rotate-12" />
            </div>
         </div>
      </div>
   </div>
  )
}
