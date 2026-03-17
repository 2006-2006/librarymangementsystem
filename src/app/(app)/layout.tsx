import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { 
  Library, 
  Bell,
  ChevronDown,
  LayoutDashboard,
  Archive,
  Users,
  BookMarked,
  BarChart3,
  Settings,
  Menu
} from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { revalidatePath } from 'next/cache'
import { AIChatTerminal } from '@/components/ai-chat-terminal'

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: userData } = await supabase
    .from('users')
    .select('role, email')
    .eq('id', user.id)
    .single()

  const role = userData?.role || 'student'
  const email = user.email || ''

  async function signOut() {
    'use server'
    const supabaseServer = await createClient()
    await supabaseServer.auth.signOut()
    revalidatePath('/', 'layout')
    redirect('/login')
  }

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Catalog', href: '/books', icon: Archive },
    { label: 'Members', href: '#', icon: Users },
    { label: 'Loans', href: '/borrowed', icon: BookMarked },
    { label: 'Reports', href: '#', icon: BarChart3 },
    { label: 'Settings', href: '#', icon: Settings },
  ]

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-[#1e40af] selection:text-white antialiased">
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mockup Header: Light background, blue highlight */}
        <header className="h-20 bg-white border-b border-slate-200 px-6 lg:px-12 flex items-center justify-between sticky top-0 z-50">
          <div className="flex items-center gap-12">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1e40af] text-white">
                <Library className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-slate-900 leading-none">Library</span>
                <span className="text-[9px] text-slate-400 font-medium uppercase tracking-widest">Management System</span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => (
                <Link 
                  key={item.label} 
                  href={item.href}
                  className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${
                    item.label === 'Dashboard' 
                    ? 'text-[#1e40af] bg-blue-50/50 border-b-2 border-[#1e40af] rounded-b-none' 
                    : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer group">
               <Bell className="h-5 w-5 text-slate-400 group-hover:text-slate-900 transition-colors" />
               <span className="absolute -top-1 -right-1 h-4 w-4 bg-rose-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-white">3</span>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 pl-6 border-l border-slate-200 cursor-pointer group">
                  <Avatar className="h-10 w-10 border-2 border-white shadow-sm group-hover:border-blue-100 transition-all">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`} />
                    <AvatarFallback className="bg-slate-100 text-slate-600 font-bold uppercase">{email.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <ChevronDown className="h-4 w-4 text-slate-400 group-hover:text-slate-900 transition-all" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 mt-2 rounded-xl p-2 border-slate-100 shadow-2xl">
                <DropdownMenuLabel className="px-3 py-3 border-b border-slate-50 mb-1">
                  <p className="text-sm font-bold text-slate-900 truncate">{email}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{role}</p>
                </DropdownMenuLabel>
                <DropdownMenuItem className="rounded-lg text-sm font-bold p-3 cursor-pointer">Profile Settings</DropdownMenuItem>
                <DropdownMenuItem className="rounded-lg text-sm font-bold p-3 cursor-pointer">Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                <form action={signOut} className="w-full">
                   <button className="w-full flex items-center p-3 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">Sign Out</button>
                </form>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Button variant="ghost" size="icon" className="lg:hidden rounded-lg">
               <Menu className="h-6 w-6" />
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-10 max-w-[1600px] mx-auto w-full">
          {children}
        </main>
        
        <AIChatTerminal />
      </div>
    </div>
  )
}
