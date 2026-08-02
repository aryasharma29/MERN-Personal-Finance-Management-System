const express = require("express");

const {

    getSummary,
    getExpenseDistribution,
    getMonthlyCashflow,
    getMonthlyExpenseTrend,
    getTopSpendingCategories,
    getLargestExpense,
    getAverageDailySpending,
    getBudgetUtilization,
    getBudgetStatus,
    getBudgetCategoryRanking,
    getRecentTransactions

} = require("../controllers/dashboardController");

const auth = require("../middleware/auth");

const router = express.Router();

router.get("/summary", auth, getSummary);

router.get("/expense-distribution", auth, getExpenseDistribution);

router.get("/monthly-cashflow", auth, getMonthlyCashflow);

router.get("/monthly-expense-trend", auth, getMonthlyExpenseTrend);

router.get("/top-spending-categories", auth, getTopSpendingCategories);

router.get("/largest-expense", auth, getLargestExpense);

router.get("/average-daily-spending", auth, getAverageDailySpending);

router.get("/budget-utilization", auth, getBudgetUtilization);

router.get("/budget-status", auth, getBudgetStatus);

router.get("/budget-category-ranking", auth, getBudgetCategoryRanking);

router.get("/recent-transactions", auth, getRecentTransactions);

module.exports = router;