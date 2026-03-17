'use client'

import React, { useState, useRef, useEffect } from 'react'
import { useAILibrarian } from '@/hooks/use-ai-librarian'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  Bot, 
  Send, 
  X, 
  Minimize2, 
  Terminal, 
  Sparkles,
  Loader2,
  BrainCircuit,
  History,
  Activity,
  ChevronRight,
  MessageSquare,
  Cpu
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

/**
 * World-Class Professional AI Assistant
 * Style: Clean Minimalist Dark Control (Linear Aesthetic)
 */
export function AIChatTerminal() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const { messages, isLoading, sendMessage, clearHistory } = useAILibrarian()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  if (!isOpen) {
    return (
      <Button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 h-12 px-5 rounded-full bg-slate-900 border border-slate-800 text-white shadow-xl hover:scale-105 active:scale-95 transition-all z-[100] flex items-center gap-3 overflow-hidden group"
      >
        <span className="text-xs font-bold pt-0.5">Ask AI</span>
      </Button>
    )
  }

  return (
    <div className="fixed bottom-8 right-8 w-[420px] h-[640px] bg-white border border-slate-200 rounded-[2rem] shadow-[0_32px_128px_-12px_rgba(0,0,0,0.12)] flex flex-col z-[100] overflow-hidden animate-in zoom-in-95 fade-in duration-300">
      
      {/* Structural Header */}
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
           <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
              <Bot className="h-5 w-5 text-slate-900" />
           </div>
           <div>
              <h4 className="text-sm font-bold text-slate-900 leading-none">AI Librarian</h4>
              <div className="flex items-center gap-2 mt-1.5 px-2 py-0.5 rounded-full bg-emerald-50 w-fit">
                 <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                 <span className="text-[9px] font-bold text-emerald-700 uppercase tracking-widest">Core Synchronized</span>
              </div>
           </div>
        </div>
        <div className="flex items-center gap-1">
           <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-9 w-9 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-50">
              <Minimize2 className="h-4 w-4" />
           </Button>
           <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-9 w-9 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors">
              <X className="h-4 w-4" />
           </Button>
        </div>
      </div>

      {/* Internal Ribbon */}
      <div className="px-6 py-2.5 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
         <div className="flex gap-4">
            <span className="text-[10px] font-bold text-slate-400 flex items-center gap-2">
               <History className="h-3 w-3" /> History
            </span>
         </div>
         <button onClick={clearHistory} className="text-[10px] font-bold text-slate-400 hover:text-rose-600 transition-colors">
            Clear
         </button>
      </div>

      {/* Message Stream */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-200"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12 px-6">
             <div className="h-14 w-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                <Sparkles className="h-7 w-7 text-indigo-500" />
             </div>
             <div className="space-y-2">
                <h5 className="text-base font-bold text-slate-900">Neural Sync Active</h5>
                <p className="text-xs font-medium text-slate-500 leading-relaxed max-w-[240px] mx-auto">Discuss institutional domain logic or query the asset repository.</p>
             </div>
             
             <div className="grid grid-cols-1 gap-2 w-full pt-2">
                {[
                  "Search archive for engineering assets",
                  "Identify overdue transaction nodes",
                  "Summarize circulation throughput"
                ].map(q => (
                  <button 
                    key={q} 
                    onClick={() => {setInput(q); sendMessage(q); setInput('')}}
                    className="text-[10px] font-bold text-slate-500 bg-white hover:bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl transition-all text-left flex items-center justify-between group"
                  >
                     <span>"{q}"</span>
                     <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all translate-x-[-4px] group-hover:translate-x-0" />
                  </button>
                ))}
             </div>
          </div>
        )}
        
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
            <div className={`max-w-[85%] rounded-[1.25rem] px-5 py-4 text-sm font-medium leading-relaxed tracking-tight ${
              m.role === 'user' 
                ? 'bg-slate-900 text-white rounded-br-sm shadow-lg shadow-black/5' 
                : 'bg-slate-50 text-slate-600 rounded-bl-sm border border-slate-100'
            }`}>
              {m.content}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-50 border border-slate-100 px-5 py-3 rounded-[1.25rem] rounded-bl-sm flex gap-3 items-center">
               <div className="flex gap-1">
                  <span className="h-1 w-1 rounded-full bg-slate-300 animate-bounce" />
                  <span className="h-1 w-1 rounded-full bg-slate-300 animate-bounce [animation-delay:0.2s]" />
                  <span className="h-1 w-1 rounded-full bg-slate-300 animate-bounce [animation-delay:0.4s]" />
               </div>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Processing</span>
            </div>
          </div>
        )}
      </div>

      {/* Precision Input Area */}
      <div className="p-6 border-t border-slate-100 bg-white relative">
        <div className="relative group/input">
           <Input 
             placeholder="How can I help you today?" 
             className="h-12 pl-12 pr-12 bg-slate-50 border-slate-50 focus:bg-white focus:border-slate-200 focus:ring-4 focus:ring-black/[0.02] rounded-xl text-sm font-medium transition-all"
             value={input}
             onChange={(e) => setInput(e.target.value)}
             onKeyDown={(e) => e.key === 'Enter' && (sendMessage(input), setInput(''))}
           />
           <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/input:text-slate-900 transition-colors">
              <MessageSquare className="h-4 w-4" />
           </div>
           <Button 
             onClick={() => {sendMessage(input); setInput('')}}
             disabled={isLoading || !input.trim()}
             size="icon"
             className="absolute right-1.5 top-1.5 h-9 w-9 rounded-lg bg-slate-900 hover:bg-slate-800 transition-all shadow-sm active:scale-90"
           >
             {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
           </Button>
        </div>
        
        <div className="mt-4 flex items-center justify-between opacity-30">
           <div className="flex items-center gap-3">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest text-slate-400">AI Assistant</span>
              <Activity className="h-3 w-3 text-emerald-500" />
           </div>
           <span className="text-[9px] font-bold text-slate-400">Live</span>
        </div>
      </div>
    </div>
  )
}
