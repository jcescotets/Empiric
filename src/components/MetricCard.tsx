import { TrendingUp, TrendingDown } from "lucide-react";
import type { BrandMetric } from "@/lib/brand-data";

export default function MetricCard({ metric }: { metric: BrandMetric }) {
  const isPositive = metric.change >= 0;

  return (
    <div className="glass-card rounded-xl p-5 hover:shadow-xl transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-sm font-medium text-slate-500">{metric.name}</h3>
        <div
          className={`flex items-center gap-1 text-sm font-medium ${
            isPositive ? "text-green-600" : "text-red-500"
          }`}
        >
          {isPositive ? (
            <TrendingUp className="h-4 w-4" />
          ) : (
            <TrendingDown className="h-4 w-4" />
          )}
          {isPositive ? "+" : ""}
          {metric.change}%
        </div>
      </div>
      <div className="text-3xl font-bold text-slate-900 mb-2">
        {metric.score}
        <span className="text-lg text-slate-400">/100</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-700 ${
            metric.score >= 80
              ? "bg-green-500"
              : metric.score >= 60
              ? "bg-amber-500"
              : "bg-red-500"
          }`}
          style={{ width: `${metric.score}%` }}
        />
      </div>
      <p className="text-xs text-slate-400 mt-2">{metric.description}</p>
    </div>
  );
}
