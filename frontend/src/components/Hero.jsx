// src/components/Hero.jsx
import React from "react";
import { ArrowRight } from "lucide-react";

const Hero = ({ setAuthMode, user }) => {
  const isLoggedIn = user && !user.isAnonymous;

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-64px)] flex items-center justify-center p-4 md:p-8">
      <div className="max-w-4xl mx-auto text-center py-16">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900">
          {isLoggedIn ? "Welcome Back!" : "Master Your Next Interview with"}
          <span className="block text-indigo-600 mt-2">AI-Powered Feedback.</span>
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          {isLoggedIn 
            ? `You are logged in as ${user.email || user.uid}. Ready to resume your practice?`
            : "Practice dynamic interviews tailored to your job description, receive instant critiques, and perfect your answers before the big day."
          }
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          {isLoggedIn ? (
            <button className="inline-flex items-center justify-center px-8 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 shadow-xl">
              <ArrowRight className="w-4 h-4 mr-2" />
              Continue Practice
            </button>
          ) : (
            <button
              onClick={() => setAuthMode("signup")}
              className="inline-flex items-center justify-center px-8 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 shadow-xl"
            >
              Start Your Free Trial
            </button>
          )}
          <button className="inline-flex items-center justify-center px-8 py-3 border border-indigo-600 text-indigo-600 rounded-full hover:bg-indigo-50">
            Explore Features
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
