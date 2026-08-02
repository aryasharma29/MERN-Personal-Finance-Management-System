const mongoose = require("mongoose");

const Transaction = require("../models/Transaction");
const Budget = require("../models/Budget");
const Savings = require("../models/Savings");
const Investment = require("../models/Investment");

const getSummary = async (req, res) => {
    try {

        const userId = req.user.id;

        const income = await Transaction.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(userId),
                    type: "Income"
                }
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount"
                    }
                }
            }
        ]);

        const expense = await Transaction.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(userId),
                    type: "Expense"
                }
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount"
                    }
                }
            }
        ]);

        const investments = await Investment.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(userId)
                }
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$currentValue"
                    }
                }
            }
        ]);

        const totalIncome = income[0]?.total || 0;
        const totalExpense = expense[0]?.total || 0;
        const portfolioValue = investments[0]?.total || 0;

        res.status(200).json({
            success: true,
            summary: {
                income: totalIncome,
                expense: totalExpense,
                savings: totalIncome - totalExpense,
                savingsRate: totalIncome
                    ? ((totalIncome - totalExpense) / totalIncome) * 100
                    : 0,
                portfolioValue
            }
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getExpenseDistribution = async (req, res) => {

    try {

        const expenses = await Transaction.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id),
                    type: "Expense"
                }
            },
            {
                $group: {
                    _id: "$category",
                    amount: {
                        $sum: "$amount"
                    }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            expenses
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const getMonthlyCashflow = async (req, res) => {

    try {

        const data = await Transaction.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id)
                }
            },
            {
                $group: {
                    _id: {
                        month: {
                            $month: "$date"
                        },
                        type: "$type"
                    },
                    total: {
                        $sum: "$amount"
                    }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            data
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const getMonthlyExpenseTrend = async (req, res) => {

    try {

        const trend = await Transaction.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id),
                    type: "Expense"
                }
            },
            {
                $group: {
                    _id: {
                        month: {
                            $month: "$date"
                        }
                    },
                    totalExpense: {
                        $sum: "$amount"
                    }
                }
            },
            {
                $sort: {
                    "_id.month": 1
                }
            }
        ]);

        res.status(200).json({
            success: true,
            trend
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const getTopSpendingCategories = async (req, res) => {

    try {

        const categories = await Transaction.aggregate([

            {
                $match: {

                    user: new mongoose.Types.ObjectId(req.user.id),
                    type: "Expense"

                }
            },

            {
                $group: {

                    _id: "$category",

                    totalExpense: {

                        $sum: "$amount"

                    }

                }

            },

            {
                $sort: {

                    totalExpense: -1

                }

            },

            {
                $limit: 5
            }

        ]);

        res.status(200).json({

            success: true,
            categories

        });

    }
    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

const getLargestExpense = async (req, res) => {

    try {

        const largestExpense = await Transaction.findOne({

            user: req.user.id,
            type: "Expense"

        })
        .sort({ amount: -1 });

        res.status(200).json({

            success: true,
            largestExpense

        });

    }
    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};



const getAverageDailySpending = async (req, res) => {

    try {

        const dailyExpenses = await Transaction.aggregate([

            {
                $match: {

                    user: new mongoose.Types.ObjectId(req.user.id),
                    type: "Expense"

                }
            },

            {
                $group: {

                    _id: {

                        year: { $year: "$date" },
                        month: { $month: "$date" },
                        day: { $dayOfMonth: "$date" }

                    },

                    totalExpense: {

                        $sum: "$amount"

                    }

                }

            },

            {
                $group: {

                    _id: null,

                    averageDailySpending: {

                        $avg: "$totalExpense"

                    }

                }

            }

        ]);


        res.status(200).json({

            success: true,

            averageDailySpending:
                dailyExpenses[0]?.averageDailySpending || 0

        });

    }
    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};



const getRecentTransactions = async (req, res) => {

    try {

        const transactions = await Transaction.find({

            user: req.user.id

        })
        .sort({

            createdAt: -1

        })
        .limit(5);

        res.status(200).json({

            success: true,
            transactions

        });

    }
    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

const getBudgetUtilization = async (req, res) => {

    try {

        const budgets = await Budget.aggregate([

            {
                $match: {

                    user: new mongoose.Types.ObjectId(req.user.id)

                }
            },

            {
                $lookup: {

                    from: "transactions",

                    let: {

                        categoryName: "$category",
                        userId: "$user"

                    },

                    pipeline: [

                        {
                            $match: {

                                $expr: {

                                    $and: [

                                        {
                                            $eq: ["$category", "$$categoryName"]
                                        },

                                        {
                                            $eq: ["$user", "$$userId"]
                                        },

                                        {
                                            $eq: ["$type", "Expense"]
                                        }

                                    ]

                                }

                            }

                        },

                        {
                            $group: {

                                _id: null,

                                spent: {

                                    $sum: "$amount"

                                }

                            }

                        }

                    ],

                    as: "expenses"

                }

            },

            {
                $project: {

                    category: 1,

                    limit: 1,

                    spent: {

                        $ifNull: [

                            {
                                $arrayElemAt: [

                                    "$expenses.spent",
                                    0

                                ]

                            },

                            0

                        ]

                    }

                }

            }

        ]);

        res.status(200).json({

            success: true,
            budgets

        });

    }
    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

const getBudgetStatus = async (req, res) => {

    try {

        const budgets = await Budget.aggregate([

            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id)
                }
            },

            {
                $lookup: {

                    from: "transactions",

                    let: {
                        categoryName: "$category",
                        userId: "$user"
                    },

                    pipeline: [

                        {
                            $match: {

                                $expr: {

                                    $and: [

                                        {
                                            $eq: ["$category", "$$categoryName"]
                                        },

                                        {
                                            $eq: ["$user", "$$userId"]
                                        },

                                        {
                                            $eq: ["$type", "Expense"]
                                        }

                                    ]

                                }

                            }

                        },

                        {
                            $group: {

                                _id: null,

                                spent: {

                                    $sum: "$amount"

                                }

                            }

                        }

                    ],

                    as: "expenses"

                }

            },

            {
                $project: {

                    category: 1,

                    limit: 1,

                    spent: {

                        $ifNull: [

                            {
                                $arrayElemAt: [
                                    "$expenses.spent",
                                    0
                                ]
                            },

                            0

                        ]

                    }

                }

            }

        ]);



        let withinBudget = 0;
        let nearLimit = 0;
        let overBudget = 0;



        budgets.forEach((budget) => {

            const percentage =
                (budget.spent / budget.limit) * 100;

            if (percentage < 80) {

                withinBudget++;

            }

            else if (percentage <= 100) {

                nearLimit++;

            }

            else {

                overBudget++;

            }

        });



        res.status(200).json({

            success: true,

            status: {

                withinBudget,
                nearLimit,
                overBudget

            }

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const getBudgetCategoryRanking = async (req, res) => {

    try {

        const ranking = await Budget.aggregate([

            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id)
                }
            },

            {
                $lookup: {

                    from: "transactions",

                    let: {
                        categoryName: "$category",
                        userId: "$user"
                    },

                    pipeline: [

                        {
                            $match: {

                                $expr: {

                                    $and: [

                                        {
                                            $eq: ["$category", "$$categoryName"]
                                        },

                                        {
                                            $eq: ["$user", "$$userId"]
                                        },

                                        {
                                            $eq: ["$type", "Expense"]
                                        }

                                    ]

                                }

                            }

                        },

                        {
                            $group: {

                                _id: null,

                                spent: {

                                    $sum: "$amount"

                                }

                            }

                        }

                    ],

                    as: "expenses"

                }

            },

            {
                $project: {

                    category: 1,

                    limit: 1,

                    spent: {

                        $ifNull: [

                            {
                                $arrayElemAt: [

                                    "$expenses.spent",
                                    0

                                ]

                            },

                            0

                        ]

                    }

                }

            }

        ]);



        const result = ranking.map((item) => ({

            ...item,

            utilization:

                item.limit === 0

                    ?

                    0

                    :

                    Number(

                        (
                            (item.spent / item.limit) * 100
                        ).toFixed(1)

                    )

        }));



        result.sort(

            (a, b) =>

                b.utilization - a.utilization

        );



        res.status(200).json({

            success: true,

            ranking: result

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

module.exports = {

    getSummary,
    getExpenseDistribution,
    getMonthlyCashflow,
    getMonthlyExpenseTrend,
    getTopSpendingCategories,
    getLargestExpense,
    getAverageDailySpending,
    getBudgetStatus,
    getBudgetUtilization,
    getBudgetCategoryRanking,
    getRecentTransactions
};