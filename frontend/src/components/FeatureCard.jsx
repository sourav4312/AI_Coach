import React from "react";

const FeatureCard = ({ title, description }) => (
  <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
    <h3 className="text-xl font-semibold text-indigo-600 mb-2">{title}</h3>
    <p className="text-gray-700">{description}</p>
  </div>
);

export default FeatureCard;
