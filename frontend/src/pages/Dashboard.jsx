import { useEffect, useState } from "react";
import "../styles/dashboard.css";

import {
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
} from "../services/dashboardService";

import Layout from "../components/Layout";
import SummaryCard from "../components/SummaryCard";
import DashboardAnalytics from "../components/dashboard/DashboardAnalytics";
import BudgetAnalytics from "../components/dashboard/BudgetAnalytics";

import { useAuth } from "../context/AuthContext";

import {
    FaArrowTrendUp,
    FaArrowTrendDown,
    FaPiggyBank,
    FaChartLine
} from "react-icons/fa6";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend,
    LineChart,
    Line
} from "recharts";

function Dashboard() {

    const { user } = useAuth();

    const [summary, setSummary] = useState({
        income: 0,
        expense: 0,
        savings: 0,
        portfolioValue: 0
    });

    const [expenses, setExpenses] = useState([]);

    const [cashflow, setCashflow] = useState([]);

    const [expenseTrend, setExpenseTrend] = useState([]);

    const [topCategories, setTopCategories] = useState([]);

    const [largestExpense, setLargestExpense] = useState(null);

    const [averageDailySpending, setAverageDailySpending] = useState(0);

    const [budgetUtilization, setBudgetUtilization] = useState([]);

    const [budgetStatus, setBudgetStatus] = useState({withinBudget:0, nearLimit:0, overBudget:0 });

    const [budgetRanking, setBudgetRanking] = useState([]);
    
    const [transactions, setTransactions] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const COLORS = [
        "#f97316",
        "#22c55e",
        "#eab308",
        "#ef4444",
        "#a855f7",
        "#06b6d4"
    ];

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            setLoading(true);

            const summaryData = await getSummary();

            const expenseData = await getExpenseDistribution();

            const cashflowData = await getMonthlyCashflow();

            const trendData = await getMonthlyExpenseTrend();

            const topCategoryData = await getTopSpendingCategories();

            const largestExpenseData = await getLargestExpense();

            const averageData = await getAverageDailySpending();

            const budgetData = await getBudgetUtilization();

            const budgetStatusData = await getBudgetStatus();

            const rankingData = await getBudgetCategoryRanking();
 
            const recentData = await getRecentTransactions();

            setSummary(summaryData.summary);

            setExpenses(expenseData.expenses);

            setTransactions(recentData.transactions);

            const months = [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec"
            ];

            const formattedCashflow = [];

            cashflowData.data.forEach((item) => {

                const monthName = months[item._id.month - 1];

                const existing = formattedCashflow.find(
                    data => data.month === monthName
                );

                if (existing) {

                    if (item._id.type === "Income") {

                        existing.income = item.total;

                    } else {

                        existing.expense = item.total;

                    }

                } else {

                    formattedCashflow.push({

                        month: monthName,

                        income:
                            item._id.type === "Income"
                                ? item.total
                                : 0,

                        expense:
                            item._id.type === "Expense"
                                ? item.total
                                : 0

                    });

                }

            });

            setCashflow(formattedCashflow);

            const formattedTrend = trendData.trend.map((item) => ({
                month: months[item._id.month - 1],
                expense: item.totalExpense
            }));

            setExpenseTrend(formattedTrend);

            setTopCategories(topCategoryData.categories);
            
            setLargestExpense(largestExpenseData.largestExpense);

            setAverageDailySpending(averageData.averageDailySpending);

            setBudgetUtilization(budgetData.budgets);

            setBudgetStatus(budgetStatusData.status);

            setBudgetRanking(rankingData.ranking);

        }
        catch (err) {

            setError(

                err.response?.data?.message ||
                "Something went wrong"

            );

        }
        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <Layout>

                <h2 className="loading">

                    Loading...

                </h2>

            </Layout>

        );

    }

    if (error) {

        return (

            <Layout>

                <h2 className="error">

                    {error}

                </h2>

            </Layout>

        );

    }
        return (

        <Layout>

            <div className="dashboard">

                <div className="summary-container">

                    <SummaryCard
                        title="Total Income"
                        amount={summary.income}
                        icon={<FaArrowTrendUp />}
                        color="#22c55e"
                    />

                    <SummaryCard
                        title="Total Expense"
                        amount={summary.expense}
                        icon={<FaArrowTrendDown />}
                        color="#ef4444"
                    />

                    <SummaryCard
                        title="Total Savings"
                        amount={summary.savings}
                        icon={<FaPiggyBank />}
                        color="#f97316"
                    />

                    <SummaryCard
                        title="Portfolio Value"
                        amount={summary.portfolioValue}
                        icon={<FaChartLine />}
                        color="#eab308"
                    />

                </div>

                <div className="chart-container">

                    <div className="chart-card">

                        <h3>
                            Expense Distribution
                        </h3>

                        <ResponsiveContainer
                            width="100%"
                            height={300}
                        >

                            <PieChart>

                                <Pie
                                    data={expenses}
                                    dataKey="amount"
                                    nameKey="_id"
                                    outerRadius={100}
                                    label
                                >

                                    {
                                        expenses.map((entry, index) => (

                                            <Cell
                                                key={index}
                                                fill={
                                                    COLORS[
                                                    index % COLORS.length
                                                    ]
                                                }
                                            />

                                        ))
                                    }

                                </Pie>

                                <Tooltip
                                    contentStyle={{
                                        background: "#1e293b",
                                        border: "1px solid #334155"
                                    }}
                                />

                            </PieChart>

                        </ResponsiveContainer>

                    </div>

                    <div className="chart-card">

                        <h3>
                            Monthly Cashflow
                        </h3>

                        <ResponsiveContainer
                            width="100%"
                            height={300}
                        >

                            <BarChart data={cashflow}>

                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis dataKey="month" />

                                <YAxis />

                                <Tooltip
                                    contentStyle={{
                                        background: "#1e293b",
                                        border: "1px solid #334155"
                                    }}
                                />

                                <Legend />

                                <Bar
                                    dataKey="income"
                                    fill="#22c55e"
                                />

                                <Bar
                                    dataKey="expense"
                                    fill="#ef4444"
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                </div>

                {/* NEW CHART */}

                <div className="chart-card">

                    <h3>
                        Monthly Expense Trend
                    </h3>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <LineChart data={expenseTrend}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="month" />

                            <YAxis />

                            <Tooltip
                                contentStyle={{
                                    background: "#1e293b",
                                    border: "1px solid #334155"
                                }}
                            />

                            <Legend />

                            <Line
                                type="monotone"
                                dataKey="expense"
                                stroke="#f97316"
                                strokeWidth={3}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>
                
                <DashboardAnalytics
                    largestExpense={largestExpense}
                    averageDailySpending={averageDailySpending}
                    topCategories={topCategories}
                />

                <BudgetAnalytics
                    budgetUtilization={budgetUtilization}
                    budgetStatus={budgetStatus}
                    budgetRanking={budgetRanking}
                />

                <div className="recent-card">

                    <h3>
                        Recent Transactions
                    </h3>

                    <table className="recent-table">

                        <thead>

                            <tr>

                                <th>Title</th>

                                <th>Category</th>

                                <th>Amount</th>

                                <th>Type</th>

                                <th>Date</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                transactions.length === 0

                                    ?

                                    (

                                        <tr>

                                            <td colSpan="5">

                                                No transactions found.

                                            </td>

                                        </tr>

                                    )

                                    :

                                    transactions.map(transaction => (

                                        <tr key={transaction._id}>

                                            <td>

                                                {transaction.title}

                                            </td>

                                            <td>

                                                {transaction.category}

                                            </td>

                                            <td>

                                                ₹ {transaction.amount.toLocaleString("en-IN")}

                                            </td>

                                            <td
                                                className={
                                                    transaction.type === "Income"
                                                        ?
                                                        "income"
                                                        :
                                                        "expense"
                                                }
                                            >

                                                {transaction.type}

                                            </td>

                                            <td>

                                                {
                                                    new Date(transaction.date)
                                                        .toLocaleDateString("en-IN")
                                                }

                                            </td>

                                        </tr>

                                    ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </Layout>

    );

}

export default Dashboard;