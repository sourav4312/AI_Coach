// src/components/Dashboard.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useAuth();
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">Welcome, {user.displayName || user.email || "Anonymous"}!</h1>
      <p className="text-gray-700 mb-6">Your UID: <span className="font-mono text-indigo-600">{user.uid}</span></p>
      <button onClick={logout} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
