import React, { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/auth.js";
import { api } from "../../../services/apiClient.js";

export default function Callback() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();

  useEffect(() => {
    (async () => {
      const code = params.get("code") || "";
      const res = await api.get(`auth/callback?code=${code}`).json();
      setAuth(res.user, res.token);
      navigate("/dashboard/user");
    })();
  }, []);

  return <div className="pt-28 max-w-6xl mx-auto px-4">Completing sign-in...</div>;
}