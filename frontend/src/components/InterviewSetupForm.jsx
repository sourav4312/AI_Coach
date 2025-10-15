import React, { useState } from "react";

const InterviewSetupForm = ({ setCurrentView }) => {
  const [role, setRole] = useState("");
  const [difficulty, setDifficulty] = useState("easy");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Starting ${difficulty} interview for ${role}`);
    setCurrentView("dashboard");
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-8 shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-center text-indigo-600">
        Setup Interview
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-gray-700 mb-2">Job Role</label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
            placeholder="Frontend Developer"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-2">Difficulty</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          >
            <option>easy</option>
            <option>medium</option>
            <option>hard</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          Start Interview
        </button>
      </form>
    </div>
  );
};

export default InterviewSetupForm;
