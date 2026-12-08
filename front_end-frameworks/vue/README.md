# Vue

La landing page Agentic AI du projet React, refaite en Vue.js avec l'aide de l'IA. Projet du parcours Agentic AI de Holberton School.

## Stack

- [Vue](https://vuejs.org) 3, avec `script setup`, en JavaScript
- [Vite](https://vite.dev) pour le serveur de dev et le build
- [Tailwind CSS](https://tailwindcss.com) 4
- [lucide-vue-next](https://lucide.dev) et [Bootstrap Icons](https://icons.getbootstrap.com) pour les icônes
- ESLint pour le lint

## Lancer le projet

```bash
npm install
npm run dev
```

Le site est servi sur le port 3000.

## Scripts

| Commande          | Rôle                                         |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Lance le serveur de développement            |
| `npm run build`   | Génère la version de production dans `dist/` |
| `npm run preview` | Sert localement le build de production       |
| `npm run lint`    | Vérifie le code avec ESLint                  |
| `npm run fix`     | Corrige automatiquement ce qui peut l'être   |
| `npm run deploy`  | Build puis publie sur GitHub Pages           |

## Organisation

| Dossier                   | Contenu                                        |
| ------------------------- | ---------------------------------------------- |
| `src/components/ui`       | Petits composants réutilisables                |
| `src/components/cards`    | Cartes des sections Hero, Features et Insights |
| `src/components/layout`   | Header et Footer                               |
| `src/components/sections` | Sections de la page                            |
| `src/data`                | Contenu affiché par les listes                 |
| `src/services`            | Accès aux données de la section Insights       |
