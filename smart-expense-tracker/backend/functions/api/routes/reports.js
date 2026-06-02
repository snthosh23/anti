const express = require('express');
const router = express.Router();
const { db, isMockMode, mockDb } = require('../firebase/admin');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

// GET /reports/monthly
router.get('/monthly', async (req, res) => {
  const uid = req.user.uid;
  const month = req.query.month || new Date().toISOString().substring(0, 7); // YYYY-MM format

  let transactions = [];

  if (isMockMode) {
    transactions = mockDb.transactions.filter(t => t.uid === uid);
  } else {
    try {
      const snapshot = await db.collection('transactions').where('uid', '==', uid).get();
      snapshot.forEach(doc => {
        transactions.push({ id: doc.id, ...doc.data() });
      });
    } catch (error) {
      console.error('Error fetching transactions for reports:', error);
      return res.status(500).json({ error: 'Failed to process report analytics' });
    }
  }

  // Filter transactions belonging to selected month (checking transaction.date begins with YYYY-MM)
  const currentMonthTransactions = transactions.filter(t => t.date && t.date.startsWith(month));

  let totalIncome = 0;
  let totalExpense = 0;
  const categoriesBreakdown = {};
  const dailyExpenses = {};

  currentMonthTransactions.forEach(t => {
    const amt = parseFloat(t.amount) || 0;
    if (t.type === 'income') {
      totalIncome += amt;
    } else {
      totalExpense += amt;
      // Category aggregation
      categoriesBreakdown[t.category] = (categoriesBreakdown[t.category] || 0) + amt;

      // Daily aggregation
      const day = t.date; // YYYY-MM-DD
      dailyExpenses[day] = (dailyExpenses[day] || 0) + amt;
    }
  });

  const savings = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((savings / totalIncome) * 100).toFixed(1) : 0;

  // Let's generate a Month-Over-Month historical trend for the last 6 months
  const monthlyTrends = [];
  const currentDate = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
    const mStr = d.toISOString().substring(0, 7);

    let mInc = 0;
    let mExp = 0;
    transactions.filter(t => t.date && t.date.startsWith(mStr)).forEach(t => {
      const amt = parseFloat(t.amount) || 0;
      if (t.type === 'income') mInc += amt;
      else mExp += amt;
    });

    monthlyTrends.push({
      month: mStr,
      income: mInc,
      expense: mExp,
      savings: mInc - mExp
    });
  }

  // Generate Smart AI Insights
  let aiInsight = "Your finances look stable. Keep tracking to identify trends!";
  if (totalExpense > totalIncome && totalIncome > 0) {
    aiInsight = "⚠️ Attention: You have spent more than you earned this month. We recommend pausing non-essential subscriptions and reducing 'Entertainment' allocations.";
  } else if (savingsRate > 30) {
    aiInsight = "🌟 Excellent! Your savings rate is at " + savingsRate + "%, which is well above the recommended 20% mark. Consider allocating some of these funds to long-term investments.";
  } else if (categoriesBreakdown['Food'] > totalExpense * 0.4) {
    aiInsight = "🍔 Smart Alert: Groceries & dining account for more than 40% of your monthly expenditure. Consider meal prep or set a separate 'Food' budget to optimize savings.";
  } else if (totalIncome === 0 && totalExpense > 0) {
    aiInsight = "⚠️ Alert: No income logged for this month yet. Make sure to record all cash flows for correct financial health assessments.";
  }

  // Dynamic Financial Health Score (out of 100)
  let healthScore = 70;
  if (totalIncome > 0) {
    const ratio = totalExpense / totalIncome;
    if (ratio > 1.0) healthScore = Math.max(30, healthScore - 30);
    else if (ratio < 0.5) healthScore = Math.min(100, healthScore + 20);
    else healthScore = Math.min(100, healthScore + 10);
  } else {
    healthScore = 50;
  }

  res.json({
    month,
    summary: {
      totalIncome,
      totalExpense,
      savings,
      savingsRate: parseFloat(savingsRate),
      healthScore
    },
    categoriesBreakdown,
    dailyExpenses,
    monthlyTrends,
    aiInsight
  });
});

module.exports = router;
