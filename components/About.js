import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">

        {/* Section title */}
        <div className="text-center mb-16">
          <span className="text-[#00ff88] font-mono text-sm">// auteur</span>
          <h2 className="text-4xl font-black text-white mt-2">À Propos</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Photo card */}
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              {/* Rotating border */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#00ff88] to-[#00d4ff]
                              rounded-2xl blur opacity-40 animate-pulse-slow" />
              <div className="relative w-64 h-64 rounded-2xl overflow-hidden border-2 border-[#00ff88]/30">
                <Image
                  src="/mine.jpg"
                  alt="Mine Taleb El Mokhtar"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>

            {/* Name & title */}
            <div className="text-center">
              <h3 className="text-2xl font-black text-white">Mine Taleb El Mokhtar</h3>
              <p className="text-[#00ff88] font-mono text-sm mt-1">Étudiant Master SID</p>
              <p className="text-slate-400 text-sm mt-1">
                Faculté des Sciences de Rabat<br/>
                Université Mohammed V, Maroc
              </p>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              <a href="https://www.linkedin.com/in/taleb-el-mokhtar-mine-72b3802a8"
                 target="_blank" rel="noopener noreferrer"
                 className="flex items-center gap-2 px-5 py-2.5 bg-[#0077b5]/10 border border-[#0077b5]/30
                            text-[#0077b5] rounded-xl text-sm font-semibold hover:bg-[#0077b5]/20 transition-all">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136
                           1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85
                           3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065
                           2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225
                           0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2
                           24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              <a href="https://github.com/taleb62" target="_blank" rel="noopener noreferrer"
                 className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10
                            text-white rounded-xl text-sm font-semibold hover:bg-white/10 transition-all">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
            </div>
          </div>

          {/* Info cards */}
          <div className="flex flex-col gap-4">
            {[
              {
                icon: '🎓',
                title: 'Formation',
                content: 'Master Sciences de l\'Ingénieur — Spécialité Systèmes d\'Information et Décision (SID)',
                color: 'green',
              },
              {
                icon: '🏛️',
                title: 'Établissement',
                content: 'Faculté des Sciences de Rabat, Université Mohammed V, Maroc',
                color: 'blue',
              },
              {
                icon: '🔐',
                title: 'Projet',
                content: 'NetGuard — Mini IDS Réseau. Détection d\'intrusions en temps réel via analyse de paquets.',
                color: 'yellow',
              },
              {
                icon: '🛠️',
                title: 'Compétences',
                content: 'Python · Scapy · Réseaux TCP/IP · Sécurité · Machine Learning · FastAPI · React',
                color: 'purple',
              },
            ].map(item => {
              const colors = {
                green:  'border-[#00ff88]/20 hover:border-[#00ff88]/50',
                blue:   'border-[#00d4ff]/20 hover:border-[#00d4ff]/50',
                yellow: 'border-yellow-500/20 hover:border-yellow-500/50',
                purple: 'border-purple-500/20 hover:border-purple-500/50',
              }
              const icons = {
                green:  'text-[#00ff88]',
                blue:   'text-[#00d4ff]',
                yellow: 'text-yellow-400',
                purple: 'text-purple-400',
              }
              return (
                <div key={item.title}
                     className={`bg-[#0f1629] border ${colors[item.color]} rounded-xl p-5 card-hover`}>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h4 className={`font-bold text-sm font-mono mb-1 ${icons[item.color]}`}>
                        {item.title}
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
