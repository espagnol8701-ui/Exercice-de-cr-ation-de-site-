# Sécurité — FLOOS

Ce document décrit ce qui est déjà en place dans ce prototype, et ce qui est **obligatoire avant tout lancement réel** avec de vrais fonds.

## ✅ Déjà implémenté (front-end)

- **Verrouillage par code PIN à 4 chiffres**, hashé (SHA-256 + sel) avant tout stockage local — le PIN en clair n'est jamais conservé.
- **Verrouillage automatique** après 60 secondes d'inactivité (configurable dans `config.js`).
- **Blocage temporaire** après 5 tentatives de PIN incorrectes (60s, configurable).
- **Verrouillage biométrique** (Face ID / empreinte) — activable/désactivable, s'appuie sur les API natives une fois empaqueté (voir `DISTRIBUTION.md`).
- **En-têtes de sécurité** : Content-Security-Policy stricte, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`.
- **Plafonds de transaction** configurables (`MAX_TRANSACTION_DJF`, `MAX_DAILY_TOTAL_DJF`).
- **Alertes en temps réel** à chaque mouvement (notification + emplacement prévu pour SMS).
- **Aucune donnée de paiement mise en cache hors-ligne** (le service worker exclut explicitement tous les appels `/v1/...`).
- **Journal d'erreurs local** consultable et exportable depuis Profil → Diagnostic, sans exposer de données sensibles.

## ⚠️ Obligatoire avant un vrai lancement (hors périmètre du code seul)

Une app de paiement mobile ne peut pas être sécurisée uniquement côté client. Il faut impérativement :

1. **Un backend dédié** qui gère l'authentification, le solde réel et les transferts — jamais le navigateur/l'app ne doit avoir le dernier mot sur un solde ou une transaction.
2. **Vérification du PIN côté serveur**, pas seulement en local (le hash local sert uniquement à verrouiller l'app, pas à autoriser un paiement).
3. **Licence d'établissement de monnaie électronique** auprès de la Banque Centrale de Djibouti (ou partenariat avec un émetteur agréé comme Djibouti Telecom/WAAFI ou D-Money).
4. **Chiffrement TLS 1.2+** sur tous les échanges réseau, certificate pinning recommandé sur mobile natif.
5. **Conformité PCI-DSS** si des cartes bancaires sont liées.
6. **KYC/AML** : vérification d'identité, plafonds réglementaires, déclaration des transactions suspectes.
7. **Authentification forte (2FA)** pour les connexions à haut risque (nouvel appareil, montant élevé).
8. **Audit de sécurité indépendant** (pentest) avant mise en production.
9. **Stockage sécurisé natif** : une fois empaqueté avec Capacitor, remplacer `localStorage` par le Keychain (iOS) / Keystore (Android) via un plugin comme `@capacitor/preferences` en mode chiffré ou `capacitor-secure-storage-plugin`.

Ce prototype est une **base d'interface et d'expérience utilisateur conforme aux bonnes pratiques**, pas un système de paiement certifié.
