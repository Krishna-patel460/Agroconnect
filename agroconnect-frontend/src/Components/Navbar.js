import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-green-600 text-white p-4 flex flex-wrap justify-between items-center shadow-md">
      {/* Left: project name */}
      <h1 className="font-bold text-xl">Agroconnect</h1>

      {/* Right: pages */}
      <div className="flex space-x-6 mt-2 sm:mt-0">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/marketplace" className="hover:underline">Marketplace</Link>
        <Link to="/knowledge" className="hover:underline">Knowledge Hub</Link>
      </div>
    </nav>
  );
}




