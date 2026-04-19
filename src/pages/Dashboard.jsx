import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, MapPin, Loader } from "lucide-react";

const EVENTS_IMG = [
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800&auto=format&fit=crop&q=60",
];

const Dashboard = () => {
    const [events, setEvents] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchEvents = async (query = "") => {
        setLoading(true);
        try {
            // In a real scenario:
            const res = await fetch(
                `http://localhost:5000/events/search?q=${query}`,
            );
            const data = await res.json();
            for (let i = 0; i < data.length; i++) {
                data[i].image = EVENTS_IMG[i % EVENTS_IMG.length];
            }
            console.log(data);
            setEvents(
                data.filter((e) =>
                    e.event_name.toLowerCase().includes(query.toLowerCase()),
                ),
            );
            setLoading(false);
        } catch (err) {
            console.error(err);
            setEvents(MOCK_EVENTS);
            setLoading(false);
        }
    };

    useEffect(() => {
        // Debounce search
        const delayDebounceFn = setTimeout(() => {
            fetchEvents(searchTerm);
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    return (
        <div className="page-wrapper container">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Discover Events</h1>
                    <p className="text-muted">
                        Find and book tickets for top events around you.
                    </p>
                </div>
                <div className="w-full md:w-auto relative">
                    <Search
                        size={20}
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
                        className="form-control"
                        placeholder="Search events..."
                        style={{
                            paddingLeft: "3rem",
                            width: "100%",
                            minWidth: "300px",
                        }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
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
                    <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
                </div>
            ) : events.length === 0 ? (
                <div className="text-center py-12">
                    <h3 className="text-xl text-muted">
                        No events found matching "{searchTerm}"
                    </h3>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {events.map((evt, idx) => (
                        <Link
                            to={`/event/${evt._id}`}
                            key={evt._id}
                            style={{ animationDelay: `${idx * 0.1}s` }}
                            className="animate-fade-in opacity-0"
                        >
                            <div
                                className="glass-card"
                                style={{
                                    overflow: "hidden",
                                    height: "100%",
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                            >
                                <div
                                    style={{
                                        height: "200px",
                                        width: "100%",
                                        overflow: "hidden",
                                    }}
                                >
                                    <img
                                        src={evt.image}
                                        alt={evt.event_name}
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                            transition: "transform 0.5s ease",
                                        }}
                                        onMouseOver={(e) =>
                                            (e.currentTarget.style.transform =
                                                "scale(1.05)")
                                        }
                                        onMouseOut={(e) =>
                                            (e.currentTarget.style.transform =
                                                "scale(1)")
                                        }
                                    />
                                </div>
                                <div
                                    style={{
                                        padding: "1.5rem",
                                        flex: 1,
                                        display: "flex",
                                        flexDirection: "column",
                                    }}
                                >
                                    <h3 className="text-xl font-bold mb-2">
                                        {evt.event_name}
                                    </h3>
                                    <p className="text-primary font-semibold mb-4">
                                        {evt.artist}
                                    </p>

                                    <div className="flex items-center gap-2 mb-2 text-muted">
                                        <Calendar size={16} />
                                        <span style={{ fontSize: "0.9rem" }}>
                                            {new Date(
                                                evt.event_date,
                                            ).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted">
                                        <MapPin size={16} />
                                        <span style={{ fontSize: "0.9rem" }}>
                                            {evt.start_time} - {evt.end_time}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
