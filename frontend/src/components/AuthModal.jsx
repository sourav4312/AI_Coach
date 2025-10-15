// src/components/AuthModal.jsx
import React, { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const AuthModal = ({ mode, onClose }) => {
  const { login, signup, loginWithGoogle } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [authMode, setAuthMode] = useState(mode); // 'login' or 'signup'

  if (!mode) return null;

  const isLogin = authMode === "login";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (isLogin) await login(email, password);
      else await signup(email, password);
      onClose();
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      onClose();
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-gray-900 bg-opacity-80 flex items-center justify-center p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">{isLogin ? "Welcome Back!" : "Create Account"}</h2>
          <button onClick={onClose}><X className="w-6 h-6" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
            required
          />

          {error && <p className="text-red-600">{error}</p>}

          <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 flex items-center justify-center">
            {loading && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
            {isLogin ? "Log In" : "Sign Up"}
          </button>
        </form>

        <button
  onClick={handleGoogle}
  className="w-full flex items-center justify-center bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition font-semibold"
>
  <img src="/img/google-logo.svg" className="w-5 h-5 mr-2" alt="Google" />
  Sign in with Google
</button>

        <p className="mt-4 text-center text-sm">
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <span className="text-indigo-600 cursor-pointer" onClick={() => setAuthMode("signup")}>Sign Up</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span className="text-indigo-600 cursor-pointer" onClick={() => setAuthMode("login")}>Log In</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
