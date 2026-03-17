'use client'

import React, { useEffect, useState } from 'react'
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
  ChevronRight,
  ArrowRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const Navbar = () => {
  return (
    <nav className="fixed top-0 z-[100] w-full h-20 bg-white/10 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto flex h-full items-center justify-between px-6 lg:px-12">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-xl text-[#1e40af]">
            <Library className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white leading-none">Library</span>
            <span className="text-[10px] text-white/70 font-medium tracking-tight">Management System</span>
          </div>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {['Home', 'Features', 'About', 'Pricing', 'Contact'].map((item) => (
            <Link key={item} href="#" className={`text-sm font-semibold transition-colors ${item === 'Home' ? 'text-white border-b-2 border-white pb-1' : 'text-white/80 hover:text-white'}`}>
              {item}
            </Link>
          ))}
        </div>

        <Link href="/signup">
          <Button className="bg-[#1e40af] hover:bg-[#1d4ed8] text-white rounded-md px-6 h-10 font-bold text-sm shadow-lg transition-all">
            Sign Up
          </Button>
        </Link>
      </div>
    </nav>
  )
}

const FeatureSummary = ({ icon: Icon, title, desc, color }: { icon: any, title: string, desc: string, color: string }) => (
  <div className="flex gap-4 p-6 bg-white rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
    <div className={`h-14 w-14 shrink-0 flex items-center justify-center rounded-full ${color} text-white`}>
      <Icon className="h-7 w-7" />
    </div>
    <div className="space-y-1">
      <h3 className="text-base font-bold text-slate-900">{title}</h3>
      <p className="text-xs text-slate-500 font-medium leading-tight">{desc}</p>
    </div>
  </div>
)

const KeyFeature = ({ icon: Icon, title, desc, color }: { icon: any, title: string, desc: string, color: string }) => (
  <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
    <div className={`h-16 w-16 shrink-0 flex items-center justify-center rounded-full ${color}`}>
      <Icon className="h-8 w-8 text-white" />
    </div>
    <div className="space-y-1">
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-xs text-slate-500 font-medium">{desc}</p>
    </div>
  </div>
)

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-[#1e40af] selection:text-white overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-20 overflow-hidden bg-gradient-to-b from-[#1e40af] to-[#3b82f6]">
        {/* Waves background elements would go here as SVG/CSS */}
        <div className="container mx-auto px-6 lg:px-12 pt-24 pb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-10 text-center lg:text-left">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight">
                  Efficient Library <br />
                  Management System
                </h1>
                <p className="text-lg text-white/80 max-w-xl font-medium leading-relaxed">
                  Simplify the way you manage your library with our powerful software.
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Link href="/signup">
                  <Button className="h-12 px-8 bg-white text-[#1e40af] hover:bg-slate-100 rounded-md font-bold text-base transition-all shadow-xl">
                    Get Started
                  </Button>
                </Link>
                <Button variant="outline" className="h-12 px-8 border-2 border-white/30 text-white hover:bg-white/10 rounded-md font-bold text-base transition-all bg-transparent backdrop-blur-sm">
                  <PlayCircle className="mr-2 h-5 w-5" /> Watch Demo
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 animate-float">
                <img 
                  src="/hero-illustration.png" 
                  alt="Library Management Illustration" 
                  className="w-full h-auto drop-shadow-2xl rounded-2xl" 
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/5 rounded-full blur-[100px] pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Summaries */}
      <section className="container mx-auto px-6 lg:px-12 -mt-10 relative z-20">
        <div className="grid md:grid-cols-3 gap-6">
          <FeatureSummary 
            icon={BookOpen} 
            title="Catalog Management" 
            desc="Organize and track all your books and resources." 
            color="bg-orange-600"
          />
          <FeatureSummary 
            icon={Users} 
            title="User Management" 
            desc="Manage members, staff, and borrowing activities." 
            color="bg-blue-700"
          />
          <FeatureSummary 
            icon={BarChart3} 
            title="Reports & Analytics" 
            desc="Generate insightful reports and statistics." 
            color="bg-blue-400"
          />
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 lg:px-12 text-center space-y-6 mb-16">
          <div className="flex items-center justify-center gap-4">
             <div className="h-px bg-slate-200 flex-1" />
             <h2 className="text-3xl font-bold text-slate-800">Key Features</h2>
             <div className="h-px bg-slate-200 flex-1" />
          </div>
          <p className="text-slate-500 font-medium">Everything you need to manage your library efficiently.</p>
        </div>
        
        <div className="container mx-auto px-6 lg:px-12 grid sm:grid-cols-2 gap-6 lg:gap-8 max-w-6xl">
          <KeyFeature 
            icon={BookMarked} 
            title="Easy Book Cataloging" 
            desc="Quickly add and update book records." 
            color="bg-emerald-400"
          />
          <KeyFeature 
            icon={Contact2} 
            title="Membership Management" 
            desc="Handle user registrations and memberships." 
            color="bg-sky-500"
          />
          <KeyFeature 
            icon={CalendarDays} 
            title="Loan Tracking" 
            desc="Monitor book loans and due dates." 
            color="bg-orange-400"
          />
          <KeyFeature 
            icon={Search} 
            title="Advanced Search" 
            desc="Find any book with powerful search tools." 
            color="bg-blue-500"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
         {/* Wave background pattern */}
         <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-auto"><path fill="#1e40af" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,213.3C960,203,1056,181,1152,176C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>
         </div>

         <div className="container mx-auto px-6 lg:px-12 text-center relative z-10 space-y-4">
            <div className="h-[2px] w-24 bg-blue-100 mx-auto mb-10" />
            <h2 className="text-4xl font-bold text-slate-800">Ready to Get Started?</h2>
            <p className="text-slate-500 font-medium mb-10">Start managing your library with ease today!</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6">
               <Link href="/signup">
                  <Button className="h-14 px-12 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-lg font-bold text-lg shadow-xl shadow-orange-100 border-b-4 border-orange-800 transition-all active:border-b-0 active:translate-y-1">
                     Try It Free
                  </Button>
               </Link>
               <Button className="h-14 px-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg font-bold text-lg shadow-xl shadow-blue-100 border-b-4 border-blue-900 transition-all active:border-b-0 active:translate-y-1">
                  Request a Demo
               </Button>
            </div>
         </div>
      </section>

      {/* Basic Footer */}
      <footer className="bg-slate-50 border-t border-slate-100 py-12">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-[#1e40af] flex items-center justify-center text-white">
                 <Library className="h-5 w-5" />
              </div>
              <span className="text-sm font-bold text-slate-900">Library Management System © 2026</span>
           </div>
           <div className="flex gap-8 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <Link href="#" className="hover:text-[#1e40af]">Privacy</Link>
              <Link href="#" className="hover:text-[#1e40af]">Terms</Link>
              <Link href="#" className="hover:text-[#1e40af]">Contact</Link>
           </div>
        </div>
      </footer>
    </div>
  )
}
