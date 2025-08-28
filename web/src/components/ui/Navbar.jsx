import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/auth.js";
import { Brain, LogIn, LogOut, NotebookPen, UserCircle2 } from "lucide-react";
import Button from "./Button.jsx";

const NavItem = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      "px-3 py-2 rounded-md text-sm font-medium transition-all " +
      (isActive ? "bg-white/10 text-white" : "text-zinc-300 hover:text-white hover:bg-white/10")
    }
  >
    {children}
  </NavLink>
);

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-black/95 border-b border-white/10 backdrop-blur supports-[backdrop-filter]:bg-black/80">
      <div className="max-w-7xl mx-auto px-4">
        <div className="py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-white/10 text-white">
              <Brain size={20} />
            </div>
            <span className="font-extrabold tracking-tight">Emotion</span>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/dashboard/user">User</NavItem>
            <NavItem to="/dashboard/therapist">Therapist</NavItem>
            <NavItem to="/dashboard/caregiver">Caregiver</NavItem>
            <NavItem to="/journal"><NotebookPen size={16} className="inline mr-2" />Journal</NavItem>
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <>
                <div className="hidden sm:flex items-center gap-2 text-sm text-zinc-300">
                  <UserCircle2 className="text-white" size={18} />
                  <span className="max-w-[140px] truncate">{user.name}</span>
                </div>
                <Button variant="ghost" onClick={() => { logout(); navigate("/"); }}>
                  <LogOut size={16} className="mr-2" /> Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" asChild>
                  <Link to="/auth/login"><LogIn size={16} className="mr-2" />Login</Link>
                </Button>
                <Button asChild>
                  <Link to="/auth/register">Sign up</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}