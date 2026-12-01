# Portfolio — Youl Sansan Fulgence

Portfolio professionnel de **Youl Sansan Fulgence**, **Développeur Full-Stack**.

Élève-ingénieur à l’ESATIC en **Data Engineering & Software Engineering**, spécialisé en **Big Data • Cloud • Intelligence Artificielle**.

Le site présente mon profil, mes projets, mes compétences et mes informations de contact.

## Pages

- **Accueil** (`/`) : présentation du profil
- **Projets** (`/projects`) : réalisations
- **Compétences** (`/skills`) : technologies et savoir-faire
- **Contact** (`/contact`) : coordonnées et prise de contact

## Technologies

- React 19 et TypeScript
- Vite 8
- Tailwind CSS 4
- React Router pour la navigation
- Framer Motion pour les animations
- Lucide React pour les icônes

## Prérequis

- Node.js
- npm

## Installation et développement

```bash
git clone https://github.com/youlsansan123-cloud/portfolio.git
cd portfolio
npm install
npm run dev
```

Vite affiche ensuite l’adresse locale du site dans le terminal.

## Variables d’environnement

Une variable optionnelle permet de configurer l’adresse publique d’EduManager :

```env
VITE_EDUMANAGER_URL=https://app.youl.devsphere.ci/edumanager
```

Vous pouvez partir du fichier `.env.example` et modifier la valeur selon votre déploiement.

## Vérification et aperçu de production

Construire le site pour la production :

```bash
npm run build
```

Prévisualiser localement le résultat de production :

```bash
npm run preview
```

## Déploiement

Le projet peut être déployé sur Vercel. Importez le dépôt dans Vercel et laissez la plateforme détecter Vite ; la commande de build est `npm run build`.

---

Développé par **Youl Sansan Fulgence**.
