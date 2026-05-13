# NetGuard Web — Interface de présentation

Site web Next.js + Tailwind CSS pour présenter le projet NetGuard.

## Déploiement sur Vercel (2 étapes)

### 1. Pusher sur GitHub
```bash
cd netguard-web
git init
git add .
git commit -m "NetGuard Web - Next.js + Tailwind"
git remote add origin https://github.com/taleb62/netguard-web.git
git push -u origin main
```

### 2. Déployer sur Vercel
1. Aller sur [vercel.com](https://vercel.com)
2. Se connecter avec GitHub
3. Cliquer **"Import Project"** → choisir `netguard-web`
4. Cliquer **Deploy** → terminé !

## Développement local
```bash
npm install
npm run dev
# Ouvrir http://localhost:3000
```

## Structure
```
netguard-web/
├── app/
│   ├── layout.js     # Layout global + metadata
│   ├── page.js       # Page principale
│   └── globals.css   # Styles globaux
├── components/
│   ├── Navbar.js     # Navigation fixe
│   ├── Hero.js       # Section hero avec typing effect
│   ├── About.js      # Profil + photo
│   ├── Features.js   # Les 3 détecteurs
│   ├── Demo.js       # Demo interactive terminal
│   ├── Tests.js      # Résultats pytest
│   ├── Stack.js      # Technologies
│   └── Footer.js     # Pied de page
├── public/
│   └── mine.jpg      # Photo de profil
└── package.json
```
