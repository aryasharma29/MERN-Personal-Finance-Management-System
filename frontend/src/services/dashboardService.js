import api from "./api";

export const getSummary = async () => {
    const response = await api.get("/dashboard/summary");
    return response.data;
};

export const getExpenseDistribution = async () => {
    const response = await api.get("/dashboard/expense-distribution");
    return response.data;
};

export const getMonthlyCashflow = async () => {
    const response = await api.get("/dashboard/monthly-cashflow");
    return response.data;
};

export const getMonthlyExpenseTrend = async () => {
    const response = await api.get("/dashboard/monthly-expense-trend");
    return response.data;
};

export const getTopSpendingCategories = async () => {
    const response = await api.get("/dashboard/top-spending-categories");
    return response.data;
};

export const getLargestExpense = async () => {
    const response = await api.get("/dashboard/largest-expense");
    return response.data;
};

export const getAverageDailySpending = async () => {
    const response = await api.get("/dashboard/average-daily-spending");
    return response.data;
};

export const getRecentTransactions = async () => {
    const response = await api.get("/dashboard/recent-transactions");
    return response.data;
};

export const getBudgetUtilization = async () => {
    const response = await api.get("/dashboard/budget-utilization");
    return response.data;
};

export const getBudgetStatus = async () => {
    const response = await api.get("/dashboard/budget-status");
    return response.data;
};

export const getBudgetCategoryRanking = async () => {
    const response = await api.get("/dashboard/budget-category-ranking");
    return response.data;
};