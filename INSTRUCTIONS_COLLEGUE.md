# 🚀 Instructions pour le Collègue Backend

## 📋 Étapes pour lancer le frontend Mwane Ekang

### 1. Cloner le dépôt
```bash
git clone https://github.com/votre-username/mwane-ekang-frontend.git
cd mwane-ekang-frontend
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Configurer l'environnement
Créer un fichier `.env.local` avec :
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### 4. Lancer le serveur de développement
```bash
npm run dev
```

### 5. Accéder à l'application
Ouvrir http://localhost:5173

---

## 🔌 Intégration API

Le frontend s'attend à ce format d'API :

### Authentification
- `POST /api/auth/login` - Connexion
- `POST /api/auth/register` - Inscription  
- `POST /api/auth/logout` - Déconnexion

### Trajets
- `GET /api/trips` - Liste des trajets
- `GET /api/trips/:id` - Détails d'un trajet
- `GET /api/trips/:id/seats` - Sièges occupés

### Réservations
- `POST /api/bookings` - Créer une réservation
- `GET /api/bookings/:id` - Détails d'une réservation

### Utilisateurs
- `GET /api/users/profile` - Profil utilisateur
- `PUT /api/users/profile` - Mettre à jour profil

---

## 🎯 Points importants

1. **Port API** : Le frontend attend l'API sur le port 3000
2. **Authentification** : Utilise des cookies JWT
3. **CORS** : Assurez-vous que votre API autorise localhost:5173
4. **Format des réponses** : JSON standard

---

## 🐛 Dépannage

### Problèmes courants :
- **"Cannot resolve module"** : Run `npm install`
- **"Port already in use"** : Changez le port avec `npm run dev -- -p 3001`
- **"API not responding"** : Vérifiez que votre backend tourne sur le port 3000

### Support :
- README.md complet dans le projet
- Architecture documentée
- Code commenté

---

🚀 **Le frontend est prêt pour l'intégration avec votre backend !**
