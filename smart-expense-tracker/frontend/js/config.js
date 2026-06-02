const CONFIG = {
  // Auto-detect environments for zero-friction local and cloud executions
  API_BASE_URL: (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:5050/api' // local standalone server port
    : 'https://demo3-60073031958.development.catalystserverless.in/server/api', // Catalyst routing fallback
  
  FIREBASE_CONFIG: {
    apiKey: "AIzaSyFakeKey123456789_MockCredentials",
    authDomain: "smart-expense-tracker-mock.firebaseapp.com",
    projectId: "smart-expense-tracker-mock",
    storageBucket: "smart-expense-tracker-mock.appspot.com",
    messagingSenderId: "9876543210",
    appId: "1:9876543210:web:abcdef987654"
  }
};
