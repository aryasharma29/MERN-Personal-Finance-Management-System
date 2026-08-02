import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../services/userService";

function Signup() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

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

            const data = await signupUser(formData);

            alert(data.message);

            navigate("/login");

        } catch (err) {

            setError(
                err.response?.data?.message || "Signup failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="auth-container">

            <div className="auth-box">

                <h2>Create Account</h2>

                <p>Start managing your finances today</p>

                <form className="auth-form" onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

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
                        {loading ? "Creating Account..." : "Signup"}
                    </button>

                </form>

                <div className="auth-link">

                    <p>
                        Already have an account? <Link to="/login">Login</Link>
                    </p>

                </div>

            </div>

        </div>

    );
}

export default Signup;