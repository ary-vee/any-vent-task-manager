import { createContext, useContext, useState } from "react";

/**
 * Authentication Context
 */
const AuthContext = createContext();

/**
 * Hook to access authentication state and methods
 * @returns {{
 *   user: object|null,
 *   register: Function,
 *   login: Function,
 *   logout: Function
 * }}
 */
export function useAuth() {
  return useContext(AuthContext);
}

/**
 * AuthProvider wraps the app and provides authentication state
 * @param {{ children: JSX.Element }} props
 */
export function AuthProvider({ children }) {
  /**
   * Currently logged-in user
   * @type {[Object|null, Function]}
   */
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  /**
   * Registered users stored locally
   * @type {[Array, Function]}
   */
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : [];
  });

  /**
   * Registers a new user
   * @param {{name: string, email: string, password: string}} data
   */
  const register = (data) => {
    const newUser = {
      id: crypto.randomUUID(),
      name: data.name,
      email: data.email,
      username: data.email, // 👈 lock this in
      password: data.password,
    };

    const updatedUsers = [...users, newUser];

    setUsers(updatedUsers);
    setUser(newUser);

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("user", JSON.stringify(newUser));
  };

  /**
   * Logs a user in using email + password
   * @param {string} email
   * @param {string} password
   * @returns {boolean}
   */
  const login = (email, password) => {
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!foundUser) return false;

    setUser(foundUser);
    localStorage.setItem("user", JSON.stringify(foundUser));
    return true;
  };

  /**
   * Logs out the current user
   */
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
