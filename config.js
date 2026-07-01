/* ═══════════════════════════════════════════════
   FLOOS — Configuration centralisée
   Modifie CE fichier pour ajuster les paramètres
   ou corriger un bug de configuration, sans toucher
   au reste du code de l'application.
═══════════════════════════════════════════════ */
window.FLOOS_CONFIG = {
  // Identité de build
  APP_VERSION: "1.0.0",
  BUILD: "001",
  ENV: "development", // "development" | "staging" | "production"

  // Limites de transaction (à aligner avec les règles de l'opérateur/licence)
  MAX_TRANSACTION_DJF: 500000,
  MAX_DAILY_TOTAL_DJF: 1000000,
  MIN_TRANSACTION_DJF: 100,

  // Sécurité
  PIN_LENGTH: 4,
  MAX_PIN_ATTEMPTS: 5,
  LOCKOUT_DURATION_MS: 60000,      // 60s après échecs répétés
  AUTO_LOCK_TIMEOUT_MS: 60000,     // verrouillage après inactivité
  BIOMETRIC_DEFAULT_ENABLED: true,

  // Endpoints backend (À REMPLACER avant mise en production réelle —
  // ce prototype ne contacte aucun serveur de paiement)
  API_BASE_URL: "https://api.floos.dj",     // exemple — non fonctionnel
  ENDPOINTS: {
    login: "/v1/auth/login",
    verifyPin: "/v1/auth/pin/verify",
    transfer: "/v1/transactions/transfer",
    topup: "/v1/transactions/topup",
    balance: "/v1/account/balance",
    kyc: "/v1/account/kyc"
  },

  // Fonctionnalités activables/désactivables sans redéploiement de code
  FEATURE_FLAGS: {
    qrPayments: true,
    billPay: true,
    merchantPay: false,   // en cours de certification
    internationalTransfer: false,
    savingsGoals: false
  },

  // Textes de support
  SUPPORT_PHONE: "+253 21 XX XX XX",
  SUPPORT_EMAIL: "support@floos.dj",

  // Diagnostic
  ENABLE_ERROR_LOGGING: true,
  MAX_LOGGED_ERRORS: 50
};
