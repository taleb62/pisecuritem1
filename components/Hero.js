'use client'
import { useEffect, useState } from 'react'

const TYPING_TEXT = 'Système de Détection d\'Intrusion Réseau'

export default function Hero() {
  const [typed, setTyped]       = useState('')
  const [particles, setParticles] = useState([])

  // Typing effect
  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i <= TYPING_TEXT.length) {
        setTyped(TYPING_TEXT.slice(0, i))
        i++
      } else {
        clearInterval(interval)
      }
    }, 60)
    return () => clearInterval(interval)
  }, [])

  // Floating particles
  useEffect(() => {
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left:  `${Math.random() * 100}%`,
        top:   `${Math.random() * 100}%`,
        delay: `${Math.random() * 4}s`,
        size:  `${Math.random() * 3 + 1}px`,
        duration: `${Math.random() * 4 + 3}s`,
      }))
    )
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00ff88]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00d4ff]/5 rounded-full blur-3xl" />

      {/* Floating particles */}
      {particles.map(p => (
        <div key={p.id} className="absolute rounded-full bg-[#00ff88]/30 animate-pulse-slow"
             style={{ left: p.left, top: p.top, width: p.size, height: p.size,
                      animationDelay: p.delay, animationDuration: p.duration }} />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00ff88]/10
                        border border-[#00ff88]/20 text-[#00ff88] text-sm font-mono mb-8 animate-fade-in">
          <span className="w-2 h-2 bg-[#00ff88] rounded-full animate-pulse" />
          Projet Sécurité Réseau — Master SID
        </div>

        {/* Title */}
        <h1 className="text-6xl md:text-8xl font-black mb-4 leading-none">
          <span className="gradient-text text-glow">NetGuard</span>
        </h1>

        {/* Typing subtitle */}
        <div className="h-10 mb-6">
          <p className="text-xl md:text-2xl text-slate-300 font-mono">
            {typed}
            <span className="inline-block w-0.5 h-6 bg-[#00ff88] ml-1 animate-blink" />
          </p>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Détecte en temps réel les attaques réseau : <span className="text-[#00ff88]">Port Scan</span>,{' '}
          <span className="text-[#00d4ff]">ICMP Flood</span> et{' '}
          <span className="text-yellow-400">ARP Spoofing</span>. 
          Construit avec Python et Scapy.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a href="#demo"
             className="px-8 py-4 bg-gradient-to-r from-[#00ff88] to-[#00d4ff] text-black font-bold
                        rounded-xl hover:opacity-90 transition-all hover:scale-105 shadow-lg glow-green">
            🚀 Demo Interactive
          </a>
          <a href="https://github.com/taleb62/-netguar" target="_blank" rel="noopener noreferrer"
             className="px-8 py-4 bg-[#0f1629] border border-[#1e2d4a] text-white font-semibold
                        rounded-xl hover:border-[#00ff88]/50 hover:text-[#00ff88] transition-all">
            GitHub →
          </a>
          <a href="#about"
             className="px-8 py-4 bg-[#0f1629] border border-[#1e2d4a] text-slate-300 font-semibold
                        rounded-xl hover:border-[#00d4ff]/50 hover:text-[#00d4ff] transition-all">
            À propos
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { val: '3',    label: 'Détecteurs'   },
            { val: '10',   label: 'Tests passés'  },
            { val: '< 5s', label: 'Détection'     },
          ].map(s => (
            <div key={s.label} className="bg-[#0f1629]/80 border border-[#1e2d4a] rounded-xl p-4">
              <div className="text-2xl font-black gradient-text">{s.val}</div>
              <div className="text-xs text-slate-500 font-mono mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 animate-bounce">
        <span className="text-xs font-mono">scroll</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
        </svg>
      </div>
    </section>
  )
}
