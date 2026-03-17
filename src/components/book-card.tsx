'use client'

import React from 'react'
import { Book } from '@/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { 
  ArrowRight, 
  BookOpen, 
  Star,
  Layers,
  Activity,
  ChevronRight,
  Bookmark,
  ExternalLink,
  ShieldCheck
} from 'lucide-react'

/**
 * 
 * Top-Tier Professional Institutional Book Card
 * Style: Library Archive (Apple / Musée inspired)
 * 
 */
export function BookCard({ book }: { book: Book }) {
  const isAvailable = book.available_copies > 0

  return (
    <div className="group bg-white rounded-3xl border border-slate-100 overflow-hidden transition-all duration-500 hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] hover:border-slate-200 flex flex-col h-full">
      {/* Visual Hub */}
      <div className="relative aspect-[4/5] w-full bg-slate-50 overflow-hidden">
        {book.cover_image ? (
          <img 
            src={book.cover_image} 
            alt={book.title} 
            className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-105" 
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full space-y-4">
             <div className="h-16 w-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-200">
                <BookOpen className="h-8 w-8" />
             </div>
             <span className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-300">Archive Node</span>
          </div>
        )}

        {/* Dynamic Status Badges */}
        <div className="absolute top-5 left-5 right-5 flex justify-between items-start opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
          <Badge 
            className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 border-none shadow-xl backdrop-blur-md ${
              isAvailable 
                ? "bg-emerald-500 text-white" 
                : "bg-rose-500 text-white"
            }`}
          >
            {isAvailable ? 'Available' : 'Reserved'}
          </Badge>
          
          <Button size="icon" className="h-9 w-9 rounded-full bg-white/90 text-slate-900 shadow-xl backdrop-blur-md hover:bg-white active:scale-95 transition-all">
             <Bookmark className="h-4.5 w-4.5" />
          </Button>
        </div>

        {/* Hover Action Gateway */}
        <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
           <Link href={`/books/${book.id}`} className="block">
              <Button className="w-full h-12 bg-slate-900 text-white hover:bg-slate-800 font-bold text-xs uppercase tracking-widest rounded-2xl shadow-2xl transition-all">
                 View Asset Metadata
              </Button>
           </Link>
        </div>
      </div>

      {/* Structured Metadata */}
      <div className="p-8 flex-1 flex flex-col gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
             <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{book.category}</span>
             <div className="h-1 w-1 rounded-full bg-slate-200" />
             <div className="flex items-center gap-1.5">
                <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                <span className="text-[11px] font-black text-slate-900 tracking-tight">4.9</span>
             </div>
          </div>
          <h3 className="font-bold text-xl text-slate-900 leading-[1.2] tracking-tight line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm font-semibold text-slate-500 leading-relaxed">{book.author}</p>
        </div>
        
        <div className="mt-auto space-y-5">
           <div className="h-px bg-slate-100" />
           <div className="flex items-center justify-between">
              <div className="space-y-1">
                 <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Inventory Sync</p>
                 <p className="text-xs font-black text-slate-900">{book.available_copies} / {book.total_copies}</p>
              </div>
              <div className="flex -space-x-2">
                 {[1,2,3].map(i => (
                    <div key={i} className="h-7 w-7 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[9px] font-bold text-slate-400">U{i}</div>
                 ))}
              </div>
           </div>
           {/* Sophisticated Interaction Trigger */}
           <div className="flex items-center justify-between group/link cursor-pointer">
              <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest group-hover/link:text-slate-900 transition-colors">
                 <ShieldCheck className="h-3.5 w-3.5" /> SECURE_INDEX
              </div>
              <ChevronRight className="h-4 w-4 text-slate-200 group-hover/link:text-slate-900 transition-colors transition-transform duration-300 group-hover/link:translate-x-1" />
           </div>
        </div>
      </div>
    </div>
  )
}
