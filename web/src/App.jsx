import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import Navbar from "./components/ui/Navbar.jsx";

export default function App() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Navbar />
      <main key={pathname} className="flex-1 pt-20 pb-12">
        <Outlet />
      </main>
      <footer className="py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 text-sm text-zinc-400 flex items-center justify-between">
          <span>© {new Date().getFullYear()} Emotion App</span>
          <div className="flex gap-4">
            <Link to="/journal" className="hover:text-white link-underline">Journal</Link>
            <a href="#" className="hover:text-white link-underline">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}