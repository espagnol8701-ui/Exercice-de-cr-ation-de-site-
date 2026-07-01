# Distribution — Android & iPhone

FLOOS est une PWA (Progressive Web App) : un seul fichier `index.html` + assets. Deux façons de la rendre disponible sur mobile.

## Option A — Installation directe (aucun store, gratuit, immédiat)

1. Héberge les fichiers (GitHub Pages, Netlify, Vercel — tous gratuits) : le dossier entier (`index.html`, `config.js`, `manifest.json`, `service-worker.js`, `icons/`).
2. Ouvre le lien sur le téléphone :
   - **Android (Chrome)** : menu ⋮ → "Ajouter à l'écran d'accueil" → l'app s'installe comme une app native.
   - **iPhone (Safari)** : bouton Partager → "Sur l'écran d'accueil".
3. L'app s'ouvre alors en plein écran, sans barre de navigateur, avec son icône FLOOS.

C'est la méthode la plus rapide pour tester avec de vrais utilisateurs avant d'investir dans les stores.

## Option B — Publication sur l'App Store et le Google Play Store

Pour apparaître dans les stores officiels, il faut empaqueter la PWA avec **Capacitor** (par l'équipe Ionic — gratuit, open-source).

### Étapes

```bash
npm install -g @capacitor/cli
npm init -y
npm install @capacitor/core @capacitor/android @capacitor/ios
npx cap init "FLOOS" "dj.floos.app" --web-dir="."
npx cap add android
npx cap add ios
npx cap sync
```

- `npx cap open android` → ouvre Android Studio → build → publication sur **Google Play Console** (compte développeur ~25 $, paiement unique).
- `npx cap open ios` → ouvre Xcode (nécessite un Mac) → build → publication sur **App Store Connect** (compte développeur Apple, 99 $/an).

### À faire avant soumission aux stores

- Remplacer le stockage `localStorage` par un plugin de stockage sécurisé natif (`capacitor-secure-storage-plugin`).
- Ajouter `@capacitor/biometric-auth` (ou équivalent) pour un vrai Face ID / empreinte, au lieu de la simulation actuelle.
- Brancher un vrai backend (voir `SECURITY.md`) — Apple et Google rejettent les apps financières qui ne traitent pas réellement les paiements annoncés.
- Fournir une politique de confidentialité publique (obligatoire pour les deux stores, encore plus strict pour la catégorie Finance).
- Préparer captures d'écran, description, catégorisation "Finance" dans les deux consoles.

### Alternative sans Mac pour iOS

Si tu n'as pas de Mac, des services comme **Ionic Appflow** ou **Codemagic** permettent de compiler et signer l'app iOS dans le cloud, contre abonnement.
