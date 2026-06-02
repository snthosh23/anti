const express = require('express');
const router = express.Router();
const { db, isMockMode, mockDb } = require('../firebase/admin');
const authMiddleware = require('../middleware/auth');

// Apply auth middleware to all transaction routes
router.use(authMiddleware);

// GET /transactions
router.get('/', async (req, res) => {
  const uid = req.user.uid;
  const { type, category, search } = req.query;

  if (isMockMode) {
    let list = mockDb.transactions.filter(t => t.uid === uid);

    if (type) {
      list = list.filter(t => t.type === type);
    }
    if (category) {
      list = list.filter(t => t.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      const queryStr = search.toLowerCase();
      list = list.filter(t => 
        (t.title && t.title.toLowerCase().includes(queryStr)) ||
        (t.notes && t.notes.toLowerCase().includes(queryStr))
      );
    }

    // Sort by date descending
    list.sort((a, b) => new Date(b.date) - new Date(a.date));

    return res.json(list);
  }

  try {
    let query = db.collection('transactions').where('uid', '==', uid);

    if (type) {
      query = query.where('type', '==', type);
    }
    if (category) {
      query = query.where('category', '==', category);
    }

    const snapshot = await query.get();
    let list = [];
    snapshot.forEach(doc => {
      list.push({ id: doc.id, ...doc.data() });
    });

    if (search) {
      const queryStr = search.toLowerCase();
      list = list.filter(t => 
        (t.title && t.title.toLowerCase().includes(queryStr)) ||
        (t.notes && t.notes.toLowerCase().includes(queryStr))
      );
    }

    // Sort by date descending
    list.sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json(list);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// POST /transactions
router.post('/', async (req, res) => {
  const uid = req.user.uid;
  const { title, amount, type, category, date, notes } = req.body;

  if (!title || !amount || !type || !category || !date) {
    return res.status(400).json({ error: 'Missing required fields: title, amount, type, category, date' });
  }

  const transaction = {
    uid,
    title,
    amount: parseFloat(amount),
    type, // 'income' | 'expense'
    category,
    date,
    notes: notes || '',
    createdAt: new Date().toISOString()
  };

  if (isMockMode) {
    const id = 't_' + Math.random().toString(36).substr(2, 9);
    const newTx = { id, ...transaction };
    mockDb.transactions.push(newTx);
    return res.status(201).json(newTx);
  }

  try {
    const docRef = await db.collection('transactions').add(transaction);
    res.status(201).json({ id: docRef.id, ...transaction });
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});

// PUT /transactions/:id
router.put('/:id', async (req, res) => {
  const uid = req.user.uid;
  const { id } = req.params;
  const { title, amount, type, category, date, notes } = req.body;

  if (isMockMode) {
    const index = mockDb.transactions.findIndex(t => t.id === id && t.uid === uid);
    if (index === -1) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    const updated = {
      ...mockDb.transactions[index],
      title: title !== undefined ? title : mockDb.transactions[index].title,
      amount: amount !== undefined ? parseFloat(amount) : mockDb.transactions[index].amount,
      type: type !== undefined ? type : mockDb.transactions[index].type,
      category: category !== undefined ? category : mockDb.transactions[index].category,
      date: date !== undefined ? date : mockDb.transactions[index].date,
      notes: notes !== undefined ? notes : mockDb.transactions[index].notes
    };

    mockDb.transactions[index] = updated;
    return res.json(updated);
  }

  try {
    const docRef = db.collection('transactions').doc(id);
    const doc = await docRef.get();

    if (!doc.exists || doc.data().uid !== uid) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    const updates = {};
    if (title !== undefined) updates.title = title;
    if (amount !== undefined) updates.amount = parseFloat(amount);
    if (type !== undefined) updates.type = type;
    if (category !== undefined) updates.category = category;
    if (date !== undefined) updates.date = date;
    if (notes !== undefined) updates.notes = notes;

    await docRef.update(updates);
    res.json({ id, ...doc.data(), ...updates });
  } catch (error) {
    console.error('Error updating transaction:', error);
    res.status(500).json({ error: 'Failed to update transaction' });
  }
});

// DELETE /transactions/:id
router.delete('/:id', async (req, res) => {
  const uid = req.user.uid;
  const { id } = req.params;

  if (isMockMode) {
    const index = mockDb.transactions.findIndex(t => t.id === id && t.uid === uid);
    if (index === -1) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    mockDb.transactions.splice(index, 1);
    return res.json({ message: 'Transaction deleted successfully', id });
  }

  try {
    const docRef = db.collection('transactions').doc(id);
    const doc = await docRef.get();

    if (!doc.exists || doc.data().uid !== uid) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    await docRef.delete();
    res.json({ message: 'Transaction deleted successfully', id });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({ error: 'Failed to delete transaction' });
  }
});

module.exports = router;
