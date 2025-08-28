import React, { useState } from "react";
import Button from "../../components/ui/Button.jsx";
import { api } from "../../services/apiClient.js";
import { useQueryClient } from "@tanstack/react-query";

const emojis = [
  { e: "😢", v: 2 },
  { e: "🙁", v: 4 },
  { e: "😐", v: 6 },
  { e: "🙂", v: 8 },
  { e: "😊", v: 10 }
];

export default function MoodQuickLog() {
  const [selected, setSelected] = useState(null);
  const client = useQueryClient();

  async function save() {
    if (!selected) return;
    await api.post("moods", { json: { level: selected, stress: Math.max(0, 10 - selected) } }).json();
    client.invalidateQueries({ queryKey: ["moods", "recent"] });
    setSelected(null);
  }

  return (
    <div>
      <div className="grid grid-cols-5 gap-2">
        {emojis.map((m) => (
          <button
            key={m.v}
            className={`rounded-xl p-3 text-2xl transition ${selected === m.v ? "bg-brand text-white" : "bg-white/5 hover:bg-white/10"}`}
            onClick={() => setSelected(m.v)}
          >
            {m.e}
          </button>
        ))}
      </div>
      <Button className="mt-3 w-full" onClick={save} disabled={!selected}>Save</Button>
    </div>
  );
}