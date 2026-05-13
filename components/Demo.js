'use client'
import { useState, useRef, useEffect } from 'react'

const ATTACKS = [
  {
    id: 'portscan',
    label: 'Simuler Port Scan',
    icon: '🔍',
    color: 'border-orange-400/30 hover:border-orange-400 text-orange-400',
    simulate: () => {
      const logs = []
      for (let i = 1; i <= 12; i++) {
        logs.push({
          type: 'info',
          text: `[→] TCP SYN depuis 192.168.1.100 → port ${80 + i * 7}`,
          delay: i * 120,
        })
      }
      logs.push({
        type: 'alert',
        severity: 'HIGH',
        text: '[🟠 HIGH] PORT_SCAN détecté depuis 192.168.1.100 — 12 ports sondés en 5s',
        delay: 1600,
      })
      return logs
    },
  },
  {
    id: 'icmpflood',
    label: 'Simuler ICMP Flood',
    icon: '🌊',
    color: 'border-yellow-400/30 hover:border-yellow-400 text-yellow-400',
    simulate: () => {
      const logs = []
      for (let i = 1; i <= 8; i++) {
        logs.push({
          type: 'info',
          text: `[→] ICMP Echo Request × ${i * 7} depuis 10.0.0.5`,
          delay: i * 150,
        })
      }
      logs.push({
        type: 'alert',
        severity: 'MEDIUM',
        text: '[🟡 MEDIUM] ICMP_FLOOD détecté depuis 10.0.0.5 — 53 paquets en 3s',
        delay: 1400,
      })
      return logs
    },
  },
  {
    id: 'arpspoof',
    label: 'Simuler ARP Spoof',
    icon: '🎭',
    color: 'border-red-400/30 hover:border-red-400 text-red-400',
    simulate: () => {
      const macs = ['aa:bb:cc:dd:ee:ff']
      const ips  = ['192.168.1.1', '192.168.1.2', '192.168.1.3', '10.0.0.1']
      const logs = []
      ips.forEach((ip, i) => {
        logs.push({
          type: 'warn',
          text: `[→] ARP Reply: ${macs[0]} claims ${ip}`,
          delay: i * 300,
        })
      })
      logs.push({
        type: 'alert',
        severity: 'CRITICAL',
        text: '[🔴 CRITICAL] ARP_SPOOF détecté — aa:bb:cc:dd:ee:ff revendique 4 IPs différentes !',
        delay: 1400,
      })
      return logs
    },
  },
]

const LINE_COLORS = {
  info  : 'text-slate-400',
  warn  : 'text-yellow-300',
  alert : '',
}

const ALERT_COLORS = {
  CRITICAL : 'text-red-400 font-bold',
  HIGH     : 'text-orange-400 font-bold',
  MEDIUM   : 'text-yellow-400 font-bold',
}

export default function Demo() {
  const [lines, setLines]       = useState([])
  const [running, setRunning]   = useState(false)
  const [alerts, setAlerts]     = useState(0)
  const [pkts, setPkts]         = useState(0)
  const termRef = useRef(null)

  const addLine = (line) => {
    setLines(prev => [...prev.slice(-80), line])
    if (line.type === 'alert') setAlerts(a => a + 1)
    setPkts(p => p + 1)
  }

  useEffect(() => {
    if (termRef.current) {
      termRef.current.scrollTop = termRef.current.scrollHeight
    }
  }, [lines])

  const runAttack = (attack) => {
    if (running) return
    setRunning(true)
    addLine({ type: 'system', text: `\n[NetGuard] Capture démarrée — simulation ${attack.id}...` })

    const logs = attack.simulate()
    const maxDelay = Math.max(...logs.map(l => l.delay))

    logs.forEach(log => {
      setTimeout(() => addLine(log), log.delay)
    })

    setTimeout(() => {
      addLine({ type: 'system', text: '[NetGuard] Capture terminée.\n' })
      setRunning(false)
    }, maxDelay + 300)
  }

  const clearTerm = () => {
    setLines([])
    setAlerts(0)
    setPkts(0)
  }

  return (
    <section id="demo" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#00ff88] font-mono text-sm">// demo interactive</span>
          <h2 className="text-4xl font-black text-white mt-2">Demo Live</h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Simule des attaques réseau et observe NetGuard les détecter en temps réel.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Attack buttons */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-mono text-slate-500 uppercase tracking-wider">
              Lancer une attaque
            </h3>
            {ATTACKS.map(a => (
              <button key={a.id} onClick={() => runAttack(a)} disabled={running}
                      className={`bg-[#0f1629] border ${a.color} rounded-xl p-4 text-left
                                  transition-all disabled:opacity-40 disabled:cursor-not-allowed
                                  hover:bg-[#0f1629]/80`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{a.icon}</span>
                  <div>
                    <div className="font-semibold text-sm">{a.label}</div>
                    <div className="text-xs text-slate-500 font-mono mt-0.5">
                      cliquer pour simuler →
                    </div>
                  </div>
                </div>
              </button>
            ))}

            <button onClick={clearTerm}
                    className="mt-2 px-4 py-2.5 bg-white/5 border border-white/10 text-slate-400
                               rounded-xl text-sm hover:bg-white/10 transition-all font-mono">
              🗑 Effacer terminal
            </button>

            {/* Stats */}
            <div className="bg-[#0f1629] border border-[#1e2d4a] rounded-xl p-4 mt-2">
              <div className="text-xs font-mono text-slate-500 mb-3 uppercase">Session</div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Paquets</span>
                <span className="text-[#00d4ff] font-mono font-bold">{pkts}</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-slate-400">Alertes</span>
                <span className={`font-mono font-bold ${alerts > 0 ? 'text-red-400' : 'text-slate-500'}`}>
                  {alerts}
                </span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-slate-400">Statut</span>
                <span className={`text-xs font-mono ${running ? 'text-yellow-400' : 'text-[#00ff88]'}`}>
                  {running ? '● capturing...' : '● en attente'}
                </span>
              </div>
            </div>
          </div>

          {/* Terminal */}
          <div className="lg:col-span-2 terminal">
            <div className="terminal-bar">
              <div className="w-3 h-3 rounded-full bg-red-500"   />
              <div className="w-3 h-3 rounded-full bg-yellow-500"/>
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-3 text-xs text-slate-500 font-mono flex-1 text-center">
                netguard — bash — 80×24
              </span>
              {running && (
                <span className="text-xs text-[#00ff88] font-mono animate-pulse">
                  ● live
                </span>
              )}
            </div>
            <div ref={termRef}
                 className="p-4 h-80 overflow-y-auto font-mono text-xs leading-relaxed"
                 style={{ scrollbarWidth: 'thin' }}>
              {lines.length === 0 && (
                <div className="text-slate-600">
                  <div>$ sudo python -m netguard.ids --iface eth0</div>
                  <div className="mt-2 text-slate-500">
                    Bienvenue dans NetGuard Demo.<br/>
                    Choisissez une attaque à simuler sur la gauche →
                  </div>
                </div>
              )}
              {lines.map((line, i) => (
                <div key={i}
                     className={`${
                       line.type === 'alert'
                         ? `${ALERT_COLORS[line.severity] || 'text-red-400'} alert-pop`
                         : line.type === 'system'
                         ? 'text-[#00d4ff]'
                         : LINE_COLORS[line.type] || 'text-slate-400'
                     } whitespace-pre-wrap`}>
                  {line.text}
                </div>
              ))}
              {running && (
                <span className="text-[#00ff88] animate-blink">█</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
