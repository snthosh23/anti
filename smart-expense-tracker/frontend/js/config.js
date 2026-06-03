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
  },

  PARSE_CONFIG: {
    appId: "APP_ID",
    javascriptKey: "JS_KEY",
    serverURL: 'https://parseapi.back4app.com'
  }
};

// Initialize Parse serverless database link if imported
if (typeof Parse !== 'undefined') {
  Parse.initialize(CONFIG.PARSE_CONFIG.appId, CONFIG.PARSE_CONFIG.javascriptKey);
  Parse.serverURL = CONFIG.PARSE_CONFIG.serverURL;
  console.log("Parse SDK initialized successfully.");

  // Test Parse Save & Query integration
  const gameScore = new Parse.Object("GameScore");
  gameScore.set("score", 1337);
  gameScore.set("playerName", "Sean Plott");
  gameScore.set("cheatMode", false);
  
  gameScore.save().then((result) => {
    console.log('Parse test write successful! Created object:', result.id);
    
    // Execute Parse query test after write completes
    const query = new Parse.Query("GameScore");
    query.greaterThan("score", 1000);
    return query.find();
  }).then((results) => {
    console.log("Parse test read successful! High scores retrieved:");
    results.forEach(obj => console.log(obj.id, obj.get("playerName"), obj.get("score")));
  }).catch(error => {
    console.error('Parse SDK test connection error:', error.message);
  });
}
