import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, User as UserIcon } from "lucide-react";

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });
    const navigate = useNavigate();
    const { login } = useAuth();

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        console.log("hello");
        // TODO: Actual API integration
        // Simulating API call
        try {
            if (!isLogin && !formData.name) {
                setError("Name is required for registration");
                return;
            }
            console.log(formData);
            const url =
                "http://localhost:5000/auth/" + (isLogin ? "login" : "signup");

            const res = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            console.log(res);
            const data = await res.json();
            console.log(data);
            if (data.success) {
                login(data.user, data.token);
                navigate("/dashboard");
            } else {
                setError(data.message);
            }
            login(data.user, data.token);
            navigate("/dashboard");
        } catch (err) {
            console.log(err);
            setError("Authentication failed. Please try again.");
        }
    };

    return (
        <div
            className="page-wrapper container flex justify-center items-center"
            style={{ minHeight: "80vh" }}
        >
            <div
                className="glass-card"
                style={{ padding: "3rem", width: "100%", maxWidth: "450px" }}
            >
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-2">
                        {isLogin ? "Welcome Back" : "Create Account"}
                    </h1>
                    <p className="text-muted">
                        {isLogin
                            ? "Sign in to access your tickets"
                            : "Sign up to discover and book events"}
                    </p>
                </div>

                {error && (
                    <div className="text-danger mb-4 text-center">{error}</div>
                )}

                <form onSubmit={handleSubmit} className="flex-col gap-4">
                    {!isLogin && (
                        <div className="form-group relative">
                            <label className="form-label">Full Name</label>
                            <div style={{ position: "relative" }}>
                                <UserIcon
                                    size={18}
                                    style={{
                                        position: "absolute",
                                        top: "50%",
                                        left: "1rem",
                                        transform: "translateY(-50%)",
                                        color: "var(--text-muted)",
                                    }}
                                />
                                <input
                                    type="text"
                                    name="name"
                                    className="form-control w-full"
                                    style={{
                                        paddingLeft: "3rem",
                                        width: "100%",
                                        boxSizing: "border-box",
                                    }}
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    )}

                    <div className="form-group relative">
                        <label className="form-label">Email Address</label>
                        <div style={{ position: "relative" }}>
                            <Mail
                                size={18}
                                style={{
                                    position: "absolute",
                                    top: "50%",
                                    left: "1rem",
                                    transform: "translateY(-50%)",
                                    color: "var(--text-muted)",
                                }}
                            />
                            <input
                                type="email"
                                name="email"
                                className="form-control w-full"
                                style={{
                                    paddingLeft: "3rem",
                                    width: "100%",
                                    boxSizing: "border-box",
                                }}
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group relative">
                        <label className="form-label">Password</label>
                        <div style={{ position: "relative" }}>
                            <Lock
                                size={18}
                                style={{
                                    position: "absolute",
                                    top: "50%",
                                    left: "1rem",
                                    transform: "translateY(-50%)",
                                    color: "var(--text-muted)",
                                }}
                            />
                            <input
                                type="password"
                                name="password"
                                className="form-control w-full"
                                style={{
                                    paddingLeft: "3rem",
                                    width: "100%",
                                    boxSizing: "border-box",
                                }}
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-full"
                        style={{ width: "100%", marginTop: "1rem" }}
                    >
                        {isLogin ? "Sign In" : "Sign Up"}
                    </button>
                </form>

                <div className="text-center mt-6">
                    <p className="text-muted">
                        {isLogin
                            ? "Don't have an account? "
                            : "Already have an account? "}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-primary font-semibold"
                            style={{
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                fontSize: "inherit",
                                fontFamily: "inherit",
                            }}
                        >
                            {isLogin ? "Sign Up" : "Sign In"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
