const admin = require('firebase-admin');

let isMockMode = false;
let db = null;
let auth = null;

// Try to initialize firebase-admin
try {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    db = admin.firestore();
    auth = admin.auth();
    console.log("Firebase Admin successfully initialized in Firebase mode.");
  } else if (process.env.FIREBASE_PROJECT_ID) {
    admin.initializeApp({
      projectId: process.env.FIREBASE_PROJECT_ID
    });
    db = admin.firestore();
    auth = admin.auth();
    console.log("Firebase Admin initialized using project ID.");
  } else {
    isMockMode = true;
    console.warn("⚠️ No Firebase config variables found. Booting backend in MOCK MODE.");
  }
} catch (error) {
  console.warn("⚠️ Error initializing Firebase Admin SDK, falling back to MOCK MODE:", error.message);
  isMockMode = true;
}

// In-Memory Database for Mock Mode
const mockDb = {
  users: {
    "mock-user-id": {
      uid: "mock-user-id",
      displayName: "Alex Premium",
      email: "alex@example.com",
      currency: "USD",
      createdAt: new Date().toISOString()
    }
  },
  transactions: [
    {
      id: "t1",
      uid: "mock-user-id",
      title: "Salary Credit",
      amount: 5000,
      type: "income",
      category: "Salary",
      date: new Date().toISOString().split('T')[0],
      notes: "Monthly paycheck"
    },
    {
      id: "t2",
      uid: "mock-user-id",
      title: "Apartment Rent",
      amount: 1500,
      type: "expense",
      category: "Housing",
      date: new Date().toISOString().split('T')[0],
      notes: "June Rent"
    },
    {
      id: "t3",
      uid: "mock-user-id",
      title: "Whole Foods Grocery",
      amount: 185.50,
      type: "expense",
      category: "Food",
      date: new Date().toISOString().split('T')[0],
      notes: "Weekly groceries"
    },
    {
      id: "t4",
      uid: "mock-user-id",
      title: "Netflix Subscription",
      amount: 19.99,
      type: "expense",
      category: "Entertainment",
      date: new Date().toISOString().split('T')[0],
      notes: "Premium Ultra HD plan"
    },
    {
      id: "t5",
      uid: "mock-user-id",
      title: "Freelance UI Design",
      amount: 850,
      type: "income",
      category: "Freelance",
      date: new Date().toISOString().split('T')[0],
      notes: "Website redesign milestone"
    }
  ],
  budgets: [
    {
      id: "b1",
      uid: "mock-user-id",
      category: "Food",
      limit: 500,
      month: new Date().toISOString().substring(0, 7)
    },
    {
      id: "b2",
      uid: "mock-user-id",
      category: "Housing",
      limit: 1600,
      month: new Date().toISOString().substring(0, 7)
    },
    {
      id: "b3",
      uid: "mock-user-id",
      category: "Entertainment",
      limit: 150,
      month: new Date().toISOString().substring(0, 7)
    }
  ]
};

module.exports = {
  isMockMode,
  db,
  auth,
  mockDb
};
