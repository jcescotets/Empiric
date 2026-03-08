"use client";

import { useState } from "react";
import { generateAnalysis } from "@/lib/brand-data";
import type { BrandAnalysis } from "@/lib/brand-data";
import MetricCard from "@/components/MetricCard";
import ScoreGauge from "@/components/ScoreGauge";
import {
  TrendChart,
  SentimentChart,
  CompetitorChart,
} from "@/components/BrandCharts";
import { Search, Lightbulb, Loader2 } from "lucide-react";

export default function AnalysisPage() {
  const [brandName, setBrandName] = useState("");
  const [analysis, setAnalysis] = useState<BrandAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim()) return;

    setIsLoading(true);
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const result = generateAnalysis(brandName.trim());
    setAnalysis(result);
    setIsLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Análisis de Marca
        </h1>
        <p className="text-slate-600">
          Ingresa el nombre de cualquier marca para obtener un análisis completo
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleAnalyze} className="max-w-2xl mx-auto mb-12">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Escribe el nombre de la marca..."
              className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl bg-white text-slate-900 text-lg focus:outline-none focus:ring-2 focus:ring-empiric-500 focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !brandName.trim()}
            className="px-8 py-4 bg-empiric-600 text-white rounded-xl hover:bg-empiric-700 transition-colors font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Analizando...
              </>
            ) : (
              "Analizar"
            )}
          </button>
        </div>
      </form>

      {/* Results */}
      {analysis && (
        <div className="animate-in fade-in duration-500">
          {/* Overall Score */}
          <div className="glass-card rounded-xl p-6 mb-8 flex flex-col sm:flex-row items-center gap-6">
            <ScoreGauge score={analysis.overallScore} size="lg" />
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {analysis.brandName}
              </h2>
              <p className="text-slate-600 mt-1">
                Análisis generado basado en métricas de mercado
              </p>
              <div className="flex flex-wrap gap-3 mt-3">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  Positivo: {analysis.sentiment.positive}%
                </span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                  Neutral: {analysis.sentiment.neutral}%
                </span>
                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                  Negativo: {analysis.sentiment.negative}%
                </span>
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {analysis.metrics.map((metric) => (
              <MetricCard key={metric.name} metric={metric} />
            ))}
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <TrendChart data={analysis.monthlyData} />
            <SentimentChart sentiment={analysis.sentiment} />
          </div>

          <div className="mb-8">
            <CompetitorChart competitors={analysis.competitors} />
          </div>

          {/* Recommendations */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-amber-500" />
              Recomendaciones para {analysis.brandName}
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {analysis.recommendations.map((rec, i) => (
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
      )}

      {/* Empty State */}
      {!analysis && !isLoading && (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-empiric-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="h-10 w-10 text-empiric-400" />
          </div>
          <h3 className="text-xl font-semibold text-slate-700 mb-2">
            Busca una marca para comenzar
          </h3>
          <p className="text-slate-500 max-w-md mx-auto">
            Ingresa el nombre de cualquier marca en el campo de búsqueda para
            generar un análisis completo con métricas, tendencias y
            recomendaciones.
          </p>
        </div>
      )}
    </div>
  );
}
