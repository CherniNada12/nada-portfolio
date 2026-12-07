# Nada Cherni — Portfolio

Portfolio personnel bilingue (français / anglais) développé avec React, Vite, Tailwind CSS v4 et Framer Motion.

## Prérequis
- Node.js 20.19+ ou 22.12+
- npm

## Installation locale

```bash
npm install
npm run dev
```

Ouvre ensuite l'adresse affichée dans le terminal (généralement http://localhost:5173).

## Vérifications avant publication

1. Ajoute ta photo dans `public/images/nada.jpg`.
2. Ajoute ton CV PDF dans `public/CV-Nada-Cherni.pdf` pour activer le bouton de téléchargement.
3. Vérifie les dates, intitulés et descriptions.
4. Ajoute tes liens GitHub et LinkedIn quand tu les auras.
5. Vérifie le site sur mobile et ordinateur.

## Générer la version de production

```bash
npm run build
npm run preview
```

Le dossier `dist/` contient le site prêt à être déployé.

## Publier sur GitHub puis Vercel

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/TON-USERNAME/nada-portfolio.git
git push -u origin main
```

Sur Vercel :
1. Connecte-toi avec GitHub.
2. Choisis **Add New → Project**.
3. Importe le dépôt `nada-portfolio`.
4. Framework preset : Vite (détecté automatiquement).
5. Build command : `npm run build`.
6. Output directory : `dist`.
7. Clique sur **Deploy**.

Chaque push sur `main` déclenchera ensuite un nouveau déploiement.

## Personnalisation du contenu

Les textes français et anglais sont regroupés dans `src/data/content.js`.
Les composants visuels sont dans `src/components/`.
Les couleurs et styles globaux sont dans `src/index.css`.

## Remarque

Le site ne nécessite pas de backend ni de base de données : il s'agit d'un portfolio frontend statique.
