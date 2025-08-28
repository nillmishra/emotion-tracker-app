import React from "react";
import Card from "../../../components/ui/Card.jsx";
import Button from "../../../components/ui/Button.jsx";
import MoodTrendChart from "../../../components/charts/MoodTrendChart.jsx";
import { useAuthStore } from "../../../store/auth.js";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../services/apiClient.js";
import { Smile, Frown, Loader2 } from "lucide-react";
import MoodQuickLog from "../../../features/mood/MoodQuickLog.jsx";
import { Link } from "react-router-dom";

export default function UserDashboard() {
  const { user } = useAuthStore();

  const { data, isLoading } = useQuery({
    queryKey: ["moods", "recent"],
    queryFn: async () => {
      const res = await api.get("moods/recent").json();
      return res.data;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Welcome{user ? `, ${user.name.split(" ")[0]}` : ""} 👋</h2>
          <p className="text-zinc-400 text-sm">Small check-ins make big differences.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild><Link to="/journal">Open Journal</Link></Button>
          <Button variant="outline" asChild><Link to="/dashboard/therapist">Share with Therapist</Link></Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Mood & Stress (last 14 days)</h3>
            {isLoading && <Loader2 className="animate-spin text-zinc-500" size={18} />}
          </div>
          <div className="mt-4">
            <MoodTrendChart data={data || []} />
          </div>
        </Card>
        <Card>
          <h3 className="font-semibold">Quick Check-in</h3>
          <p className="text-sm text-zinc-600 mt-1">Tap an emoji and log your mood instantly.</p>
          <div className="mt-4">
            <MoodQuickLog />
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center gap-2">
            <Smile className="text-emerald-500" />
            <h4 className="font-semibold">What’s working</h4>
          </div>
          <ul className="mt-3 text-sm text-zinc-700 list-disc pl-5 space-y-1">
            <li>Morning walks correlated with higher mood.</li>
            <li>Reduced screen-time after 9pm improved sleep.</li>
          </ul>
        </Card>
        <Card>
          <div className="flex items-center gap-2">
            <Frown className="text-rose-500" />
            <h4 className="font-semibold">Watch-outs</h4>
          </div>
          <ul className="mt-3 text-sm text-zinc-700 list-disc pl-5 space-y-1">
            <li>Stress spikes on Mon/Tue afternoons.</li>
            <li>Low mood after skipping meals.</li>
          </ul>
        </Card>
        <Card>
          <h4 className="font-semibold">Suggested coping</h4>
          <ul className="mt-3 text-sm text-zinc-700 list-disc pl-5 space-y-1">
            <li>5-min breathing exercise at 2pm.</li>
            <li>Journaling prompt: “What’s one win today?”</li>
            <li>Hydration reminder every 2 hours.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}