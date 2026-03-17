'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { signup } from '@/app/login/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Library, 
  Lock,
  Mail,
  User,
  ShieldCheck
} from 'lucide-react'
import { toast } from 'sonner'

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)
    
    const formData = new FormData(event.currentTarget)
    const err = await signup(formData)
    if (err) {
      toast.error(err)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 font-sans antialiased relative overflow-hidden">
      {/* Decorative background plants/shelf could go here as absolute images */}
      <div className="w-full max-w-[520px] bg-white rounded-[2rem] shadow-2xl p-10 lg:p-14 space-y-8 animate-fade-up border border-slate-100 relative z-10">
        {/* Header */}
        <div className="flex items-center justify-center gap-3">
           <Library className="h-10 w-10 text-[#1e40af]" />
           <div className="flex flex-col">
              <span className="text-2xl font-bold text-slate-900 leading-none">Library</span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Management System</span>
           </div>
        </div>

        <div className="text-center space-y-2">
           <h1 className="text-4xl font-bold text-slate-900">Create Your Account</h1>
           <p className="text-slate-500 font-medium italic">Join our library community!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
           <div className="space-y-4">
              <div className="space-y-2">
                 <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-[#1e40af] transition-colors" />
                    <Input 
                        name="full_name" 
                        placeholder="Full Name" 
                        className="h-14 pl-12 bg-slate-50 border-slate-100 rounded-xl text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-[#1e40af] transition-all" 
                        required 
                    />
                 </div>
              </div>
              <div className="space-y-2">
                 <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-[#1e40af] transition-colors" />
                    <Input 
                        name="email" 
                        type="email" 
                        placeholder="Email Address" 
                        className="h-14 pl-12 bg-slate-50 border-slate-100 rounded-xl text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-[#1e40af] transition-all" 
                        required 
                    />
                 </div>
              </div>
              <div className="space-y-2">
                 <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-[#1e40af] transition-colors" />
                    <Input 
                        name="password" 
                        type="password" 
                        placeholder="Password" 
                        className="h-14 pl-12 bg-slate-50 border-slate-100 rounded-xl text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-[#1e40af] transition-all" 
                        required 
                    />
                 </div>
              </div>
              <div className="space-y-2">
                 <div className="relative group">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-[#1e40af] transition-colors" />
                    <Input 
                        name="confirm_password" 
                        type="password" 
                        placeholder="Confirm Password" 
                        className="h-14 pl-12 bg-slate-50 border-slate-100 rounded-xl text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-[#1e40af] transition-all" 
                        required 
                    />
                 </div>
              </div>
           </div>

           <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full h-14 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl font-bold text-xl shadow-xl border-b-4 border-orange-800 transition-all active:border-b-0 active:translate-y-1"
           >
              {isLoading ? "Enrolling..." : "Sign Up"}
           </Button>

           <div className="text-center pt-4 space-y-4">
              <p className="text-slate-500 text-sm font-medium">
                 Already have an account?{" "}
                 <Link href="/login" className="text-[#1e40af] font-bold hover:underline">Login</Link>
              </p>
              <p className="text-[10px] text-slate-400 leading-tight">
                 By signing up, you agree to our <Link href="#" className="underline">Terms of Service</Link> and <Link href="#" className="underline">Privacy Policy</Link>
              </p>
           </div>
        </form>
      </div>
    </div>
  )
}
