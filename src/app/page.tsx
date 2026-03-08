import Link from "next/link";
import {
  BarChart3,
  TrendingUp,
  Users,
  Target,
  ArrowRight,
  Zap,
  Shield,
  LineChart,
} from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Análisis Integral",
    description:
      "Evalúa todas las dimensiones de tu marca: reconocimiento, percepción, lealtad y engagement en un solo lugar.",
  },
  {
    icon: TrendingUp,
    title: "Tendencias en Tiempo Real",
    description:
      "Monitorea la evolución de tu marca mes a mes con datos actualizados y visualizaciones interactivas.",
  },
  {
    icon: Users,
    title: "Análisis de Sentimiento",
    description:
      "Comprende cómo se siente tu audiencia respecto a tu marca con análisis de sentimiento avanzado.",
  },
  {
    icon: Target,
    title: "Benchmarking Competitivo",
    description:
      "Compara el rendimiento de tu marca contra tus competidores directos en el mercado.",
  },
  {
    icon: Zap,
    title: "Recomendaciones Accionables",
    description:
      "Recibe sugerencias estratégicas basadas en datos para mejorar el posicionamiento de tu marca.",
  },
  {
    icon: Shield,
    title: "Métricas de Confianza",
    description:
      "Mide la confianza y credibilidad de tu marca con indicadores verificados y transparentes.",
  },
];

const stats = [
  { value: "500+", label: "Marcas analizadas" },
  { value: "12M+", label: "Puntos de datos" },
  { value: "98%", label: "Precisión" },
  { value: "24/7", label: "Monitoreo" },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-empiric-50 via-white to-empiric-100/50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-empiric-100 text-empiric-700 rounded-full text-sm font-medium mb-8">
              <LineChart className="h-4 w-4" />
              Plataforma de Análisis de Marca
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6">
              Analiza tu marca con{" "}
              <span className="gradient-text">datos reales</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Empiric te ayuda a medir, analizar y optimizar el rendimiento de tu
              marca con métricas precisas y recomendaciones accionables basadas
              en datos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-4 bg-empiric-600 text-white rounded-xl hover:bg-empiric-700 transition-all font-semibold text-lg shadow-lg shadow-empiric-600/25 hover:shadow-xl hover:shadow-empiric-600/30 hover:-translate-y-0.5"
              >
                Ver Dashboard
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/analysis"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-700 rounded-xl hover:bg-slate-50 transition-all font-semibold text-lg border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                Analizar una Marca
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-empiric-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-empiric-200 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Todo lo que necesitas para{" "}
              <span className="gradient-text">entender tu marca</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Herramientas potentes y fáciles de usar para obtener insights
              profundos sobre el posicionamiento de tu marca.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl border border-slate-200 hover:border-empiric-200 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-empiric-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-empiric-600 transition-colors">
                  <feature.icon className="h-6 w-6 text-empiric-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-empiric-600 to-empiric-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Comienza a analizar tu marca hoy
          </h2>
          <p className="text-xl text-empiric-100 mb-10">
            Obtén insights accionables y toma decisiones basadas en datos para
            hacer crecer tu marca.
          </p>
          <Link
            href="/analysis"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-empiric-700 rounded-xl hover:bg-empiric-50 transition-all font-semibold text-lg shadow-lg hover:-translate-y-0.5"
          >
            Analizar mi marca
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-6 w-6 text-empiric-400" />
              <span className="text-lg font-bold text-white">Empiric</span>
            </div>
            <p className="text-slate-400 text-sm">
              &copy; 2026 Empiric Brand Analysis. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
