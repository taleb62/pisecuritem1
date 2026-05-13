export default function Footer() {
  return (
    <footer className="border-t border-[#1e2d4a] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00ff88] to-[#00d4ff]
                            flex items-center justify-center text-black font-bold text-sm">
              NG
            </div>
            <div>
              <div className="font-bold text-white text-sm">NetGuard</div>
              <div className="text-xs text-slate-500 font-mono">Mini IDS Réseau</div>
            </div>
          </div>

          {/* Center */}
          <div className="text-center text-sm text-slate-500">
            Développé par{' '}
            <span className="text-[#00ff88] font-semibold">Mine Taleb El Mokhtar</span>
            <br />
            Master SID — Faculté des Sciences de Rabat, Université Mohammed V
          </div>

          {/* Links */}
          <div className="flex gap-3">
            <a href="https://github.com/taleb62/-netguar" target="_blank" rel="noopener noreferrer"
               className="px-4 py-2 bg-white/5 border border-white/10 text-slate-400 rounded-lg
                          text-xs font-mono hover:text-[#00ff88] hover:border-[#00ff88]/30 transition-all">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/taleb-el-mokhtar-mine-72b3802a8"
               target="_blank" rel="noopener noreferrer"
               className="px-4 py-2 bg-white/5 border border-white/10 text-slate-400 rounded-lg
                          text-xs font-mono hover:text-[#0077b5] hover:border-[#0077b5]/30 transition-all">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#1e2d4a] text-center text-xs text-slate-600 font-mono">
          © 2026 NetGuard — Projet de Sécurité Réseau — Master SID FSR Rabat
        </div>
      </div>
    </footer>
  )
}
