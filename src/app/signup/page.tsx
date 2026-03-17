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
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Fingerprint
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
    <div className="min-h-screen relative flex items-center justify-center p-6 font-sans antialiased overflow-hidden">
      {/* Mesh Background - Warm/Cool Mix */}
      <div className="absolute inset-0 z-0 bg-slate-950">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-orange-500/10 blur-[130px] animate-pulse" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-600/20 blur-[130px] animate-pulse delay-1000" />
      </div>

      <div className="absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-110" />
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 w-full max-w-[1100px] grid lg:grid-cols-2 bg-slate-900/40 backdrop-blur-3xl rounded-[3rem] border border-white/10 shadow-[0_48px_80px_-24px_rgba(0,0,0,0.8)] overflow-hidden animate-fade-up">
        
        {/* Creative Panel */}
        <div className="hidden lg:flex flex-col justify-between p-16 relative overflow-hidden bg-gradient-to-br from-white/5 to-transparent">
          <div className="relative z-10 space-y-12">
            <Link href="/" className="flex items-center gap-4 w-fit group">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 shadow-xl group-hover:rotate-12 transition-transform">
                <Library className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white leading-none">Library</span>
                <span className="text-[10px] text-orange-400/80 font-black uppercase tracking-widest">Universal Node</span>
              </div>
            </Link>

            <div className="space-y-6">
              <h2 className="text-5xl font-black text-white leading-[1.1] tracking-tight">
                Scale your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-indigo-400">knowledge grid.</span>
              </h2>
              <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-sm">
                Join the elite network of readers and administrators managing the world's resources.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-10">
               {[
                 { text: 'Dynamic Cataloging Engine', icon: Sparkles },
                 { text: 'Real-time Telemetry', icon: CheckCircle2 },
                 { text: 'Biometric Security Ready', icon: Fingerprint }
               ].map((benefit, i) => (
                 <div key={i} className="flex items-center gap-4 group cursor-default">
                    <div className="h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_10px_#f97316] group-hover:scale-150 transition-transform" />
                    <p className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">{benefit.text}</p>
                 </div>
               ))}
            </div>
          </div>
          
          <div className="relative z-10 flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 mt-20 backdrop-blur-md">
            <div className="flex -space-x-3">
               {[1,2,3,4].map(i => <div key={i} className="h-10 w-10 rounded-full bg-slate-800 border-2 border-slate-900 shadow-xl" />)}
            </div>
            <p className="text-xs font-black text-orange-400 uppercase tracking-widest leading-none">Joined by 2.4k new nodes today</p>
          </div>

          {/* Background element */}
          <div className="absolute top-[20%] right-[-10%] w-[300px] h-[300px] bg-orange-500/5 blur-[80px] rounded-full pointer-events-none" />
        </div>

        {/* Signup Form Panel */}
        <div className="p-12 lg:p-20 relative bg-[#0a0c10]/40">
          <div className="space-y-10 max-w-[400px] mx-auto w-full">
            <div className="space-y-2">
              <h1 className="text-4xl font-black text-white tracking-tighter uppercase">Initialize Node</h1>
              <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em]">Deployment Phase 01: Identity Creation</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Full Legal Name</Label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 group-focus-within:text-orange-400 transition-colors" />
                    <Input 
                        name="full_name" 
                        placeholder="e.g. Satoshi Nakamoto" 
                        className="h-14 pl-12 bg-white/[0.03] border-white/5 rounded-2xl text-white placeholder:text-slate-700 focus:border-orange-500/50 focus:bg-white/[0.05] transition-all font-medium" 
                        required 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Digital Identity (Email)</Label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 group-focus-within:text-orange-400 transition-colors" />
                    <Input 
                        name="email" 
                        type="email" 
                        placeholder="node@infrastructure.com" 
                        className="h-14 pl-12 bg-white/[0.03] border-white/5 rounded-2xl text-white placeholder:text-slate-700 focus:border-orange-500/50 focus:bg-white/[0.05] transition-all font-medium" 
                        required 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Access Key</Label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 group-focus-within:text-orange-400 transition-colors" />
                      <Input 
                          name="password" 
                          type="password" 
                          placeholder="••••••" 
                          className="h-14 pl-12 bg-white/[0.03] border-white/5 rounded-2xl text-white shadow-inner focus:border-orange-500/50 transition-all" 
                          required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Verify Key</Label>
                    <div className="relative group">
                      <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 group-focus-within:text-orange-400 transition-colors" />
                      <Input 
                          name="confirm_password" 
                          type="password" 
                          placeholder="••••••" 
                          className="h-14 pl-12 bg-white/[0.03] border-white/5 rounded-2xl text-white focus:border-orange-500/50 transition-all" 
                          required 
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-16 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-[1.25rem] font-black text-xl shadow-[0_25px_50px_-12px_rgba(249,115,22,0.4)] transition-all active:scale-[0.97] group flex items-center justify-center gap-3"
              >
                {isLoading ? "Provisioning..." : "Confirm Deployment"}
                <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Button>

              <div className="text-center pt-2 space-y-6">
                <p className="text-slate-600 text-[10px] font-black tracking-widest">
                  ALREADY AN ESTABLISHED NODE?{" "}
                  <Link href="/login" className="text-white hover:text-orange-400 transition-colors border-b-2 border-orange-500/20 hover:border-orange-400 pb-1">SIGN IN</Link>
                </p>
                
                <p className="text-[9px] text-slate-700 leading-relaxed max-w-[280px] mx-auto font-bold uppercase tracking-tighter">
                   Upon deployment, you agree to our <Link href="#" className="text-slate-500 hover:text-white">Node Protocals</Link> & <Link href="#" className="text-slate-500 hover:text-white">Data Privacy Layer</Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
