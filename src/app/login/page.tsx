'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { login } from './actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Library, 
  Lock,
  Mail,
  Check
} from 'lucide-react'
import { toast } from 'sonner'

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)
    
    const formData = new FormData(event.currentTarget)
    const err = await login(formData)
    if (err) {
      toast.error(err)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 font-sans antialiased">
      <div className="w-full max-w-[480px] bg-gradient-to-b from-[#1e40af] to-[#1e3a8a] rounded-[2rem] shadow-2xl p-10 lg:p-14 space-y-8 animate-fade-up">
        {/* Header */}
        <div className="flex items-center justify-center gap-3">
           <Library className="h-10 w-10 text-white" />
           <div className="flex flex-col">
              <span className="text-2xl font-bold text-white leading-none">Library</span>
              <span className="text-[10px] text-white/70 font-medium uppercase tracking-widest">Management System</span>
           </div>
        </div>

        <div className="text-center space-y-2">
           <h1 className="text-4xl font-bold text-white">Login</h1>
           <p className="text-white/70 font-medium">Access your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
           <div className="space-y-5">
              <div className="space-y-2">
                 <Label className="text-sm font-bold text-white/90 flex items-center gap-2">
                    <Mail className="h-4 w-4" /> Email Address
                 </Label>
                 <Input 
                    name="email" 
                    type="email" 
                    placeholder="name@example.com" 
                    className="h-14 bg-white border-none rounded-xl text-slate-900 placeholder:text-slate-400 font-medium focus:ring-4 focus:ring-white/20 transition-all" 
                    required 
                 />
              </div>
              <div className="space-y-2">
                 <Label className="text-sm font-bold text-white/90 flex items-center gap-2">
                    <Lock className="h-4 w-4" /> Password
                 </Label>
                 <Input 
                    name="password" 
                    type="password" 
                    placeholder="Enter your password" 
                    className="h-14 bg-white border-none rounded-xl text-slate-900 placeholder:text-slate-400 font-medium focus:ring-4 focus:ring-white/20 transition-all" 
                    required 
                 />
              </div>
           </div>

           <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                 <div className="relative h-5 w-5 rounded bg-white/20 border border-white/30 group-hover:bg-white/30 transition-colors">
                    <input type="checkbox" className="absolute inset-0 opacity-0 cursor-pointer peer" name="remember" />
                    <Check className="absolute inset-0 m-auto h-3 w-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                 </div>
                 <span className="text-sm font-medium text-white/80">Remember Me</span>
              </label>
              <Link href="#" className="text-sm font-bold text-white hover:underline transition-all">Forgot Password?</Link>
           </div>

           <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full h-14 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-bold text-xl shadow-xl border-b-4 border-blue-800 transition-all active:border-b-0 active:translate-y-1"
           >
              {isLoading ? "Authenticating..." : "Login"}
           </Button>

           <div className="text-center pt-4">
              <p className="text-white/70 text-sm font-medium">
                 Don't have an account?{" "}
                 <Link href="/signup" className="text-white font-bold hover:underline">Sign Up</Link>
              </p>
           </div>
        </form>
      </div>
    </div>
  )
}
