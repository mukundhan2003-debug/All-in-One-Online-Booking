import React from "react";
import { useNavigate } from "react-router-dom";


const Login = () => {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        navigate("/dashboard");
    };

    return (
        <div className="login-wrapper">
            <div className="login-container">

                {/* LEFT SIDE */}
                <div className="left-panel">
                    <div className="illustration">
                        🚀
                    </div>
                    <p>
                        You Are Few Minutes Away To Boost <br />
                        Your Skills With <b>YourApp</b>
                    </p>
                </div>

                {/* RIGHT SIDE */}
                <div className="right-panel">
                    <div className="toggle-btns">
                        <button className="active">Sign In</button>
                        <button onClick={() => navigate("/")}>Sign Up</button>
                    </div>

                    <h2>Sign In</h2>

                    <form onSubmit={handleLogin}>
                        <input type="text" placeholder="Username" required />
                        <input type="password" placeholder="Password" required />

                        <p className="forgot">Forgot Password?</p>

                        <button className="login-btn">Sign In →</button>
                    </form>

                    {/* Social Icons */}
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

export default Login;