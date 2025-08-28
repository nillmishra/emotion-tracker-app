import React from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";

export default function MoodTrendChart({ data }) {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="mood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="stress" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" stopOpacity={0.7} />
              <stop offset="100%" stopColor="#ef4444" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <XAxis dataKey="date" stroke="#737373" />
          <YAxis domain={[0, 10]} stroke="#737373" />
          <Tooltip contentStyle={{ background: "#ffffff", color: "#111827", border: "1px solid #e5e7eb", borderRadius: 12 }} />
          <Area type="monotone" dataKey="mood" stroke="#0ea5e9" fill="url(#mood)" strokeWidth={2} />
          <Area type="monotone" dataKey="stress" stroke="#ef4444" fill="url(#stress)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}