import React from "react";
import Card from "../../../components/ui/Card.jsx";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../services/apiClient.js";
import { Users, Shield } from "lucide-react";

export default function TherapistDashboard() {
  const { data } = useQuery({
    queryKey: ["therapist", "patients"],
    queryFn: async () => {
      const res = await api.get("users/patients").json();
      return res.data;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Therapist Dashboard</h2>
        <div className="text-xs text-zinc-400 flex items-center gap-2">
          <Shield size={14} className="text-white" /> Patient data anonymized in aggregates
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center gap-2">
            <Users className="text-zinc-800" />
            <h3 className="font-semibold">Patients overview</h3>
          </div>
          <div className="mt-3 space-y-3">
            {(data || []).map((p, i) => (
              <div key={i} className="flex items-center justify-between bg-zinc-50 rounded-xl p-3 border border-zinc-200">
                <div className="font-medium text-zinc-900">{p.name}</div>
                <div className="text-sm text-zinc-700">Mood: {p.mood}/10 • Stress: {p.stress}/10</div>
              </div>
            ))}
            {!data?.length && <div className="text-sm text-zinc-600">No patients yet.</div>}
          </div>
        </Card>
        <Card>
          <h3 className="font-semibold">Recent alerts</h3>
          <ul className="mt-3 text-sm text-zinc-700 list-disc pl-5 space-y-2">
            <li>Weekly summary sent to 8 patients.</li>
            <li>High stress alert triggered for 2 patients.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}