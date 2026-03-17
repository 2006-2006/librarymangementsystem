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
  Check,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Star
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
    <div className="min-h-screen relative flex items-center justify-center p-6 font-sans antialiased overflow-hidden">
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 z-0 bg-slate-950">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px] animate-pulse delay-700" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-purple-600/10 blur-[100px]" />
      </div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100" />
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Glass Card Container */}
      <div className="relative z-10 w-full max-w-[1000px] grid lg:grid-cols-2 bg-white/5 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] overflow-hidden animate-fade-up">
        
        {/* Visual Side */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-indigo-600/20 to-transparent border-r border-white/5">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 w-fit group">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-[0_0_20px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform">
                <Library className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white leading-none">Library</span>
                <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest">Global Infrastructure</span>
              </div>
            </Link>

            <div className="space-y-4 pt-10">
              <h2 className="text-4xl font-black text-white leading-tight">
                Secure your <br />
                <span className="text-indigo-400">digital assets.</span>
              </h2>
              <p className="text-slate-400 font-medium leading-relaxed max-w-sm">
                Access the world's most advanced library management platform with military-grade security and intuitive analytics.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group cursor-default">
              <div className="h-10 w-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-105 transition-transform">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Encrypted Core</p>
                <p className="text-xs text-slate-500 font-medium">End-to-end data safety protocol.</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between opacity-50">
               <div className="flex items-center gap-2">
                  <Star className="h-3 w-3 text-indigo-400 fill-indigo-400" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-tighter">Trusted by 14k+ Institutions</span>
               </div>
               <span className="text-[9px] font-bold text-slate-500">v2.4.0-STABLE</span>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <div className="p-10 lg:p-16 flex flex-col justify-center">
          <div className="space-y-8 max-w-[360px] mx-auto w-full">
            <div className="text-center lg:text-left space-y-2">
              <h1 className="text-3xl font-black text-white tracking-tight leading-none">Login</h1>
              <p className="text-slate-400 font-medium">Initialize your session to proceed.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Identity Endpoint</Label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                    <Input 
                      name="email" 
                      type="email" 
                      placeholder="Enter your email" 
                      className="h-14 pl-12 bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:border-indigo-500/50 focus:bg-white/10 transition-all font-medium" 
                      required 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                   <div className="flex justify-between items-center px-1">
                      <Label className="text-xs font-black text-slate-400 uppercase tracking-widest">Secret Key</Label>
                      <Link href="#" className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase tracking-widest underline decoration-2 underline-offset-4">Reset</Link>
                   </div>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                    <Input 
                      name="password" 
                      type="password" 
                      placeholder="••••••••••••" 
                      className="h-14 pl-12 bg-white/5 border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:border-indigo-500/50 focus:bg-white/10 transition-all font-medium" 
                      required 
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 cursor-pointer group select-none">
                  <div className="relative h-5 w-5 rounded-md bg-white/5 border border-white/20 group-hover:bg-white/10 transition-colors">
                    <input type="checkbox" className="absolute inset-0 opacity-0 cursor-pointer peer" name="remember" />
                    <Check className="absolute inset-0 m-auto h-3 w-3 text-indigo-400 opacity-0 peer-checked:opacity-100 transition-all scale-50 peer-checked:scale-100" />
                  </div>
                  <span className="text-xs font-bold text-slate-400 group-hover:text-slate-200 transition-colors">Keep session active</span>
                </label>
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-14 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-lg transition-all active:scale-[0.98] shadow-[0_20px_40px_-12px_rgba(79,70,229,0.4)] group flex items-center justify-center gap-2"
              >
                {isLoading ? "Synchronizing..." : "Initialize Session"}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <div className="text-center pt-2">
                <p className="text-slate-500 text-xs font-bold">
                  NO ACCOUNT SECURED?{" "}
                  <Link href="/signup" className="text-white hover:text-indigo-400 transition-colors border-b-2 border-white/10 hover:border-indigo-400 pb-0.5">CREATE ONE</Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Side visual accents */}
      <div className="absolute top-[15%] left-[5%] aspect-square h-1 bg-white opacity-20 rotate-45" />
      <div className="absolute bottom-[20%] right-[5%] aspect-square h-2 bg-indigo-400 opacity-10 rounded-full" />
    </div>
  )
}
