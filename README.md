# 🚍 Mwane Ekang - Frontend (Premium Edition)

Bienvenue sur le front-end de **Mwane Ekang**, la solution de transport interurbain révolutionnaire au Gabon. Ce projet propose une expérience utilisateur haut de gamme, fluide et moderne.

![Mwane Ekang Banner](https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2000&auto=format&fit=crop)

---

## ✨ Points Forts & Design

L'application repose sur une esthétique **"Liquid-Glass"** inspirée des interfaces iOS modernes :

- **Translucidité & Verre** : Utilisation intensive du `backdrop-blur` et des bordures semi-transparentes.
- **Micro-animations** : Transitions fluides via CSS et Framer Motion (à venir).
- **Responsive & Mobile First** : Conçu spécifiquement pour une utilisation sur smartphone via PWA.
- **Accessibilité** : Contraste élevé et typographie soignée (Inter).

---

## 🛠 Tech Stack

- **Core** : [Next.js 15+](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **Langage** : [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styles** : [Tailwind CSS v4](https://tailwindcss.com/) (Zéro-config, CSS-first)
- **Formulaires** : [React Hook Form](https://react-hook-form.com/) & [Yup](https://github.com/jquense/yup)
- **Authentification** : JWT avec gestion des cookies via `js-cookie`
- **Icônes** : [Lucide React](https://lucide.dev/)

---

## 📂 Architecture

Le projet suit une organisation **feature-based** pour une scalabilité maximale :

```bash
src/
├── app/                  # Routing & Layouts racine
│   ├── (admin)           # Espace d'administration centralisé
│   ├── (auth)            # Authentification (Login, Register, Forgot Password)
│   ├── (billetterie)     # Gestion des ventes au guichet
│   ├── (chauffeur)       # Suivi de voyage pour les conducteurs
│   ├── (client)          # Réservation & Profil passager
│   └── (controleur)      # Validation des tickets
├── components/           # Composants UI atomiques et réutilisables (Button, Input, Card)
├── context/              # Etats globaux (Auth, UI, Booking)
├── features/             # Logique métier encapsulée par domaine (fleet, trips, auth, etc.)
├── layouts/              # Wrappers de pages spécifiques aux rôles
├── services/             # Client API centralisé (Axios/Fetch wrapper)
├── styles/               # Design system (variables, animations, globals)
└── types/                # Définitions TypeScript globales
```

---

## 🚀 Démarrage

### 1. Installation

```bash
npm install
```

### 2. Configuration (`.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### 3. Exécution

```bash
npm run dev
```

Ouvrez [http://localhost:5173](http://localhost:5173) (Port par défaut configuré).

---

## 🔌 API & Intégration

Toute la communication backend est centralisée dans `src/services/api.ts`.

- **Headers automatiques** : Le token JWT est injecté dans chaque requête via les cookies.
- **Gestion d'erreurs** : Les erreurs HTTP sont capturées et transformées en exceptions TypeScript lisibles.

---

## 📦 Scripts Utiles

| Commande        | Action                          |
| :-------------- | :------------------------------ |
| `npm run dev`   | Serveur de dev sur le port 5173 |
| `npm run build` | Compilation de production       |
| `npm run lint`  | Analyse statique du code        |
| `npm run start` | Démarrage en production         |

---

## 🎨 Design System

Toutes les variables de design (couleurs, glassmorphism) se trouvent dans :

- [variables.css](file:///c:/Users/user/mwane-ekang-frontend/src/styles/variables.css)
- [globals.css](file:///c:/Users/user/mwane-ekang-frontend/src/styles/globals.css)

> [!TIP]
> Pour utiliser l'effet verre, appliquez simplement la classe `.glass` ou `.glass-dark`.

---

© 2026 Mwane Ekang Team. Built with ❤️ for Gabon.
