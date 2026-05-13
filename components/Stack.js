export default function Stack() {
  const stack = [
    { name: 'Python 3.12', icon: '🐍', desc: 'Langage principal',          color: 'border-blue-400/20 hover:border-blue-400/50'   },
    { name: 'Scapy 2.5',  icon: '📡', desc: 'Capture & analyse paquets',   color: 'border-green-400/20 hover:border-green-400/50' },
    { name: 'pytest',     icon: '✅', desc: 'Tests unitaires',              color: 'border-yellow-400/20 hover:border-yellow-400/50'},
    { name: 'GitHub',     icon: '🐙', desc: 'Contrôle de version',         color: 'border-slate-400/20 hover:border-slate-400/50' },
    { name: 'TCP/IP',     icon: '🌐', desc: 'Protocoles réseau',           color: 'border-purple-400/20 hover:border-purple-400/50'},
    { name: 'ARP / ICMP', icon: '🔗', desc: 'Protocoles analysés',         color: 'border-red-400/20 hover:border-red-400/50'     },
  ]

  return (
    <section id="stack" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#00ff88] font-mono text-sm">// technologies</span>
          <h2 className="text-4xl font-black text-white mt-2">Stack Technique</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {stack.map(s => (
            <div key={s.name}
                 className={`bg-[#0f1629] border ${s.color} rounded-xl p-5 card-hover text-center`}>
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="font-bold text-white text-sm">{s.name}</div>
              <div className="text-slate-500 text-xs font-mono mt-1">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
