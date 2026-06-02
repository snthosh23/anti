const express = require('express');
const router = express.Router();
const { db, isMockMode, mockDb } = require('../firebase/admin');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

// GET /profile
router.get('/', async (req, res) => {
  const uid = req.user.uid;

  if (isMockMode) {
    const user = mockDb.users[uid] || {
      uid,
      displayName: req.user.displayName || "Alex Premium",
      email: req.user.email || "alex@example.com",
      currency: "USD",
      createdAt: new Date().toISOString()
    };
    return res.json(user);
  }

  try {
    const doc = await db.collection('users').doc(uid).get();
    if (!doc.exists) {
      // Create user profile on the fly if it doesn't exist
      const newProfile = {
        uid,
        displayName: req.user.displayName || "Smart Tracker User",
        email: req.user.email || "",
        currency: "USD",
        createdAt: new Date().toISOString()
      };
      await db.collection('users').doc(uid).set(newProfile);
      return res.json(newProfile);
    }
    res.json(doc.data());
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
});

// PUT /profile
router.put('/', async (req, res) => {
  const uid = req.user.uid;
  const { displayName, currency } = req.body;

  const updates = {};
  if (displayName) updates.displayName = displayName;
  if (currency) updates.currency = currency;

  if (isMockMode) {
    mockDb.users[uid] = {
      ...mockDb.users[uid],
      ...updates
    };
    return res.json(mockDb.users[uid]);
  }

  try {
    const docRef = db.collection('users').doc(uid);
    const doc = await docRef.get();

    if (!doc.exists) {
      await docRef.set({
        uid,
        displayName: displayName || "Smart Tracker User",
        email: req.user.email || "",
        currency: currency || "USD",
        createdAt: new Date().toISOString()
      });
    } else {
      await docRef.update(updates);
    }

    const updatedDoc = await docRef.get();
    res.json(updatedDoc.data());
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Failed to update user profile' });
  }
});

module.exports = router;
