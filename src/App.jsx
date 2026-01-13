import { Routes, Route } from "react-router-dom";
import './App.css'
import Register from "./pages/Register";
import LoginPage from './pages/Login'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Routes>
         <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<Register/>} />
      </Routes>
    </div>
  );
}

export default App
