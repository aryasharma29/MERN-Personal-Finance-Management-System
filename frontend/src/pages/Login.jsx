import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/userService";
import { useAuth } from "../context/AuthContext";

function Login() {

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const { login } = useAuth();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const data = await loginUser(formData);

            login(data.token);

            navigate("/");

        } catch (err) {

            setError(
                err.response?.data?.message || "Login failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="auth-container">

            <div className="auth-box">

                <h2>Welcome Back</h2>

                <p>Login to your Finance Manager</p>

                <form className="auth-form" onSubmit={handleSubmit}>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    {error && <p className="error">{error}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <div className="auth-link">

                    <p>
                        Don't have an account? <Link to="/signup">Signup</Link>
                    </p>

                </div>

            </div>

        </div>

    );
}

export default Login;