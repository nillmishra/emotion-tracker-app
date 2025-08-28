import React, { useState } from "react";
import Card from "../../../components/ui/Card.jsx";
import Input from "../../../components/ui/Input.jsx";
import Button from "../../../components/ui/Button.jsx";
import { useAuthStore } from "../../../store/auth.js";
import { api } from "../../../services/apiClient.js";
import { useNavigate, Link } from "react-router-dom";
import { LogIn } from "lucide-react";

export default function Login() {
  const { setAuth } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("auth/login", { json: { email, password } }).json();
      setAuth(res.user, res.token);
      navigate("/dashboard/user");
    } catch {
      alert("Invalid credentials (mock mode accepts any email/password).");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 pt-28">
      <Card>
        <h2 className="text-xl font-semibold text-zinc-900">Welcome back</h2>
        <p className="text-sm text-zinc-600">Log in to continue</p>
        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <Input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <Button type="submit" className="w-full" disabled={loading}>
            <LogIn size={16} className="mr-2" />
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        <div className="text-sm text-zinc-700 mt-3">
          No account? <Link className="link-underline" to="/auth/register">Sign up</Link>
        </div>
      </Card>
    </div>
  );
}