import "./DashboardAnalytics.css";

import {
    FaMoneyBillTrendUp,
    FaCalendarDay
} from "react-icons/fa6";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts";

function DashboardAnalytics({

    largestExpense,
    averageDailySpending,
    topCategories

}) {

    return (

        <div className="analytics-container">

            <div className="analytics-card">

                <div className="analytics-header">

                    <FaMoneyBillTrendUp
                        className="analytics-icon expense-icon"
                    />

                    <h3>
                        Largest Expense
                    </h3>

                </div>

                {

                    largestExpense ?

                    <>

                        <h2>

                            ₹ {largestExpense.amount.toLocaleString("en-IN")}

                        </h2>

                        <p>

                            <strong>Title :</strong> {largestExpense.title}

                        </p>

                        <p>

                            <strong>Category :</strong> {largestExpense.category}

                        </p>

                        <p>

                            <strong>Date :</strong>{" "}

                            {

                                new Date(largestExpense.date)
                                .toLocaleDateString("en-IN")

                            }

                        </p>

                    </>

                    :

                    <p>

                        No expense found.

                    </p>

                }

            </div>



            <div className="analytics-card">

                <div className="analytics-header">

                    <FaCalendarDay
                        className="analytics-icon average-icon"
                    />

                    <h3>

                        Average Daily Spending

                    </h3>

                </div>

                <h2>

                    ₹ {Number(averageDailySpending).toFixed(2)}

                </h2>

                <p>

                    Based on all expense days

                </p>

            </div>

            <div className="analytics-card top-spending-card">

            <div className="analytics-header">

                <h3>
                    Top Spending Categories
                </h3>

            </div>

            <ResponsiveContainer
                width="100%"
                height={260}
            >

                <BarChart
                    data={topCategories}
                    layout="vertical"
                >

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis type="number" />

                    <YAxis
                        dataKey="_id"
                        type="category"
                        width={90}
                    />

                    <Tooltip
                        contentStyle={{
                            background: "#1e293b",
                            border: "1px solid #334155"
                        }}
                    />

                    <Bar
                        dataKey="totalExpense"
                        fill="#f97316"
                        radius={[0, 6, 6, 0]}
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

        </div>

    );

}

export default DashboardAnalytics;