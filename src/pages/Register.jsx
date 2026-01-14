import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

/**
 * Registration page for creating a new user account
 * @returns {JSX.Element}
 */
export default function Register() {
  /**
   * Authentication context
   */
  const { register } = useAuth();

  /**
   * React Router navigation
   */
  const navigate = useNavigate();

  /**
   * Registration form state
   * @type {[{name: string, email: string, password: string}, Function]}
   */
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  /**
   * Handles registration form submission
   * @param {React.FormEvent} e
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("All fields are required");
      return;
    }

    /**
     * Register the user
     */
    register(form);

    /**
     * Redirect to dashboard after successful registration
     */
    navigate("/dashboard");
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow"
        style={{ maxWidth: "400px", width: "100%" }}
      >
        <h2 className="text-center mb-4">ANY-VENT Register</h2>

        <div className="mb-3">
          <input
            type="text"
            placeholder="Name"
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="email"
            placeholder="Email"
            className="form-control"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>

        <div className="mb-4">
          <input
            type="password"
            placeholder="Password"
            className="form-control"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </div>

        <button type="submit" className="btn btn-success w-100 w-md-auto">
          Register
        </button>
      </form>
    </div>
  );
}
