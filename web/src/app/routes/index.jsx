import React from "react";
import Button from "../../components/ui/Button.jsx";
import Card from "../../components/ui/Card.jsx";
import { Link } from "react-router-dom";
import { HeartPulse, LineChart, ShieldCheck, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <section className="py-10 md:py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Understand your emotions. Build resilient habits.
          </h1>
          <p className="mt-4 text-zinc-300 text-lg">
            Track your mood, jot quick journals, and share insights with therapists or caregivers — private and offline-ready.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild><Link to="/dashboard/user">Open Dashboard</Link></Button>
            <Button variant="outline" asChild><Link to="/auth/register">Create account</Link></Button>
          </div>
          <div className="mt-8 flex items-center gap-6 text-sm text-zinc-400">
            <div className="flex items-center gap-2"><ShieldCheck size={16}/> End‑to‑end privacy</div>
            <div className="flex items-center gap-2"><Sparkles size={16}/> Offline PWA</div>
          </div>
        </div>

        <Card className="relative overflow-hidden">
          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-black/5 rounded-xl text-black"><HeartPulse className="text-rose-500" /></div>
              <h3 className="font-semibold">Today’s check-in</h3>
            </div>
            <p className="mt-3 text-sm text-zinc-600">
              Log your mood and stress in seconds—even offline. We’ll sync when you’re back.
            </p>
            <div className="mt-6 grid grid-cols-5 gap-2">
              {["😢","🙁","😐","🙂","😊"].map((e,i)=>(
                <button key={i} className="rounded-xl bg-zinc-100 hover:bg-zinc-200 p-4 text-2xl transition">{e}</button>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 text-zinc-700">
              <LineChart size={18} />
              Trends become clear, actionable insights.
            </div>
          </div>
        </Card>
      </section>

      <section className="py-8 grid md:grid-cols-3 gap-6">
        {[
          { title: "Mood insights", desc: "Visualize patterns and correlations.", icon: <LineChart /> },
          { title: "Private journals", desc: "Encrypted entries. Your safe space.", icon: <ShieldCheck /> },
          { title: "Coping tools", desc: "Smart suggestions based on trends.", icon: <Sparkles /> }
        ].map((f) => (
          <Card key={f.title}>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-zinc-100 rounded-lg text-zinc-800">{f.icon}</div>
              <h3 className="font-semibold">{f.title}</h3>
            </div>
            <p className="mt-2 text-sm text-zinc-700">{f.desc}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}