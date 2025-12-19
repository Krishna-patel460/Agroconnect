import React, { useEffect, useState } from "react";
import { getAllCrops } from "../api";

export default function Marketplace() {
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const res = await getAllCrops();
        setCrops(res.data);
      } catch (err) {
        console.error("Error fetching crops:", err);
      }
    };
    fetchCrops();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">🌾 Marketplace</h2>
      <ul className="space-y-2">
        {crops.length > 0 ? (
          crops.map((crop) => (
            <li
              key={crop.id}
              className="p-4 border rounded shadow bg-white flex justify-between"
            >
              <span>{crop.name}</span>
              <span className="font-bold text-green-600">₹{crop.price}</span>
            </li>
          ))
        ) : (
          <p>No crops available.</p>
        )}
      </ul>
    </div>
  );
}

