import { Routes, Route } from "react-router-dom";

import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Routes>
        <Route path="/" element={<h1 className="text-3xl text-center mt-10">Event Planner</h1>} />
      </Routes>
    </div>
  );
}

export default App
