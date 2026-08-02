import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
    FaHouse,
    FaCreditCard,
    FaChartPie,
    FaBullseye,
    FaChartLine,
    FaRightFromBracket
} from "react-icons/fa6";


function Sidebar() {

    const location = useLocation();
    const navigate = useNavigate();

    const { logout } = useAuth();


    const handleLogout = () => {

        logout();

        navigate("/login");

    };


    return (

        <div className="sidebar">


            <h2 className="logo">
                Finance Manager
            </h2>


            <nav>


                <Link
                    to="/"
                    className={
                        location.pathname === "/"
                        ? "active"
                        : ""
                    }
                >

                    <FaHouse />

                    Dashboard

                </Link>



                <Link
                    to="/transactions"
                    className={
                        location.pathname === "/transactions"
                        ? "active"
                        : ""
                    }
                >

                    <FaCreditCard />

                    Transactions

                </Link>



                <Link
                    to="/budgets"
                    className={
                        location.pathname === "/budgets"
                        ? "active"
                        : ""
                    }
                >

                    <FaChartPie />

                    Budgets

                </Link>



                <Link
                    to="/savings"
                    className={
                        location.pathname === "/savings"
                        ? "active"
                        : ""
                    }
                >

                    <FaBullseye />

                    Savings

                </Link>



                <Link
                    to="/investments"
                    className={
                        location.pathname === "/investments"
                        ? "active"
                        : ""
                    }
                >

                    <FaChartLine />

                    Investments

                </Link>


            </nav>



            <button
                className="logout-btn"
                onClick={handleLogout}
            >

                <FaRightFromBracket />

                Logout

            </button>


        </div>

    );

}


export default Sidebar;