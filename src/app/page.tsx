'use client'

import React from 'react'
import Link from 'next/link'
import { 
  Library, 
  PlayCircle,
  BookOpen,
  Users,
  BarChart3,
  BookMarked,
  Contact2,
  CalendarDays,
  Search,
  ArrowRight,
  ShieldCheck,
  Zap,
  Star,
  Globe
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const Navbar = () => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-[1200px] h-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-6 flex items-center justify-between shadow-2xl">
      <Link href="/" className="flex items-center gap-3 group">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-xl group-hover:rotate-12 transition-transform">
          <Library className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-black tracking-tighter text-white leading-none uppercase">Library</span>
          <span className="text-[8px] text-indigo-400 font-bold uppercase tracking-[0.2em]">Global OS</span>
        </div>
      </Link>

      <div className="hidden items-center gap-8 lg:flex">
        {['Features', 'Intelligence', 'Protocol', 'Pricing'].map((item) => (
          <Link key={item} href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
            {item}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Link href="/login" className="text-[10px] font-black uppercase tracking-widest text-white hover:text-indigo-400 transition-colors hidden sm:block">
          Login
        </Link>
        <Link href="/signup">
          <Button className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl h-9 px-6 font-black text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-500/20 transition-all active:scale-95">
            Initial Access
          </Button>
        </Link>
      </div>
    </nav>
  )
}

const FeatureCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: string }) => (
  <div className={`p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] hover:bg-white/10 transition-all group animate-fade-up ${delay}`}>
    <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-xl">
      <Icon className="h-7 w-7" />
    </div>
    <div className="space-y-2">
      <h3 className="text-xl font-black text-white tracking-tight">{title}</h3>
      <p className="text-sm text-slate-400 font-medium leading-relaxed">{desc}</p>
    </div>
  </div>
)

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans selection:bg-indigo-500 selection:text-white overflow-hidden relative">
      <Navbar />

      {/* Background System */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-600/10 blur-[130px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600/10 blur-[130px] animate-pulse delay-700" />
        <div className="absolute top-[30%] left-[20%] w-[40%] h-[40%] rounded-full bg-purple-600/5 blur-[120px]" />
      </div>

      <div className="fixed inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-110 pointer-events-none" />
      <div className="fixed inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      {/* Hero Content */}
      <main className="relative z-10 pt-44 pb-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col items-center text-center space-y-12 max-w-4xl mx-auto">
            <div className="space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                <Zap className="h-3 w-3" /> System Status: Operational
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] uppercase">
                The Operating <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-purple-400">System for Knowledge.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
                Streamline intelligence, automate cataloging, and secure global assets with the world's most advanced library infrastructure.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 animate-fade-up delay-200">
              <Link href="/signup">
                <Button className="h-16 px-12 bg-indigo-600 hover:bg-indigo-500 text-white rounded-[1.25rem] font-black text-lg transition-all active:scale-[0.98] shadow-[0_20px_40px_-12px_rgba(79,70,229,0.4)] group flex items-center gap-3">
                  Deploy Library <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button variant="outline" className="h-16 px-12 border-2 border-white/10 text-white hover:bg-white/5 rounded-[1.25rem] font-black text-lg transition-all backdrop-blur-xl group">
                <PlayCircle className="mr-3 h-6 w-6 text-indigo-400" /> System Brief
              </Button>
            </div>

            {/* Social Proof */}
            <div className="pt-12 flex flex-col items-center gap-6 opacity-40 hover:opacity-100 transition-opacity animate-fade-up delay-300">
               <div className="flex -space-x-4">
                  {[1,2,3,4,5].map(i => <div key={i} className="h-12 w-12 rounded-full bg-slate-800 border-2 border-slate-900 shadow-2xl" />)}
               </div>
               <p className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Authorized by 12,400+ Nodes Worldwide</p>
            </div>
          </div>
        </div>
      </main>

      {/* Visual Terminal / Preview Segment */}
      <section className="relative z-10 px-6 lg:px-12 pb-32 animate-fade-up delay-500 text-center">
         <div className="max-w-[1240px] mx-auto p-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] shadow-[0_48px_100px_-24px_rgba(0,0,0,1)] group overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-30" />
            <img 
               src="/dashboard-preview.png" 
               alt="System Interface" 
               className="w-full h-auto rounded-[2rem] border border-white/5 grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000"
            />
         </div>
      </section>

      {/* Advanced Features Segment */}
      <section className="relative z-10 bg-slate-950 border-t border-white/5 py-32">
        <div className="container mx-auto px-6 lg:px-12">
           <div className="flex flex-col items-center text-center space-y-4 mb-20">
              <span className="text-indigo-500 text-[10px] font-black uppercase tracking-[0.3em]">Core Protocols</span>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase">High-Performance Infrastructure</h2>
              <div className="h-1 w-20 bg-indigo-600/30 rounded-full" />
           </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={BookMarked} 
              title="Identity Engine" 
              desc="Advanced biometric-grade cataloging for every physical and digital asset in your network."
              delay="delay-0"
            />
            <FeatureCard 
              icon={Users} 
              title="Neural Members" 
              desc="Intelligent membership management with automated lifecycle protocols and security layers."
              delay="delay-100"
            />
            <FeatureCard 
              icon={ShieldCheck} 
              title="Military Security" 
              desc="End-to-end encryption for every transaction, borrow record, and user metadata session."
              delay="delay-200"
            />
            <FeatureCard 
              icon={BarChart3} 
              title="Live Telemetry" 
              desc="Real-time analytical streams providing deep insights into resource circulation and usage."
              delay="delay-300"
            />
            <FeatureCard 
              icon={Globe} 
              title="Global Grid" 
              desc="Scale your library across multiple nodes and locations with instant synchronization."
              delay="delay-400"
            />
            <FeatureCard 
              icon={Star} 
              title="Elite Support" 
              desc="24/7 dedicated engineering support for mission-critical library infrastructures."
              delay="delay-500"
            />
          </div>
        </div>
      </section>

      {/* Deployment CTA */}
      <section className="relative z-10 py-44 overflow-hidden">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-600/10 blur-[150px] opacity-50" />
         <div className="container mx-auto px-6 lg:px-12 text-center space-y-12 relative z-10">
            <div className="space-y-6">
               <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-[0.9]">Ready to <br /> Initialize?</h2>
               <p className="text-slate-400 font-bold uppercase text-xs tracking-widest italic">Prepare your node for deployment today.</p>
            </div>
            <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6">
               <Link href="/signup">
                  <Button className="h-16 px-14 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-[1.25rem] font-black text-xl shadow-xl shadow-orange-500/20 active:translate-y-1 transition-all">
                     Confirm Deployment
                  </Button>
               </Link>
               <Button className="h-16 px-14 bg-white/5 border border-white/10 text-white hover:bg-white/10 rounded-[1.25rem] font-black text-xl backdrop-blur-2xl active:translate-y-1 transition-all">
                  Contact Command
               </Button>
            </div>
         </div>
      </section>

      {/* System Footer */}
      <footer className="relative z-10 py-20 border-t border-white/5 bg-[#050505]">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-10">
           <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
                 <Library className="h-6 w-6" />
              </div>
              <div className="flex flex-col uppercase tracking-tighter">
                <span className="text-sm font-black text-white">Library Infrastructure</span>
                <span className="text-[10px] text-slate-500 font-bold tracking-widest">© 2026 Core Protocol Unit</span>
              </div>
           </div>
           
           <div className="flex gap-10">
              {['Security', 'Status', 'Terminals', 'Identity'].map(item => (
                 <Link key={item} href="#" className="text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest transition-colors">{item}</Link>
              ))}
           </div>
        </div>
      </footer>

      {/* Floating UI Elements for WOW effect */}
      <div className="absolute top-[20%] left-[5%] p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl animate-float opacity-30 pointer-events-none hidden lg:block">
         <BookOpen className="h-8 w-8 text-indigo-400" />
      </div>
      <div className="absolute bottom-[30%] right-[8%] p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full animate-float opacity-30 pointer-events-none hidden lg:block delay-700">
         <BarChart3 className="h-10 w-10 text-blue-400" />
      </div>
    </div>
  )
}
