"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import type { BrandAnalysis } from "@/lib/brand-data";

const SENTIMENT_COLORS = ["#22c55e", "#94a3b8", "#ef4444"];

export function TrendChart({ data }: { data: BrandAnalysis["monthlyData"] }) {
  return (
    <div className="glass-card rounded-xl p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">
        Tendencia Mensual
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" domain={[0, 100]} />
          <Tooltip
            contentStyle={{
              background: "rgba(255,255,255,0.95)",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="awareness"
            name="Reconocimiento"
            stroke="#4c6ef5"
            strokeWidth={2}
            dot={{ fill: "#4c6ef5" }}
          />
          <Line
            type="monotone"
            dataKey="perception"
            name="Percepción"
            stroke="#22c55e"
            strokeWidth={2}
            dot={{ fill: "#22c55e" }}
          />
          <Line
            type="monotone"
            dataKey="loyalty"
            name="Lealtad"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ fill: "#f59e0b" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SentimentChart({
  sentiment,
}: {
  sentiment: BrandAnalysis["sentiment"];
}) {
  const data = [
    { name: "Positivo", value: sentiment.positive },
    { name: "Neutral", value: sentiment.neutral },
    { name: "Negativo", value: sentiment.negative },
  ];

  return (
    <div className="glass-card rounded-xl p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">
        Análisis de Sentimiento
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
            label={({ name, value }) => `${name}: ${value}%`}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={SENTIMENT_COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CompetitorChart({
  competitors,
}: {
  competitors: BrandAnalysis["competitors"];
}) {
  return (
    <div className="glass-card rounded-xl p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">
        Benchmarking Competitivo
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={competitors} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" />
          <YAxis dataKey="name" type="category" stroke="#94a3b8" width={100} />
          <Tooltip
            contentStyle={{
              background: "rgba(255,255,255,0.95)",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
            }}
          />
          <Bar dataKey="score" name="Score" fill="#4c6ef5" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
