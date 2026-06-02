const express = require('express');
const router = express.Router();
const { db, isMockMode, mockDb } = require('../firebase/admin');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

// GET /budgets
router.get('/', async (req, res) => {
  const uid = req.user.uid;
  const month = req.query.month || new Date().toISOString().substring(0, 7); // YYYY-MM format

  if (isMockMode) {
    const list = mockDb.budgets.filter(b => b.uid === uid && b.month === month);
    return res.json(list);
  }

  try {
    const snapshot = await db.collection('budgets')
      .where('uid', '==', uid)
      .where('month', '==', month)
      .get();

    const list = [];
    snapshot.forEach(doc => {
      list.push({ id: doc.id, ...doc.data() });
    });

    res.json(list);
  } catch (error) {
    console.error('Error fetching budgets:', error);
    res.status(500).json({ error: 'Failed to fetch budgets' });
  }
});

// POST /budgets
router.post('/', async (req, res) => {
  const uid = req.user.uid;
  const { category, limit, month } = req.body;

  if (!category || limit === undefined) {
    return res.status(400).json({ error: 'Missing required fields: category, limit' });
  }

  const budgetMonth = month || new Date().toISOString().substring(0, 7);

  const budgetData = {
    uid,
    category,
    limit: parseFloat(limit),
    month: budgetMonth,
    createdAt: new Date().toISOString()
  };

  if (isMockMode) {
    // Check if budget exists for category + month
    const existingIndex = mockDb.budgets.findIndex(b => b.uid === uid && b.category === category && b.month === budgetMonth);
    if (existingIndex !== -1) {
      mockDb.budgets[existingIndex] = {
        ...mockDb.budgets[existingIndex],
        limit: parseFloat(limit)
      };
      return res.json(mockDb.budgets[existingIndex]);
    }

    const id = 'b_' + Math.random().toString(36).substr(2, 9);
    const newBudget = { id, ...budgetData };
    mockDb.budgets.push(newBudget);
    return res.status(201).json(newBudget);
  }

  try {
    // Query if it exists
    const querySnapshot = await db.collection('budgets')
      .where('uid', '==', uid)
      .where('category', '==', category)
      .where('month', '==', budgetMonth)
      .get();

    if (!querySnapshot.empty) {
      const docId = querySnapshot.docs[0].id;
      await db.collection('budgets').doc(docId).update({ limit: parseFloat(limit) });
      return res.json({ id: docId, ...budgetData });
    }

    const docRef = await db.collection('budgets').add(budgetData);
    res.status(201).json({ id: docRef.id, ...budgetData });
  } catch (error) {
    console.error('Error setting budget:', error);
    res.status(500).json({ error: 'Failed to set budget' });
  }
});

module.exports = router;
