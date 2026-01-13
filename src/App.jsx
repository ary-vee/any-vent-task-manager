import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import LoginPage from "./pages/Login";

function App() {
  return (
    <div className="min-vh-100 bg-light">
      <Routes>
        {/* Login page */}
        <Route path="/" element={<LoginPage />} />

        {/* Registration page */}
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
