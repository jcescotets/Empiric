import { NextRequest, NextResponse } from "next/server";
import { generateAnalysis } from "@/lib/brand-data";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { brandName } = body;

  if (!brandName || typeof brandName !== "string") {
    return NextResponse.json(
      { error: "Brand name is required" },
      { status: 400 }
    );
  }

  const analysis = generateAnalysis(brandName.trim());
  return NextResponse.json(analysis);
}

export async function GET() {
  return NextResponse.json({
    message: "Empiric Brand Analysis API",
    version: "1.0.0",
    endpoints: {
      "POST /api/analyze": "Analyze a brand by name",
    },
  });
}
