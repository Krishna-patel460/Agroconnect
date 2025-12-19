// src/pages/FarmerDashboard.js
import React from "react";

const FarmerDashboard = () => {
  return (
    <div className="p-6 bg-green-50">
      <h1 className="text-3xl font-bold text-green-700 mb-4">
        Farmer Dashboard
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold text-lg">My Crops</h2>
          <p className="text-gray-600">Track your planted crops</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold text-lg">Marketplace</h2>
          <p className="text-gray-600">Sell and buy agricultural products</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold text-lg">Knowledge Hub</h2>
          <p className="text-gray-600">Learn modern farming techniques</p>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
