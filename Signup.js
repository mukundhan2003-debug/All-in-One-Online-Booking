import React from "react";
import { useNavigate } from "react-router-dom";
 // reuse same CSS

const Signup = () => {
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        alert("Account created successfully!");
        navigate("/login");
    };

    return (
        <div className="login-wrapper">
            <div className="login-container">

                {/* LEFT PANEL */}
                <div className="left-panel">
                    <div className="illustration">✨</div>
                    <p>
                        Start Your Journey With <br />
                        <b>MultiBook Portal</b> Today 🚀
                    </p>
                </div>

                {/* RIGHT PANEL */}
                <div className="right-panel">
                    <div className="toggle-btns">
                        <button onClick={() => navigate("/login")}>Sign In</button>
                        <button className="active">Sign Up</button>
                    </div>

                    <h2>Create Account</h2>

                    <form onSubmit={handleSignup}>
                        <input type="text" placeholder="Full Name" required />
                        <input type="email" placeholder="Email Address" required />
                        <input type="password" placeholder="Create Password" required />

                        <button className="login-btn">Sign Up →</button>
                    </form>

                    <p className="auth-footer">
                        Already have an account?{" "}
                        <span onClick={() => navigate("/login")}>Login</span>
                    </p>

                    {/* Social icons */}
                    <div className="social-icons">
                        <span>G</span>
                        <span>f</span>
                        <span>t</span>
                        <span>⚙</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Signup;