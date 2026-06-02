const express = require('express');
const router = express.Router();
const { db, auth, isMockMode, mockDb } = require('../firebase/admin');

// POST /register
router.post('/register', async (req, res) => {
  const { email, password, displayName, currency } = req.body;

  if (!email || !password || !displayName) {
    return res.status(400).json({ error: 'Missing required fields: email, password, displayName' });
  }

  const selectedCurrency = currency || 'USD';

  if (isMockMode) {
    // Check if user exists
    const exists = Object.values(mockDb.users).some(u => u.email === email);
    if (exists) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const uid = 'mock-user-id'; // standard fallback
    const newUser = {
      uid,
      displayName,
      email,
      currency: selectedCurrency,
      createdAt: new Date().toISOString()
    };

    mockDb.users[uid] = newUser;
    return res.status(201).json({
      message: 'User registered successfully (MOCK)',
      user: newUser,
      token: 'mock-token'
    });
  }

  try {
    // Create user in Firebase Auth
    const userRecord = await auth.createUser({
      email,
      password,
      displayName
    });

    // Create user profile in Firestore
    await db.collection('users').doc(userRecord.uid).set({
      uid: userRecord.uid,
      displayName,
      email,
      currency: selectedCurrency,
      createdAt: new Date().toISOString()
    });

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        uid: userRecord.uid,
        email: userRecord.email,
        displayName: userRecord.displayName
      }
    });
  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Missing required fields: email, password' });
  }

  if (isMockMode) {
    // Find mock user
    const mockUser = Object.values(mockDb.users).find(u => u.email === email);
    if (!mockUser) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    return res.json({
      message: 'Login successful (MOCK)',
      user: mockUser,
      token: 'mock-token'
    });
  }

  try {
    const userRecord = await auth.getUserByEmail(email);
    res.json({
      message: 'Auth check passed. Please sign in via client SDK and utilize the token.',
      uid: userRecord.uid
    });
  } catch (error) {
    console.error('Error during login lookup:', error);
    res.status(400).json({ error: 'User lookup failed or invalid credentials' });
  }
});

module.exports = router;
