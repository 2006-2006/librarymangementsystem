import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/lib/providers'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Library | Management System',
  description: 'Efficient and modern library management system.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth antialiased font-sans`}>
      <body className={`${inter.className} selection:bg-slate-900 selection:text-white bg-white text-slate-900`}>
        <Providers>
          {children}
          <Toaster 
            position="top-center" 
            expand={false} 
            richColors 
            theme="light"
            toastOptions={{
              className: 'rounded-xl border-slate-100 shadow-xl font-sans font-bold text-xs uppercase tracking-widest',
            }}
          />
        </Providers>
      </body>
    </html>
  )
}
