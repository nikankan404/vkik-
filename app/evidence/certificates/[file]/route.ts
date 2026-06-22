import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

const allowedFiles = new Set([
  "nhsa_premium_brand_award_2026.pdf",
  "elsra_food_innovation_award_2026.pdf",
  "nsl_best_alternative_health_product_2026.pdf",
  "wfsa_most_promising_nutritional_supplement_2026.pdf",
]);

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ file: string }> },
) {
  const { file } = await context.params;

  if (!allowedFiles.has(file)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const filePath = path.join(process.cwd(), "assets", "certificates", file);
  const data = await readFile(filePath);

  return new NextResponse(new Uint8Array(data), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${file}"`,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
