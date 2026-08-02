import "./BudgetAnalytics.css";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from "recharts";

function BudgetAnalytics({ budgetUtilization, budgetStatus, budgetRanking}) {

    return (

        <div className="budget-container">

            <div className="budget-card">

                <h3>

                    Budget Utilization

                </h3>

                <ResponsiveContainer
                    width="100%"
                    height={350}
                >

                    <BarChart
                        data={budgetUtilization}
                    >

                        <CartesianGrid
                            strokeDasharray="3 3"
                        />

                        <XAxis
                            dataKey="category"
                        />

                        <YAxis />

                        <Tooltip
                            contentStyle={{
                                background:"#1e293b",
                                border:"1px solid #334155"
                            }}
                        />

                        <Legend />

                        <Bar
                            dataKey="limit"
                            fill="#22c55e"
                            name="Budget"
                        />

                        <Bar
                            dataKey="spent"
                            fill="#ef4444"
                            name="Spent"
                        />

                    </BarChart>

                </ResponsiveContainer>

                <div className="status-container">

                    <div className="status-card within">

                        <h4>

                            Within Budget

                        </h4>

                        <h2>

                            {budgetStatus.withinBudget}

                        </h2>

                        <p>

                            Categories

                        </p>

                    </div>

                    <div className="status-card near">

                        <h4>

                            Near Limit

                        </h4>

                        <h2>

                            {budgetStatus.nearLimit}

                        </h2>

                        <p>

                            Categories

                        </p>

                    </div>

                    <div className="status-card over">

                        <h4>

                            Over Budget

                        </h4>

                        <h2>

                            {budgetStatus.overBudget}

                        </h2>

                        <p>

                            Categories

                        </p>

                    </div>

                </div>

                <div className="ranking-card">

                    <h3>

                        Budget Category Ranking

                    </h3>

                    <table className="ranking-table">

                        <thead>

                            <tr>

                                <th>Rank</th>

                                <th>Category</th>

                                <th>Spent</th>

                                <th>Budget</th>

                                <th>Usage</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                budgetRanking.map((item,index)=>(

                                    <tr key={item._id}>

                                        <td>

                                            #{index+1}

                                        </td>

                                        <td>

                                            {item.category}

                                        </td>

                                        <td>

                                            ₹ {item.spent.toLocaleString("en-IN")}

                                        </td>

                                        <td>

                                            ₹ {item.limit.toLocaleString("en-IN")}

                                        </td>

                                        <td>

                                            {item.utilization}%

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
        
    );

}

export default BudgetAnalytics;