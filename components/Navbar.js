'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about',    label: 'Auteur'    },
    { href: '#features', label: 'Détecteurs' },
    { href: '#demo',     label: 'Demo Live'  },
    { href: '#tests',    label: 'Tests'      },
    { href: '#stack',    label: 'Stack'      },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0a0e1a]/90 backdrop-blur-md border-b border-[#1e2d4a]' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00ff88] to-[#00d4ff] flex items-center justify-center text-black font-bold text-sm">
            NG
          </div>
          <span className="font-bold text-white group-hover:text-[#00ff88] transition-colors">
            NetGuard
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <a key={l.href} href={l.href}
               className="text-sm text-slate-400 hover:text-[#00ff88] transition-colors font-mono">
              {l.label}
            </a>
          ))}
          <a href="https://github.com/taleb62/-netguar" target="_blank" rel="noopener noreferrer"
             className="px-4 py-2 bg-[#00ff88]/10 border border-[#00ff88]/30 text-[#00ff88] rounded-lg text-sm font-mono hover:bg-[#00ff88]/20 transition-all">
            GitHub ↗
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0f1629] border-t border-[#1e2d4a] px-6 py-4 flex flex-col gap-3">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
               className="text-slate-300 hover:text-[#00ff88] font-mono text-sm py-2 border-b border-[#1e2d4a]">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
