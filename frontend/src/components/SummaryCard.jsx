import { FaArrowTrendUp, FaArrowTrendDown } from "react-icons/fa6";

function SummaryCard({ title, amount, icon, color }) {

    return (

        <div className="summary-card">

            <div className="summary-header">

                <h4>
                    {title}
                </h4>

                <div
                    className="summary-icon"
                    style={{
                        color: color
                    }}
                >
                    {icon}
                </div>

            </div>


            <h2>
                ₹ {Number(amount).toLocaleString("en-IN")}
            </h2>


            <p className="summary-text">

                {title === "Total Income" &&
                    <FaArrowTrendUp />
                }

                {title === "Total Expense" &&
                    <FaArrowTrendDown />
                }

                Monthly overview

            </p>


        </div>

    );

}

export default SummaryCard;