import './globals.css'

export const metadata = {
  title: 'NetGuard — Mini IDS Réseau | Mine Taleb El Mokhtar',
  description: 'Système de détection d\'intrusion réseau développé en Python avec Scapy. Détecte Port Scan, ICMP Flood et ARP Spoofing.',
  keywords: 'IDS, Network Security, Python, Scapy, Intrusion Detection, NetGuard',
  openGraph: {
    title: 'NetGuard — Mini IDS Réseau',
    description: 'Projet de sécurité réseau — Master SID, FSR Rabat',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="bg-[#0a0e1a] text-slate-200 antialiased">
        <div className="scanline" />
        {children}
      </body>
    </html>
  )
}
