# Skincare Tracker

Aplicație de tracking skincare rutină, personalizată pe zile.

## Deploy pe Vercel

### Opțiunea 1 — Vercel CLI (cel mai rapid)
```bash
npm install -g vercel
cd skincare-app
npm install
vercel
```

### Opțiunea 2 — GitHub + Vercel Dashboard
1. Pune folderul pe GitHub (repo nou)
2. Mergi pe vercel.com → New Project
3. Importă repo-ul
4. Vercel detectează automat Vite — dai Deploy

### Dev local
```bash
npm install
npm run dev
```

## Funcționalități
- Auto-detectează ziua curentă și deschide rutina corectă
- Dimineață/Seară cu pași personalizați pe fiecare zi
- Tracking cu click — bifezi fiecare pas
- Memorie locală (localStorage) — datele rămân în browser
- Streak counter — câte zile consecutive ai folosit
- Istoric 21 zile cu % completare
- Calendar săptămânal pentru navigare între zile

## Structura rutinei
- Luni + Joi → Glycolic Acid 20% seara
- Marți + Miercuri + Vineri → Retinal seara
- Vineri → Retinal + tratament complet (PDRM + mască)
- Sâmbătă → Derma Stamp seara
- Duminică → Recovery post-Derma Stamp
