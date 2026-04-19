import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import EventDetails from "./pages/EventDetails";
import Login from "./pages/Login";
import Tickets from "./pages/Tickets";
import "./App.css";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route
                        path="/"
                        element={<Navigate to="/dashboard" replace />}
                    />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/event/:event_id" element={<EventDetails />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/tickets" element={<Tickets />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
