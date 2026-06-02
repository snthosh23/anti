const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Standard middlewares
app.use(cors({
  origin: '*',
  methods: 'GET,POST,PUT,DELETE,OPTIONS',
  allowedHeaders: 'Content-Type,Authorization'
}));
app.use(express.json());

// Load routes
const authRoutes = require('./routes/auth');
const transactionRoutes = require('./routes/transactions');
const budgetRoutes = require('./routes/budgets');
const reportRoutes = require('./routes/reports');
const profileRoutes = require('./routes/profile');

// Mount routes under standard prefixes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/profile', profileRoutes);

// Also mount routes directly at root for Catalyst Advanced I/O routing variations
app.use('/auth', authRoutes);
app.use('/transactions', transactionRoutes);
app.use('/budgets', budgetRoutes);
app.use('/reports', reportRoutes);
app.use('/profile', profileRoutes);

// Base route
app.get('/', (req, res) => {
  const { isMockMode } = require('./firebase/admin');
  res.json({
    name: "Smart Expense Tracker API",
    status: "online",
    mode: isMockMode ? "Mock Database" : "Firebase Cloud Firestore",
    timestamp: new Date().toISOString()
  });
});

// Expose listening for local direct node execution
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 Express server executing locally on http://localhost:${PORT}`);
  });
}

module.exports = app;
