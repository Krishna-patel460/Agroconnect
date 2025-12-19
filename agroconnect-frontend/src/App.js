import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";

import Auth from "./pages/Auth";
import FarmerDashboard from "./pages/FarmerDashboard";
import Marketplace from "./pages/Marketplace";
import KnowledgeHub from "./pages/KnowledgeHub";

function App() {
  const navLinks = [
    { path: "/", label: "Login", end: true },
    { path: "/dashboard", label: "Dashboard" },
    { path: "/marketplace", label: "Marketplace" },
    { path: "/knowledge", label: "Knowledge Hub" },
  ];

  return (
    <Router>
      <div>
        {/* Navbar */}
        <nav className="bg-green-600 p-4 text-white flex justify-between items-center shadow-md flex-wrap">
          <h1 className="font-bold text-xl">🌱Agro-Connect</h1>

          <div className="flex gap-3 mt-2 sm:mt-0">
            {navLinks.map(({ path, label, end }) => (
              <NavLink
                key={path}
                to={path}
                end={end}
                className={({ isActive }) =>
                  `px-3 py-1 rounded-lg transition ${
                    isActive
                      ? "bg-white text-green-600 font-bold"
                      : "bg-green-700 hover:bg-green-500"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Auth />} />
          <Route path="/dashboard" element={<FarmerDashboard />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/knowledge" element={<KnowledgeHub />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;







