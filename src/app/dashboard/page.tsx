"use client";

import { useState } from "react";
import { sampleBrands } from "@/lib/brand-data";
import type { BrandAnalysis } from "@/lib/brand-data";
import MetricCard from "@/components/MetricCard";
import ScoreGauge from "@/components/ScoreGauge";
import {
  TrendChart,
  SentimentChart,
  CompetitorChart,
} from "@/components/BrandCharts";
import { Lightbulb } from "lucide-react";

export default function DashboardPage() {
  const [selectedBrand, setSelectedBrand] = useState<BrandAnalysis>(
    sampleBrands[0]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">
            Análisis completo de marca en tiempo real
          </p>
        </div>
        <select
          value={selectedBrand.brandName}
          onChange={(e) => {
            const brand = sampleBrands.find(
              (b) => b.brandName === e.target.value
            );
            if (brand) setSelectedBrand(brand);
          }}
          className="px-4 py-2 border border-slate-200 rounded-lg bg-white text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-empiric-500"
        >
          {sampleBrands.map((b) => (
            <option key={b.brandName} value={b.brandName}>
              {b.brandName}
            </option>
          ))}
        </select>
      </div>

      {/* Overall Score + Brand Name */}
      <div className="glass-card rounded-xl p-6 mb-8 flex flex-col sm:flex-row items-center gap-6">
        <ScoreGauge score={selectedBrand.overallScore} size="lg" />
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {selectedBrand.brandName}
          </h2>
          <p className="text-slate-600 mt-1">
            Score general de la marca basado en 6 métricas clave
          </p>
          <div className="flex gap-4 mt-3">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              Sentimiento positivo: {selectedBrand.sentiment.positive}%
            </span>
            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
              Sentimiento negativo: {selectedBrand.sentiment.negative}%
            </span>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {selectedBrand.metrics.map((metric) => (
          <MetricCard key={metric.name} metric={metric} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <TrendChart data={selectedBrand.monthlyData} />
        <SentimentChart sentiment={selectedBrand.sentiment} />
      </div>

      <div className="mb-8">
        <CompetitorChart competitors={selectedBrand.competitors} />
      </div>

      {/* Recommendations */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-amber-500" />
          Recomendaciones Estratégicas
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {selectedBrand.recommendations.map((rec, i) => (
            <div
              key={i}
              className="flex gap-3 p-4 bg-empiric-50 rounded-lg border border-empiric-100"
            >
              <span className="flex-shrink-0 w-6 h-6 bg-empiric-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                {i + 1}
              </span>
              <p className="text-sm text-slate-700">{rec}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
