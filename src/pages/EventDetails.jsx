import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Calendar, MapPin, Loader, Info, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const MOCK_EVENT = {
    _id: "69df684520ada2e80a072a2b",
    event_name: "EDM Blast",
    description: "Night of electronic dance music.",
    artist: "DJ Nova",
    event_date: "2026-06-01T00:00:00.000Z",
    start_time: "20:00",
    end_time: "23:59",
    seat_count: 20,
    booked_seats: ["S2", "S5"],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80",
};

const EventDetails = () => {
    const { event_id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [event, setEvent] = useState(null);
    const [seats, setSeats] = useState([]);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [booking, setBooking] = useState(false);
    const [bookingSuccess, setBookingSuccess] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        // Fetch Event Details
        console.log({ event_id });
        console.log({ user_id: user.id });
        setTimeout(async () => {
            const res = await fetch(`http://localhost:5000/events/` + event_id);
            const data = await res.json();

            const fetchedEvent = { ...data, _id: event_id };
            setEvent(fetchedEvent);

            // Generate seats based on event details
            const generatedSeats = [];
            for (let i = 1; i <= fetchedEvent.seat_count; i++) {
                const seatId = `S${i}`;
                generatedSeats.push({
                    id: seatId,
                    number: i,
                    status: fetchedEvent.booked_seats.includes(seatId)
                        ? "occupied"
                        : "free",
                });
            }
            setSeats(generatedSeats);
            setLoading(false);
        }, 600);
    }, [event_id]);

    const mockPayment = (amt) => {
        return confirm(
            `MOCK PAYMENT\n=============\nAre you paying Rs. ${amt} ???`,
        );
    };
    const toggleSeat = (seatId) => {
        setError("");
        const seat = seats.find((s) => s.id === seatId);
        if (!seat || seat.status === "occupied") return;

        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter((id) => id !== seatId));
        } else {
            if (selectedSeats.length >= 4) {
                setError("You can select a maximum of 4 seats.");
                return;
            }
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    const handleBookNow = async (amt) => {
        if (!user) {
            navigate("/login");
            return;
        }
        if (!mockPayment(amt)) return;
        setBooking(true);
        try {
            const res = await fetch("http://localhost:5000/bookings/book", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    user_id: user.id,
                    event_id,
                    seats: selectedSeats,
                }),
            });
            const data = await res.json();
            console.log(data);
            setBooking(false);
            if (!data.success) throw new Error("Booking Failed");
            setTimeout(() => {
                setBookingSuccess(true);
            }, 1500);
        } catch (err) {
            setError("Booking failed. Please try again.");
            setBooking(false);
        }
    };

    if (loading) {
        return (
            <div
                className="flex justify-center items-center"
                style={{ height: "80vh" }}
            >
                <Loader
                    className="text-primary"
                    size={40}
                    style={{ animation: "spin 1s linear infinite" }}
                />
            </div>
        );
    }

    if (bookingSuccess) {
        return (
            <div
                className="page-wrapper container flex justify-center items-center"
                style={{ minHeight: "80vh" }}
            >
                <div
                    className="glass-card text-center"
                    style={{ padding: "4rem 2rem", maxWidth: "500px" }}
                >
                    <CheckCircle2
                        size={64}
                        className="text-success mx-auto mb-6"
                    />
                    <h2 className="text-3xl font-bold mb-4">
                        Booking Confirmed!
                    </h2>
                    <p className="text-muted mb-8">
                        You have successfully booked {selectedSeats.length}{" "}
                        seats for {event.event_name}.
                    </p>
                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/tickets")}
                    >
                        View My Tickets
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="page-wrapper container animate-fade-in">
            <div
                className="glass"
                style={{ overflow: "hidden", marginBottom: "2rem" }}
            >
                <div
                    style={{
                        height: "300px",
                        width: "100%",
                        position: "relative",
                    }}
                >
                    <img
                        src={event.image}
                        alt={event.event_name}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            right: 0,
                            padding: "2rem",
                            background:
                                "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                        }}
                    >
                        <h1 className="text-3xl font-bold text-white mb-2">
                            {event.event_name}
                        </h1>
                        <p className="text-white" style={{ opacity: 0.9 }}>
                            By{" "}
                            <span className="font-semibold text-primary">
                                {event.artist}
                            </span>
                        </p>
                    </div>
                </div>
                <div
                    className="grid md:grid-cols-2 gap-8"
                    style={{ padding: "2rem" }}
                >
                    <div>
                        <h3 className="text-xl font-bold mb-4">
                            Event Details
                        </h3>
                        <p
                            className="text-muted mb-6"
                            style={{ lineHeight: "1.6" }}
                        >
                            {event.description}
                        </p>
                        <div className="flex items-center gap-4 text-muted mb-4">
                            <Calendar size={20} className="text-primary" />
                            <span>
                                {new Date(
                                    event.event_date,
                                ).toLocaleDateString()}
                            </span>
                        </div>
                        <div className="flex items-center gap-4 text-muted">
                            <MapPin size={20} className="text-primary" />
                            <span>
                                {event.start_time} - {event.end_time}
                            </span>
                        </div>
                    </div>
                    <div>
                        <div
                            className="glass-card"
                            style={{
                                padding: "1.5rem",
                                background: "var(--bg-color)",
                            }}
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <Info size={20} className="text-primary" />
                                <h4 className="font-bold">Select Your Seats</h4>
                            </div>
                            <div className="flex gap-4 mb-6 text-sm text-muted">
                                <div className="flex items-center gap-2">
                                    <div
                                        style={{
                                            width: 16,
                                            height: 16,
                                            borderRadius: 4,
                                            background: "var(--seat-free)",
                                        }}
                                    ></div>{" "}
                                    Available
                                </div>
                                <div className="flex items-center gap-2">
                                    <div
                                        style={{
                                            width: 16,
                                            height: 16,
                                            borderRadius: 4,
                                            background: "var(--seat-occupied)",
                                        }}
                                    ></div>{" "}
                                    Occupied
                                </div>
                                <div className="flex items-center gap-2">
                                    <div
                                        style={{
                                            width: 16,
                                            height: 16,
                                            borderRadius: 4,
                                            background: "var(--seat-selected)",
                                        }}
                                    ></div>{" "}
                                    Selected
                                </div>
                            </div>

                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(10, 1fr)",
                                    gap: "0.5rem",
                                    marginBottom: "2rem",
                                }}
                            >
                                {seats.map((seat) => {
                                    const isSelected = selectedSeats.includes(
                                        seat.id,
                                    );
                                    let bgColor = "var(--seat-free)";
                                    let cursor = "pointer";
                                    let opacity = 1;

                                    if (seat.status === "occupied") {
                                        bgColor = "var(--seat-occupied)";
                                        cursor = "not-allowed";
                                        opacity = 0.5;
                                    } else if (isSelected) {
                                        bgColor = "var(--seat-selected)";
                                    }

                                    return (
                                        <div
                                            key={seat.id}
                                            onClick={() => toggleSeat(seat.id)}
                                            style={{
                                                aspectRatio: "1",
                                                backgroundColor: bgColor,
                                                borderRadius: "6px",
                                                cursor: cursor,
                                                opacity: opacity,
                                                transition: "all 0.2s ease",
                                                boxShadow: isSelected
                                                    ? "0 0 0 2px var(--bg-color), 0 0 0 4px var(--primary)"
                                                    : "none",
                                            }}
                                            className="hover:opacity-80"
                                            title={`Seat ${seat.number}`}
                                        />
                                    );
                                })}
                            </div>

                            <div
                                style={{
                                    padding: "1rem",
                                    background: "var(--bg-color)",
                                    borderRadius: "12px",
                                    border: "1px solid var(--card-border)",
                                }}
                            >
                                <div className="flex justify-between items-center mb-4">
                                    <span className="font-semibold">
                                        {selectedSeats.length > 0
                                            ? `${selectedSeats.length} Seat(s) Selected`
                                            : "No seats selected"}
                                    </span>
                                    {selectedSeats.length > 0 && (
                                        <span className="font-bold text-xl text-primary">
                                            Rs.{" "}
                                            {selectedSeats.length *
                                                event.ticket_price}
                                        </span>
                                    )}
                                </div>

                                {error && (
                                    <div className="text-danger mb-4 text-sm">
                                        {error}
                                    </div>
                                )}

                                <button
                                    className="btn btn-primary w-full"
                                    style={{ width: "100%" }}
                                    disabled={
                                        selectedSeats.length === 0 || booking
                                    }
                                    onClick={() =>
                                        handleBookNow(
                                            selectedSeats.length *
                                                event.ticket_price,
                                        )
                                    }
                                >
                                    {booking ? (
                                        <Loader
                                            size={20}
                                            className="animate-spin"
                                        />
                                    ) : (
                                        "Book Now"
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
