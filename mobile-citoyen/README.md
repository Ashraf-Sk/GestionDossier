# Mon Dossier Urbain - Application Mobile

Application mobile React Native (Expo) pour la gestion des dossiers d'urbanisme pour les citoyens marocains.

## 🚀 Installation

### Prérequis

- Node.js (v18 ou supérieur)
- npm ou yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app sur votre téléphone (iOS ou Android)

### Installation des dépendances

```bash
cd mobile-citoyen
npm install
```

## 📱 Démarrage

### Démarrer l'application

```bash
npm start
```

Cela ouvrira Expo DevTools dans votre navigateur. Vous pouvez ensuite:
- Scanner le QR code avec Expo Go (iOS) ou l'appareil photo (Android)
- Appuyer sur `a` pour ouvrir sur Android
- Appuyer sur `i` pour ouvrir sur iOS
- Appuyer sur `w` pour ouvrir dans le navigateur web

### Commandes disponibles

```bash
npm start          # Démarrer le serveur de développement
npm run android    # Démarrer sur Android
npm run ios        # Démarrer sur iOS
npm run web        # Démarrer dans le navigateur web
```

## 📁 Structure du projet

```
mobile-citoyen/
├── App.tsx                    # Point d'entrée de l'application
├── src/
│   ├── screens/              # Écrans de l'application
│   │   ├── HomeScreen.tsx
│   │   ├── SuiviScreen.tsx
│   │   ├── NotificationsScreen.tsx
│   │   ├── ProfilScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── DossierDetailScreen.tsx
│   │   ├── NouvelleDemandeScreen.tsx
│   │   └── NouvelleDemande/
│   │       ├── Etape1Screen.tsx
│   │       ├── Etape2Screen.tsx
│   │       ├── Etape3Screen.tsx
│   │       └── Etape4Screen.tsx
│   ├── components/           # Composants réutilisables
│   │   ├── Card.tsx
│   │   ├── StatCard.tsx
│   │   └── ProgressBar.tsx
│   ├── services/            # Services API
│   │   ├── api.ts
│   │   └── auth.ts
│   └── context/             # Contextes React
│       └── AuthContext.tsx
├── package.json
├── tsconfig.json
└── app.json
```

## 🔧 Configuration

### Configuration de l'API

Modifiez l'URL de base de l'API dans les fichiers suivants:
- `src/services/api.ts`
- `src/services/auth.ts`

Changez `API_BASE_URL` de `http://localhost:8000` à l'URL de votre backend.

Pour tester sur un appareil physique, utilisez l'IP locale de votre machine au lieu de `localhost`.

## 📱 Fonctionnalités

### Écrans principaux

1. **Accueil (HomeScreen)**
   - Tableau de bord avec statistiques
   - Actions rapides
   - Activité récente

2. **Mes Dossiers (SuiviScreen)**
   - Liste de tous les dossiers
   - Filtrage par statut
   - Progression de chaque dossier

3. **Notifications (NotificationsScreen)**
   - Notifications en temps réel
   - Badge de notifications non lues
   - Historique des notifications

4. **Profil (ProfilScreen)**
   - Informations utilisateur
   - Statistiques personnelles
   - Paramètres et déconnexion

5. **Détails du Dossier (DossierDetailScreen)**
   - Informations complètes du dossier
   - Suivi des étapes
   - Documents associés
   - Téléchargement de l'autorisation (si validé)

6. **Nouvelle Demande**
   - Étape 1: Type d'autorisation et description
   - Étape 2: Localisation et détails du projet
   - Étape 3: Upload de documents
   - Étape 4: Récapitulatif et soumission

## 🎨 Design

L'application suit les maquettes fournies avec:
- Palette de couleurs bleue (#3b82f6) pour le thème principal
- Design moderne et épuré
- Navigation intuitive avec barre de navigation en bas
- Composants réutilisables et cohérents

## 🔐 Authentification

L'application utilise:
- JWT pour l'authentification
- AsyncStorage pour le stockage local du token
- Context API pour la gestion de l'état d'authentification

## 📦 Dépendances principales

- **expo**: Framework React Native
- **@react-navigation**: Navigation entre écrans
- **expo-linear-gradient**: Dégradés pour les headers
- **@react-native-async-storage/async-storage**: Stockage local
- **expo-document-picker**: Sélection de documents
- **@expo/vector-icons**: Icônes

## 🚀 Build pour production

### Android

```bash
expo build:android
```

### iOS

```bash
expo build:ios
```

## 📝 Notes

- L'application est configurée pour fonctionner avec Expo Go pour le développement
- Pour un build de production, vous devrez créer un compte Expo et configurer les credentials
- Assurez-vous que votre backend API est accessible depuis votre appareil mobile

## 🤝 Contribution

Pour améliorer l'application:
1. Créez une branche pour votre fonctionnalité
2. Développez et testez vos modifications
3. Soumettez une pull request

## 📄 Licence

© 2025 Maroc Digital - Tous droits réservés

