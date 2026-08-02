import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const { user } = useAuth();

    const location = useLocation();

    let title = "";
    let subtitle = "";

    switch (location.pathname) {

        case "/transactions":
            title = "Transactions";
            subtitle = "Track your income and expenses";
            break;

        case "/budgets":
            title = "Budget Management";
            subtitle = "Manage your monthly budgets";
            break;

        case "/savings":
            title = "Savings Planner";
            subtitle = "Achieve your financial goals";
            break;

        case "/investments":
            title = "Investment Portfolio";
            subtitle = "Monitor your investments";
            break;

        default:
            title = `Welcome, ${user?.name}`;
            subtitle = "Manage your finances smartly";
    }

    return (

        <div className="navbar">

            <div>

                <h2>{title}</h2>

                <p className="navbar-subtitle">
                    {subtitle}
                </p>

            </div>

        </div>

    );

}

export default Navbar;