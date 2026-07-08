'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart3, Dumbbell, Home, Settings, ShoppingCart, Utensils } from 'lucide-react'

const nav = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/training', label: 'Training', icon: Dumbbell },
  { href: '/food', label: 'Food', icon: Utensils },
  { href: '/shop', label: 'Einkauf', icon: ShoppingCart },
  { href: '/scan', label: 'Scan', icon: BarChart3 },
  { href: '/settings', label: 'Setup', icon: Settings }
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname()

  return (
    <main className="max-w-6xl mx-auto px-3 pb-24">
      <header className="text-center pt-8 pb-4">
        <p className="text-mint font-bold mb-2">Guten Morgen Maxim</p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight">Summer Shape V11 ✨</h1>
        <p className="text-zinc-300 mt-2">Lean Recomp · Oberkörper aufbauen · KFA lean halten</p>
      </header>

      <nav className="sticky top-0 z-20 py-3 bg-[#071719]/90 backdrop-blur-xl">
        <div className="grid grid-cols-6 gap-2">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = path === href
            return (
              <Link key={href} href={href}
                className={`rounded-full py-3 px-1 flex flex-col md:flex-row gap-1 items-center justify-center text-[10px] md:text-sm font-black transition ${active ? 'bg-mint text-[#062326]' : 'glass text-white'}`}>
                <Icon size={17}/><span>{label}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {children}
    </main>
  )
}
