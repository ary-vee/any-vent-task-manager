import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

/**
 * Login page for authenticating users
 * @returns {JSX.Element}
 */
export default function Login() {
  /**
   * Authentication functions
   */
  const { login } = useAuth();

  /**
   * React Router navigation
   */
  const navigate = useNavigate();

  /**
   * Username entered by the user
   * @type {[string, Function]}
   */
  const [username, setUsername] = useState("");

  /**
   * Password entered by the user
   * @type {[string, Function]}
   */
  const [password, setPassword] = useState("");

  /**
   * Handles form submission
   * @param {React.FormEvent} e
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    const success = login(username, password);

    if (!success) {
      alert("Invalid username or password");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow"
        style={{ maxWidth: "400px", width: "100%" }}
      >
        <h2 className="text-center mb-4">ANY-VENT Login</h2>

        <div className="mb-3">
          <input
            type="text"
            placeholder="Username"
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <input
            type="password"
            placeholder="Password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>
    </div>
  );
}
