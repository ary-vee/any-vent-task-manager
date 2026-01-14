import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import { EventProvider } from "./context/EventContext";

/**
 * Root React application entry point
 * This file bootstraps:
 * - React Strict Mode
 * - Authentication context
 * - Event management context
 * - React Router
 * - The main App component
 */

/**
 * Root DOM node
 * @type {HTMLElement}
 */
const rootElement = document.getElementById("root");

/**
 * React root instance
 */
const root = createRoot(rootElement);

/**
 * Render the full application tree
 * wrapped with all global providers
 */
root.render(
  <StrictMode>
    <AuthProvider>
      <EventProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </EventProvider>
    </AuthProvider>
  </StrictMode>
);
