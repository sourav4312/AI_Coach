// src/components/Navigation.jsx
import React from "react";
import { LogIn, UserPlus, LogOut, User, Zap } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navigation = ({ user, setAuthMode, currentView, setCurrentView, isMenuOpen, setIsMenuOpen }) => {
  const { logout } = useAuth();
  const isLoggedIn = user && !user.isAnonymous;

  return (
    <nav className="p-4 bg-white shadow-md sticky top-0 z-40 border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <button className="flex items-center space-x-2" onClick={() => setCurrentView("landing")}>
          <Zap className="h-6 w-6 text-indigo-600" />
          <span className="text-xl font-extrabold text-gray-900 tracking-tight">
            AI Interview Coach
          </span>
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center space-x-4">
          {isLoggedIn ? (
            <>
              <button
                onClick={() => setCurrentView("dashboard")}
                className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                <User className="w-4 h-4 mr-2" />
                Dashboard
              </button>
              <button
                onClick={logout}
                className="flex items-center px-4 py-2 text-red-600 border border-red-600 rounded-full hover:bg-red-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Log Out
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setAuthMode("login")}
                className="flex items-center px-4 py-2 text-indigo-600 border border-indigo-600 rounded-full hover:bg-indigo-50"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Log In
              </button>
              <button
                onClick={() => setAuthMode("signup")}
                className="flex items-center px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-600 hover:text-indigo-600 p-2 rounded-lg"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden mt-2 border-t border-gray-200 py-2 space-y-2">
          {isLoggedIn ? (
            <>
              <button
                onClick={() => { setCurrentView("dashboard"); setIsMenuOpen(false); }}
                className="w-full text-left p-3 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                Dashboard
              </button>
              <button
                onClick={() => { logout(); setIsMenuOpen(false); }}
                className="w-full text-left p-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => { setAuthMode("login"); setIsMenuOpen(false); }}
                className="w-full text-left p-3 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                Log In
              </button>
              <button
                onClick={() => { setAuthMode("signup"); setIsMenuOpen(false); }}
                className="w-full text-left p-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
