export interface BrandMetric {
  name: string;
  score: number;
  change: number;
  description: string;
}

export interface BrandAnalysis {
  brandName: string;
  overallScore: number;
  metrics: BrandMetric[];
  sentiment: { positive: number; neutral: number; negative: number };
  monthlyData: { month: string; awareness: number; perception: number; loyalty: number }[];
  competitors: { name: string; score: number }[];
  recommendations: string[];
}

export const sampleBrands: BrandAnalysis[] = [
  {
    brandName: "TechNova",
    overallScore: 78,
    metrics: [
      { name: "Reconocimiento", score: 82, change: 5.2, description: "Nivel de conocimiento de la marca en el mercado objetivo" },
      { name: "Percepción", score: 75, change: 3.1, description: "Cómo percibe el público la calidad y valores de la marca" },
      { name: "Lealtad", score: 68, change: -1.4, description: "Retención y fidelidad de los clientes actuales" },
      { name: "Engagement", score: 85, change: 8.7, description: "Interacción y participación del público con la marca" },
      { name: "Alcance Digital", score: 79, change: 4.5, description: "Presencia y visibilidad en canales digitales" },
      { name: "NPS", score: 72, change: 2.3, description: "Net Promoter Score - disposición a recomendar" },
    ],
    sentiment: { positive: 62, neutral: 25, negative: 13 },
    monthlyData: [
      { month: "Sep", awareness: 65, perception: 68, loyalty: 60 },
      { month: "Oct", awareness: 68, perception: 70, loyalty: 62 },
      { month: "Nov", awareness: 72, perception: 71, loyalty: 64 },
      { month: "Dic", awareness: 75, perception: 73, loyalty: 65 },
      { month: "Ene", awareness: 78, perception: 74, loyalty: 67 },
      { month: "Feb", awareness: 82, perception: 75, loyalty: 68 },
    ],
    competitors: [
      { name: "TechNova", score: 78 },
      { name: "ByteForge", score: 72 },
      { name: "DataSphere", score: 69 },
      { name: "CloudPeak", score: 65 },
    ],
    recommendations: [
      "Incrementar programas de lealtad para mejorar la retención de clientes",
      "Mantener la estrategia de engagement que muestra un crecimiento del 8.7%",
      "Desarrollar campañas de contenido para fortalecer la percepción de marca",
      "Explorar partnerships estratégicos para ampliar el alcance digital",
    ],
  },
  {
    brandName: "EcoVerde",
    overallScore: 84,
    metrics: [
      { name: "Reconocimiento", score: 88, change: 7.1, description: "Nivel de conocimiento de la marca en el mercado objetivo" },
      { name: "Percepción", score: 90, change: 4.5, description: "Cómo percibe el público la calidad y valores de la marca" },
      { name: "Lealtad", score: 82, change: 2.8, description: "Retención y fidelidad de los clientes actuales" },
      { name: "Engagement", score: 79, change: 6.3, description: "Interacción y participación del público con la marca" },
      { name: "Alcance Digital", score: 76, change: 3.9, description: "Presencia y visibilidad en canales digitales" },
      { name: "NPS", score: 87, change: 5.1, description: "Net Promoter Score - disposición a recomendar" },
    ],
    sentiment: { positive: 74, neutral: 18, negative: 8 },
    monthlyData: [
      { month: "Sep", awareness: 75, perception: 82, loyalty: 76 },
      { month: "Oct", awareness: 78, perception: 84, loyalty: 78 },
      { month: "Nov", awareness: 80, perception: 86, loyalty: 79 },
      { month: "Dic", awareness: 83, perception: 87, loyalty: 80 },
      { month: "Ene", awareness: 85, perception: 89, loyalty: 81 },
      { month: "Feb", awareness: 88, perception: 90, loyalty: 82 },
    ],
    competitors: [
      { name: "EcoVerde", score: 84 },
      { name: "GreenLife", score: 78 },
      { name: "NaturaPure", score: 73 },
      { name: "BioCraft", score: 70 },
    ],
    recommendations: [
      "Capitalizar la excelente percepción de marca con expansión de línea de productos",
      "Invertir en alcance digital para cerrar la brecha con otras métricas fuertes",
      "Lanzar programa de embajadores de marca aprovechando el alto NPS",
      "Desarrollar contenido educativo sobre sostenibilidad para mantener el liderazgo",
    ],
  },
];

export function generateAnalysis(brandName: string): BrandAnalysis {
  const hash = brandName.split("").reduce((a, b) => a + b.charCodeAt(0), 0);
  const base = (hash % 30) + 55;

  const metrics: BrandMetric[] = [
    { name: "Reconocimiento", score: Math.min(100, base + (hash % 20)), change: ((hash % 15) - 5) / 1, description: "Nivel de conocimiento de la marca" },
    { name: "Percepción", score: Math.min(100, base + ((hash * 3) % 18)), change: ((hash % 12) - 3) / 1, description: "Percepción pública de la marca" },
    { name: "Lealtad", score: Math.min(100, base + ((hash * 7) % 15)), change: ((hash % 10) - 4) / 1, description: "Fidelidad de los clientes" },
    { name: "Engagement", score: Math.min(100, base + ((hash * 11) % 22)), change: ((hash % 18) - 6) / 1, description: "Interacción con la marca" },
    { name: "Alcance Digital", score: Math.min(100, base + ((hash * 13) % 19)), change: ((hash % 14) - 4) / 1, description: "Presencia digital" },
    { name: "NPS", score: Math.min(100, base + ((hash * 17) % 16)), change: ((hash % 11) - 3) / 1, description: "Net Promoter Score" },
  ];

  const overallScore = Math.round(metrics.reduce((s, m) => s + m.score, 0) / metrics.length);
  const pos = 40 + (hash % 35);
  const neg = 5 + (hash % 15);

  const months = ["Sep", "Oct", "Nov", "Dic", "Ene", "Feb"];

  return {
    brandName,
    overallScore,
    metrics,
    sentiment: { positive: pos, neutral: 100 - pos - neg, negative: neg },
    monthlyData: months.map((month, i) => ({
      month,
      awareness: Math.min(100, base + i * 3 + (hash % 5)),
      perception: Math.min(100, base + i * 2 + ((hash * 3) % 7)),
      loyalty: Math.min(100, base + i * 2 + ((hash * 7) % 5)),
    })),
    competitors: [
      { name: brandName, score: overallScore },
      { name: "Competidor A", score: Math.max(40, overallScore - 5 - (hash % 10)) },
      { name: "Competidor B", score: Math.max(40, overallScore - 10 - (hash % 8)) },
      { name: "Competidor C", score: Math.max(40, overallScore - 15 - (hash % 6)) },
    ],
    recommendations: [
      `Fortalecer la presencia digital de ${brandName} en redes sociales clave`,
      "Implementar un programa de fidelización para mejorar la retención",
      "Desarrollar campañas de contenido alineadas con los valores de marca",
      "Monitorear y responder al sentiment negativo en tiempo real",
    ],
  };
}
