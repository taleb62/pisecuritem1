export default function Tests() {
  const tests = [
    { class: 'PortScan',  name: 'test_no_alert_below_threshold',  pass: true },
    { class: 'PortScan',  name: 'test_alert_at_threshold',        pass: true },
    { class: 'PortScan',  name: 'test_different_sources_independent', pass: true },
    { class: 'PortScan',  name: 'test_reset_after_alert',         pass: true },
    { class: 'ICMP',      name: 'test_no_alert_below_threshold',  pass: true },
    { class: 'ICMP',      name: 'test_alert_at_threshold',        pass: true },
    { class: 'ICMP',      name: 'test_alert_contains_count',      pass: true },
    { class: 'ARP',       name: 'test_no_alert_normal_arp',       pass: true },
    { class: 'ARP',       name: 'test_alert_mac_multiple_ips',    pass: true },
    { class: 'ARP',       name: 'test_alert_ip_multiple_macs',    pass: true },
  ]

  const classColors = {
    PortScan : 'text-orange-400 bg-orange-400/10',
    ICMP     : 'text-yellow-400 bg-yellow-400/10',
    ARP      : 'text-red-400    bg-red-400/10',
  }

  return (
    <section id="tests" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00d4ff]/2 to-transparent" />
      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-12">
          <span className="text-[#00ff88] font-mono text-sm">// pytest</span>
          <h2 className="text-4xl font-black text-white mt-2">Tests Unitaires</h2>
          <p className="text-slate-400 mt-4">Suite de tests couvrant les 3 modules de détection.</p>
        </div>

        {/* Summary badges */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {[
            { label: '10 / 10 passed', color: 'text-[#00ff88] border-[#00ff88]/30 bg-[#00ff88]/5' },
            { label: '0 failed',       color: 'text-slate-400 border-slate-700 bg-slate-800/30'   },
            { label: 'pytest 7.0+',    color: 'text-[#00d4ff] border-[#00d4ff]/30 bg-[#00d4ff]/5' },
          ].map(b => (
            <span key={b.label}
                  className={`px-4 py-2 rounded-full border font-mono text-sm font-bold ${b.color}`}>
              {b.label}
            </span>
          ))}
        </div>

        {/* Terminal output */}
        <div className="terminal mb-8">
          <div className="terminal-bar">
            <div className="w-3 h-3 rounded-full bg-red-500"   />
            <div className="w-3 h-3 rounded-full bg-yellow-500"/>
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-3 text-xs text-slate-500 font-mono">pytest tests/ -v</span>
          </div>
          <div className="p-4 font-mono text-xs">
            <div className="text-slate-500">===== test session starts =====</div>
            <div className="text-slate-500 mb-2">collected 10 items</div>
            {tests.map((t, i) => (
              <div key={i} className="flex items-center gap-2 py-0.5">
                <span className={`text-xs px-1.5 py-0.5 rounded font-bold ${classColors[t.class]}`}>
                  {t.class}
                </span>
                <span className="text-slate-400">{t.name}</span>
                <span className="ml-auto text-[#00ff88] font-bold">PASSED</span>
              </div>
            ))}
            <div className="mt-3 border-t border-[#1e2d4a] pt-3">
              <span className="text-[#00ff88] font-bold">====== 10 passed in 0.02s ======</span>
            </div>
          </div>
        </div>

        {/* Run command */}
        <div className="bg-[#0f1629] border border-[#1e2d4a] rounded-xl p-5">
          <p className="text-slate-500 text-sm font-mono mb-3">// Lancer les tests localement</p>
          <div className="flex items-center gap-3 bg-[#0d1117] rounded-lg px-4 py-3">
            <span className="text-[#00ff88] font-mono text-sm">$</span>
            <code className="text-slate-300 font-mono text-sm">
              pip install pytest && pytest tests/ -v
            </code>
          </div>
        </div>
      </div>
    </section>
  )
}
