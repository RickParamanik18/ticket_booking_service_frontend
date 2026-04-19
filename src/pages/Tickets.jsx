import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { Ticket, Calendar, MapPin, Loader } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const MOCK_TICKETS = [
    {
        id: "T1001",
        event_name: "EDM Blast",
        event_date: "2026-06-01T00:00:00.000Z",
        start_time: "20:00",
        end_time: "23:59",
        seats: ["S12", "S13"],
    },
    {
        id: "T1002",
        event_name: "Summer Music Festival",
        event_date: "2026-06-20T18:00:00.000Z",
        start_time: "18:00",
        end_time: "23:00",
        seats: ["S4", "S5", "S6"],
    },
];

const Tickets = () => {
    const { user, loading: authLoading } = useAuth();
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        console.log(user);
        // Fetch mock tickets
        fetch(`http://localhost:5000/bookings/` + user.id)
            .then((res) => res.json())
            .then((data) => {
                setTickets(data);
                setLoading(false);
            });
        //   setTimeout(() => {
        //       setTickets(MOCK_TICKETS);
        //       setLoading(false);
        //   }, 600);
    }, [user]);

    if (authLoading) return null;

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="page-wrapper container animate-fade-in">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">My Tickets</h1>
                <p className="text-muted">
                    Manage your upcoming event bookings here.
                </p>
            </div>

            {loading ? (
                <div
                    className="flex justify-center items-center"
                    style={{ height: "50vh" }}
                >
                    <Loader
                        className="text-primary"
                        size={40}
                        style={{ animation: "spin 1s linear infinite" }}
                    />
                </div>
            ) : tickets.length === 0 ? (
                <div
                    className="glass-card text-center"
                    style={{ padding: "4rem 2rem" }}
                >
                    <Ticket size={48} className="text-muted mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">No tickets yet</h3>
                    <p className="text-muted">
                        You have not booked any events yet.
                    </p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-6">
                    {tickets.map((ticket, idx) => (
                        <div
                            key={ticket.id}
                            className="glass border-l-4 border-l-primary flex"
                            style={{
                                padding: "0",
                                overflow: "hidden",
                                animationDelay: `${idx * 0.1}s`,
                                borderLeft: "4px solid var(--primary)",
                            }}
                        >
                            <div
                                className="flex-1"
                                style={{ padding: "1.5rem" }}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold">
                                        {ticket.event_name}
                                    </h3>
                                    <span
                                        className="text-xs font-mono bg-primary text-white"
                                        style={{
                                            padding: "0.2rem 0.5rem",
                                            borderRadius: "4px",
                                        }}
                                    >
                                        #{ticket.id}
                                    </span>
                                </div>

                                <div className="flex flex-col gap-2 mb-4 text-sm text-muted">
                                    <div className="flex items-center gap-2">
                                        <Calendar size={16} />
                                        <span>
                                            {new Date(
                                                ticket.event_date,
                                            ).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin size={16} />
                                        <span>
                                            {ticket.start_time} -{" "}
                                            {ticket.end_time}
                                        </span>
                                    </div>
                                </div>

                                <div
                                    className="flex items-center gap-2"
                                    style={{
                                        borderTop:
                                            "1px solid var(--card-border)",
                                        paddingTop: "1rem",
                                    }}
                                >
                                    <Ticket
                                        size={16}
                                        className="text-primary"
                                    />
                                    <span className="font-semibold text-sm">
                                        Seats:{" "}
                                    </span>
                                    <div className="flex gap-2">
                                        {ticket.seats.map((s) => (
                                            <span
                                                key={s}
                                                style={{
                                                    background:
                                                        "var(--seat-free)",
                                                    color: "var(--text-color)",
                                                    padding: "0.2rem 0.5rem",
                                                    borderRadius: "4px",
                                                    fontSize: "0.8rem",
                                                    fontWeight: "bold",
                                                }}
                                            >
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div
                                style={{
                                    width: "60px",
                                    borderLeft: "2px dashed var(--text-muted)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: "rgba(0,0,0,0.02)",
                                }}
                            >
                                <span
                                    style={{
                                        transform: "rotate(-90deg)",
                                        whiteSpace: "nowrap",
                                        fontWeight: "bold",
                                        letterSpacing: "2px",
                                        color: "var(--text-muted)",
                                    }}
                                >
                                    ADMIT ONE
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Tickets;
