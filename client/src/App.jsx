import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const location = useLocation();

  const authPages = ["/login", "/register"];
  const fullWidthPages = ["/", "/login", "/register", "/dashboard"];


  const isAuthPage = authPages.includes(location.pathname);
  const isFullWidthPage = fullWidthPages.includes(location.pathname);

  return (
    <div className="w-full min-h-screen">

        <nav className="fixed top-0 left-0 w-full z-50 bg-white/20 backdrop-blur-xl border-b border-white/30 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center text-black">
            <Link to="/" className="font-bold text-xl drop-shadow">Dashflow</Link>
            <div className="flex gap-4 text-black font-medium drop-shadow">
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </div>
          </div>
        </nav>

      <main className={`${isFullWidthPage ? "w-full p-0" : "max-w-5xl mx-auto p-4"}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
          />
        </Routes>
      </main>
    </div>
  );
}
