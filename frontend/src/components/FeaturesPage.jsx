import React from "react";
import FeatureCard from "./FeatureCard";

const FeaturesPage = ({ setCurrentView }) => (
  <section className="py-20 bg-gray-50 text-center">
    <h2 className="text-4xl font-bold text-indigo-600 mb-10">Our Features</h2>
    <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      <FeatureCard title="Mock Interviews" description="Practice with realistic AI simulations." />
      <FeatureCard title="Real-Time Feedback" description="Get instant suggestions to improve." />
      <FeatureCard title="Performance Analytics" description="Track your progress and growth." />
    </div>
    <button
      onClick={() => setCurrentView("landing")}
      className="mt-10 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
    >
      Back to Home
    </button>
  </section>
);

export default FeaturesPage;
