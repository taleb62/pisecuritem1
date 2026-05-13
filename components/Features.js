export default function Features() {
  const detectors = [
    {
      icon: '🔍',
      title: 'Port Scan Detector',
      severity: 'HIGH',
      severityColor: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
      color: 'border-orange-400/20 hover:border-orange-400/50',
      glow: 'hover:shadow-orange-400/10',
      description:
        'Détecte les scans de ports (SYN scan, connect scan) en surveillant le nombre de ports distincts contactés par une même IP source dans une fenêtre temporelle glissante.',
      params: [
        { key: 'Seuil', val: '10 ports distincts' },
        { key: 'Fenêtre', val: '5 secondes' },
        { key: 'Flag TCP', val: 'SYN uniquement' },
      ],
      code: `if pkt[TCP].flags == "S":
    alert = ps_detector.inspect(
        src_ip, dst_port
    )`,
    },
    {
      icon: '🌊',
      title: 'ICMP Flood Detector',
      severity: 'MEDIUM',
      severityColor: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
      color: 'border-yellow-400/20 hover:border-yellow-400/50',
      glow: 'hover:shadow-yellow-400/10',
      description:
        'Identifie les inondations ICMP (ping flood / ping sweep) en comptant les requêtes Echo Request émises par une même source sur une courte période.',
      params: [
        { key: 'Seuil', val: '50 paquets ICMP' },
        { key: 'Fenêtre', val: '3 secondes'     },
        { key: 'Type ICMP', val: 'Echo Request (8)' },
      ],
      code: `if pkt[ICMP].type == 8:
    alert = icmp_det.inspect(
        src_ip
    )`,
    },
    {
      icon: '🎭',
      title: 'ARP Spoof Detector',
      severity: 'CRITICAL',
      severityColor: 'text-red-400 bg-red-400/10 border-red-400/20',
      color: 'border-red-400/20 hover:border-red-400/50',
      glow: 'hover:shadow-red-400/10',
      description:
        'Surveille les réponses ARP pour détecter l\'usurpation d\'adresse — un même MAC annonçant plusieurs IPs ou une même IP revendiquée par plusieurs MACs (attaque MITM).',
      params: [
        { key: 'Seuil',    val: '3 IPs/MACs distincts' },
        { key: 'Fenêtre',  val: '10 secondes'           },
        { key: 'Opcode',   val: 'ARP Reply (2)'         },
      ],
      code: `if pkt[ARP].op == 2:  # Reply
    alert = arp_det.inspect(
        hwsrc, psrc
    )`,
    },
  ]

  return (
    <section id="features" className="py-24 px-6 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00ff88]/2 to-transparent" />

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16">
          <span className="text-[#00ff88] font-mono text-sm">// modules</span>
          <h2 className="text-4xl font-black text-white mt-2">Détecteurs d'Attaques</h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Trois modules indépendants, chacun spécialisé dans la détection d'un vecteur d'attaque réseau.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {detectors.map(d => (
            <div key={d.title}
                 className={`bg-[#0f1629] border ${d.color} rounded-2xl p-6 card-hover
                             hover:shadow-xl ${d.glow} flex flex-col gap-4`}>
              {/* Header */}
              <div className="flex items-start justify-between">
                <span className="text-4xl">{d.icon}</span>
                <span className={`text-xs font-mono font-bold px-2 py-1 rounded border ${d.severityColor}`}>
                  {d.severity}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">{d.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{d.description}</p>

              {/* Params */}
              <div className="flex flex-col gap-1.5">
                {d.params.map(p => (
                  <div key={p.key} className="flex justify-between text-xs">
                    <span className="text-slate-500 font-mono">{p.key}</span>
                    <span className="text-slate-300 font-mono">{p.val}</span>
                  </div>
                ))}
              </div>

              {/* Code snippet */}
              <div className="bg-[#0d1117] rounded-lg p-3 mt-auto">
                <pre className="text-xs font-mono text-[#00ff88] overflow-x-auto">
                  {d.code}
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
