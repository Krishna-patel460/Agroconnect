import React from "react";

function CropCard({ name, price, description }) {
  return (
    <div className="border rounded-xl shadow-md p-4 bg-white">
      <h2 className="text-lg font-bold">{name}</h2>
      <p className="text-gray-600">{description}</p>
      <p className="mt-2 font-semibold text-green-600">₹{price}</p>
    </div>
  );
}

export default CropCard;
