import React from "react";
import Card from "../../../components/ui/Card.jsx";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../services/apiClient.js";
import { HeartHandshake } from "lucide-react";

export default function CaregiverDashboard() {
  const { data } = useQuery({
    queryKey: ["caregiver", "wards"],
    queryFn: async () => {
      const res = await api.get("users/wards").json();
      return res.data;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Caregiver Dashboard</h2>
      </div>

      <Card>
        <div className="flex items-center gap-2">
          <HeartHandshake className="text-rose-600" />
          <h3 className="font-semibold">People you support</h3>
        </div>
        <div className="mt-3 grid md:grid-cols-2 gap-3">
          {(data || []).map((w, i) => (
            <div key={i} className="rounded-xl bg-zinc-50 border border-zinc-200 p-4">
              <div className="font-medium text-zinc-900">{w.name}</div>
              <div className="text-sm text-zinc-700">Last check-in: {w.lastCheckIn}</div>
              <div className="text-sm mt-1">Status: <span className="text-emerald-700">{w.status}</span></div>
            </div>
          ))}
          {!data?.length && <div className="text-sm text-zinc-600">No wards connected.</div>}
        </div>
      </Card>
    </div>
  );
}