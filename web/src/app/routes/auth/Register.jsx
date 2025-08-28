import React, { useState } from "react";
import Card from "../../../components/ui/Card.jsx";
import Input from "../../../components/ui/Input.jsx";
import Button from "../../../components/ui/Button.jsx";
import { useAuthStore } from "../../../store/auth.js";
import { api } from "../../../services/apiClient.js";
import { useNavigate, Link } from "react-router-dom";
import { UserPlus } from "lucide-react";

export default function Register() {
  const { setAuth } = useAuthStore();
  const [name, setName] = useState("");
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    const res = await api.post("auth/register", { json: { name, email, password, role } }).json();
    setAuth(res.user, res.token);
    navigate("/dashboard/user");
  }

  return (
    <div className="max-w-md mx-auto px-4 pt-28">
      <Card>
        <h2 className="text-xl font-semibold text-zinc-900">Create your account</h2>
        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <Input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input placeholder="Password (min 6 chars)" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <div className="text-sm text-zinc-700">Role</div>
          <div className="grid grid-cols-3 gap-2">
            {["user", "therapist", "caregiver"].map((r) => (
              <button
                type="button"
                key={r}
                onClick={() => setRole(r)}
                className={`rounded-lg px-3 py-2 text-sm border ${role === r ? "bg-black text-white border-white/20" : "bg-white text-zinc-900 border-zinc-200 hover:bg-zinc-50"}`}
              >
                {r}
              </button>
            ))}
          </div>
          <Button type="submit" className="w-full">
            <UserPlus size={16} className="mr-2" /> Create account
          </Button>
        </form>
        <div className="text-sm text-zinc-700 mt-3">
          Already have an account? <Link className="link-underline" to="/auth/login">Log in</Link>
        </div>
      </Card>
    </div>
  );
}