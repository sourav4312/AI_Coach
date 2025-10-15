import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { AuthProvider, useAuth } from "./context/AuthContext";

import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Dashboard from "./components/Dashboard";
import InterviewSetupForm from "./components/InterviewSetupForm";
import FeaturesPage from "./components/FeaturesPage";
import AuthModal from "./components/AuthModal";

const MainApp = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null);
  const [currentView, setCurrentView] = useState("landing");

  const { user, authReady, login, signup, logout } = useAuth();

  const handleAuthClick = (mode) => {
    setAuthMode(mode);
    setIsMenuOpen(false);
  };

  const handleAuth = async (mode, email, password) => {
    const success = mode === "login"
      ? await login(email, password)
      : await signup(email, password);
    if (success) setAuthMode(null);
    return success;
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-4" />
        <p className="text-lg text-gray-600">Preparing the AI Coach...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans bg-white text-gray-800">
      <Navigation
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        handleAuthClick={handleAuthClick}
        user={user}
        handleLogout={logout}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      <main>
        {currentView === "landing" && (
          <Hero handleAuthClick={handleAuthClick} user={user} setCurrentView={setCurrentView} />
        )}
        {currentView === "features" && <FeaturesPage setCurrentView={setCurrentView} />}
        {currentView === "setup" && user && !user.isAnonymous && (
          <InterviewSetupForm setCurrentView={setCurrentView} />
        )}
        {currentView === "dashboard" && user && !user.isAnonymous && (
          <Dashboard user={user} setCurrentView={setCurrentView} />
        )}

        {(currentView === "dashboard" || currentView === "setup") &&
          user &&
          user.isAnonymous && (
            <div className="max-w-xl mx-auto p-8 text-center mt-12">
              <p className="text-xl font-semibold text-red-600 mb-4">Access Denied</p>
              <p className="text-gray-700">
                You must sign up or log in to access the full dashboard and interview features.
              </p>
              <button
                onClick={() => handleAuthClick("login")}
                className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Log In / Sign Up Now
              </button>
            </div>
          )}
      </main>

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSubmitAuth={handleAuth}
        onSwitchMode={handleAuthClick}
      />
    </div>
  );
};

const App = () => (
  <AuthProvider>
    <MainApp />
  </AuthProvider>
);

export default App;
