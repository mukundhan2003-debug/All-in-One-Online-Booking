import React from "react";
import { useNavigate } from "react-router-dom";
 // reuse same theme

const Dashboard = () => {
    const navigate = useNavigate();

    const facilities = [
        { name: "Metro", icon: "🚇", color: "#3b82f6" },
        { name: "Resort", icon: "🏖️", color: "#10b981" },
        { name: "Cab", icon: "🚕", color: "#f59e0b" },
        { name: "Food", icon: "🍔", color: "#ef4444" }
    ];

    return (
        <div className="dashboard-wrapper">

            {/* TOP NAV */}
            <nav className="top-bar">
                <h2>MultiBook Portal</h2>
                <button onClick={() => navigate("/login")} className="logout-btn">
                    Logout
                </button>
            </nav>

            {/* GRID */}
            <div className="booking-grid">
                {facilities.map((item) => (
                    <div
                        key={item.name}
                        className="facility-card"
                        style={{ borderTop: `4px solid ${item.color}` }}
                    >
                        <span className="icon">{item.icon}</span>
                        <h3>{item.name}</h3>
                        <p>Book your {item.name} instantly</p>

                        <button className="book-btn">Book Now →</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;