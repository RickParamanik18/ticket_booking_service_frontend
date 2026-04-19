import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sun, Moon, Ticket, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    // Check default theme preference
    const [theme, setTheme] = useState(
        localStorage.getItem("theme") || "light",
    );

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar glass">
            <Link to="/" className="brand">
                <Ticket size={28} color="var(--primary)" />
                <span>TixNow</span>
            </Link>

            <div className="flex items-center gap-4">
                <button
                    onClick={toggleTheme}
                    className="btn-icon"
                    aria-label="Toggle theme"
                >
                    {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
                </button>

                {user ? (
                    <div className="flex items-center gap-4">
                        <Link
                            to="/dashboard"
                            className="text-muted hover:text-primary transition-colors font-medium"
                        >
                            Events
                        </Link>
                        <Link
                            to="/tickets"
                            className="text-muted hover:text-primary transition-colors font-medium"
                        >
                            My Tickets
                        </Link>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                                {user.name ? (
                                    user.name.charAt(0).toUpperCase()
                                ) : (
                                    <User size={16} />
                                )}
                            </div>
                            <button
                                onClick={handleLogout}
                                className="btn btn-outline"
                                style={{ padding: "0.4rem 0.8rem" }}
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    </div>
                ) : (
                    <Link to="/login" className="btn btn-primary">
                        Login
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
