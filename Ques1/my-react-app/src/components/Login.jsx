import { useState } from "react";
import "./Login.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [token, setToken] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        setIsError(false);

        try {
            const response = await fetch(
                "https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/login",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            setToken(data.token);
            setMessage("Login successful!");
        } catch (err) {
            setIsError(true);
            setMessage(err.message);
            setToken(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <h2>User Login</h2>

            <form className="login-form" onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    required
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>

            {message && (
                <p className={`message ${isError ? "error" : "success"}`}>
                    {message}
                </p>
            )}

            {token && (
                <div className="token-box">
                    <strong>Auth Token:</strong>
                    <p>{token}</p>
                </div>
            )}
        </div>
    );
};

export default Login;
