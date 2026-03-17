'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  User, 
  Settings, 
  Shield, 
  ChevronRight,
  Bell,
  Smartphone,
  Lock,
  Loader2
} from 'lucide-react'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

const SettingTab = ({ label, active, onClick }: { label: string, active?: boolean, onClick?: () => void }) => (
  <Button 
    variant="ghost" 
    onClick={onClick}
    className={`h-10 px-8 font-bold text-xs rounded-lg transition-all \${active ? 'bg-[#1e3a5f] text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
  >
    {label}
  </Button>
)

export default function SettingsPage() {
  const supabase = createClient()
  const queryClient = useQueryClient()

  const { data: user, isLoading } = useQuery({
    queryKey: ['user-profile'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return null
      const { data: profile } = await supabase.from('users').select('*').eq('id', user.id).single()
      return { ...user, ...profile }
    }
  })

  const { mutate: handleUpdateProfile, isPending: isUpdating } = useMutation({
    mutationFn: async (formData: FormData) => {
      // Simulate profile update logic
      await new Promise(r => setTimeout(r, 1000))
    },
    onSuccess: () => {
      toast.success('Core preferences synchronized with cloud.')
    }
  })

  if (isLoading) return (
     <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-slate-300" />
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Syncing Node Profile...</p>
     </div>
  )

  return (
    <div className="max-w-[1400px] mx-auto space-y-10 pb-20 animate-fade-in">
      <div className="flex items-center justify-between">
         <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Account Settings</h1>
      </div>

      <div className="flex bg-slate-100 p-1 rounded-xl w-fit">
         <SettingTab label="Profile" active />
         <SettingTab label="Preferences" />
         <SettingTab label="Security" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
         {/* Left Column: Profile & Password */}
         <div className="xl:col-span-8 space-y-12">
            <section className="bg-white border border-slate-100 rounded-[2rem] p-10 shadow-sm space-y-10 animate-fade-up">
               <form action={handleUpdateProfile} className="space-y-10">
                  <div>
                     <h3 className="text-xl font-bold text-slate-800 tracking-tight mb-2">Profile Settings</h3>
                     <div className="h-1 w-12 bg-[#1e3a5f] rounded-full" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Name / Identifier</p>
                        <Input name="name" defaultValue={user?.email?.split('@')[0] || 'Anonymous'} className="h-12 bg-slate-50 border-slate-50 focus:bg-white focus:border-slate-200 transition-all rounded-xl font-bold text-slate-700" />
                     </div>
                     <div className="space-y-2">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Institutional Email</p>
                        <Input name="email" defaultValue={user?.email || ''} className="h-12 bg-slate-50 border-slate-50 focus:bg-white focus:border-slate-200 transition-all rounded-xl font-bold text-slate-700" disabled />
                     </div>
                  </div>
                  
                  <Button type="submit" disabled={isUpdating} className="h-12 px-10 bg-[#1e3a5f] hover:bg-[#152945] text-white font-bold rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95">
                     {isUpdating ? 'Synchronizing...' : 'Save Profile Changes'}
                  </Button>
               </form>

               <div className="space-y-8 pt-10 border-t border-slate-50">
                  <div>
                     <h3 className="text-xl font-bold text-slate-800 tracking-tight mb-2">Security Key</h3>
                     <div className="h-1 w-12 bg-[#1e3a5f] rounded-full" />
                  </div>

                  <div className="space-y-6 max-w-md">
                     <div className="space-y-2">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">New Pattern</p>
                        <Input type="password" placeholder="••••••••" className="h-12 bg-slate-50 border-slate-50 focus:bg-white focus:border-slate-200 transition-all rounded-xl" />
                     </div>
                  </div>
                  
                  <Button onClick={() => toast.info('Key update requires secondary channel verification.')} variant="outline" className="h-12 px-10 border-slate-200 text-slate-600 font-bold rounded-xl transition-all active:scale-95">Rotate Security Key</Button>
               </div>
            </section>
         </div>

         {/* Right Column: Mini Notifications & Preferences */}
         <div className="xl:col-span-4 space-y-12">
            <section className="bg-white border border-slate-100 rounded-[2rem] p-8 shadow-sm space-y-8 animate-fade-up delay-200">
               <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight">System Alerts</h3>
               </div>
               
               <div className="space-y-4">
                  {[
                     { label: 'Email Alerts', active: true },
                     { label: 'App Push', active: true },
                     { label: 'SMS Updates', active: false }
                  ].map((p, i) => (
                     <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-100 transition-all">
                        <span className="text-sm font-bold text-slate-600">{p.label}</span>
                        <div className={`h-6 w-12 rounded-full p-1 transition-colors \${p.active ? 'bg-[#1e3a5f]' : 'bg-slate-200'}`}>
                           <div className={`h-4 w-4 bg-white rounded-full transition-transform \${p.active ? 'translate-x-6' : 'translate-x-0'}`} />
                        </div>
                     </div>
                  ))}
               </div>
            </section>

            <section className="bg-[#1e3a5f] rounded-[2rem] p-8 shadow-2xl text-white space-y-6 animate-fade-up delay-400">
               <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-white" />
               </div>
               <div className="space-y-2">
                  <h4 className="text-xl font-bold tracking-tight">Encryption Mode</h4>
                  <p className="text-xs font-medium text-white/50 leading-relaxed">Transactions are secured with AES-256 institutional grade encryption.</p>
               </div>
               <Button variant="ghost" className="w-full text-white hover:bg-white/10 border border-white/20 font-bold text-sm h-12 rounded-xl">Security Terminal</Button>
            </section>
         </div>
      </div>
    </div>
  )
}
