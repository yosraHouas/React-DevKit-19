# ⚛️ ReactDevKit 19

Une application interactive de démonstration et d'apprentissage des nouveautés de **React 19**, construite avec Vite, TypeScript 6 et Tailwind CSS 4.

🔗 **[Voir la démo en ligne](https://VOTRE-USERNAME.github.io/ReactDevKit19/)**

***

## 📸 Aperçu

L'application propose une interface à deux colonnes (sidebar + contenu) permettant de naviguer entre des modules thématiques, chacun contenant des leçons interactives avec :
- Explication du concept
- Comparaison **avant React 19 / après React 19**
- Démo interactive en direct
- Extrait de code annoté

***

## 🚀 Fonctionnalités

### Modules couverts

| Module | Contenu |
|---|---|
| **Fondations React 19** | `useTransition`, `useActionState`, `useFormStatus`, `useOptimistic`, `use()` |
| **État & Données** | Suspense Streaming, Error Boundaries |
| **TypeScript 6** | Discriminated Unions, Generics, Template Literal Types, `satisfies`, Dynamic Variants |
| **Tailwind CSS 4** | `@theme` directive, Dark Mode, Compound Components |
| **Patterns** | Compound Components, architecture avancée |

### Caractéristiques techniques

- ✅ Dark mode / Light mode avec toggle et persistence
- ✅ Navigation par sidebar avec modules collapsibles
- ✅ Démos interactives pour chaque hook React 19
- ✅ Blocs de code syntaxiquement colorés
- ✅ Polyfills pédagogiques pour simuler les APIs React 19
- ✅ Responsive (mobile-friendly)

***

## 🛠️ Stack technique

| Technologie | Version |
|---|---|
| React | 19.2 |
| TypeScript | 6.x |
| Tailwind CSS | 4.x |
| Vite | 8.x |
| Lucide React | 1.x |

***

## 📦 Installation locale

```bash
# Cloner le dépôt
git clone https://github.com/VOTRE-USERNAME/ReactDevKit19.git
cd ReactDevKit19

# Installer les dépendances (pnpm recommandé)
pnpm install
# ou avec npm
npm install

# Lancer le serveur de développement
pnpm dev
# ou
npm run dev
```

L'application sera disponible sur `http://localhost:5173`.

***

## 🌐 Déploiement sur GitHub Pages

### Étape 1 — Configurer `vite.config.ts`

Ajoute la propriété `base` avec le nom exact de ton dépôt :

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [tailwindcss(), react()],
  base: '/ReactDevKit19/', // 👈 remplace par le nom de ton dépôt GitHub
})
```

### Étape 2 — Installer `gh-pages`

```bash
pnpm add -D gh-pages
# ou
npm install --save-dev gh-pages
```

### Étape 3 — Ajouter les scripts dans `package.json`

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Étape 4 — Ajouter un fichier `.nojekyll`

Crée un fichier vide `.nojekyll` dans le dossier `public/` pour éviter que GitHub Pages n'ignore les fichiers commençant par `_` :

```bash
touch public/.nojekyll
```

### Étape 5 — Déployer

```bash
pnpm run deploy
# ou
npm run deploy
```

### Étape 6 — Configurer GitHub Pages

1. Va dans ton dépôt GitHub → **Settings** → **Pages**
2. Sous **Source**, choisis **"Deploy from a branch"**
3. Sélectionne la branche **`gh-pages`**
4. Clique sur **Save**

Après quelques minutes, l'application sera accessible à :
`https://VOTRE-USERNAME.github.io/ReactDevKit19/`

***

## 🗂️ Structure du projet

```
src/
├── types/
│   └── index.ts              ← Interfaces TypeScript partagées
├── data/
│   └── modules.ts            ← Contenu des leçons (séparé de la logique)
├── components/
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── LessonView.tsx
│   ├── CodeBlock.tsx
│   └── WelcomeScreen.tsx
├── demos/
│   ├── UseTransitionDemo.tsx
│   ├── UseActionStateDemo.tsx
│   ├── UseFormStatusDemo.tsx
│   ├── UseOptimisticDemo.tsx
│   ├── UseHookDemo.tsx
│   └── ...                   ← Un fichier de démo par leçon
├── hooks/
│   └── react19Polyfills.ts   ← Polyfills pédagogiques des APIs React 19
├── App.tsx
└── index.css
```

> **Pourquoi cette structure ?**
> - `types/` — interfaces partagées entre tous les fichiers
> - `data/` — contenu séparé du code (facilement modifiable sans toucher à la logique)
> - `components/` — UI générique (layout, navigation)
> - `demos/` — exemples interactifs isolés (un fichier = une leçon = une responsabilité)

***

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour proposer une nouvelle leçon :

1. Crée un fichier `src/demos/NomDuHookDemo.tsx`
2. Ajoute la leçon correspondante dans `src/data/modules.ts`
3. Enregistre la démo dans `src/components/DemoRegistry.tsx`
4. Ouvre une Pull Request

***

## 📄 Licence

MIT — libre d'utilisation et de modification.