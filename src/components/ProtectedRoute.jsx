import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Protects routes from being accessed by unauthenticated users.
 * If no user is logged in, redirects to the login page.
 *
 * @param {{ children: JSX.Element }} props - Child component(s) to render if authenticated
 * @returns {JSX.Element}
 */
export default function ProtectedRoute({ children }) {
  /**
   * Get current user from AuthContext
   */
  const { user } = useAuth();

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Render child components if user is logged in
  return children;
}
