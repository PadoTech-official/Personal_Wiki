import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import { Page } from "@/models/Page";
import { generateEmbedding } from "@/lib/ai";

function cosineSimilarity(a: number[], b: number[]) {
  const dot = a.reduce((sum, v, i) => sum + v * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, v) => sum + v * v, 0));
  const magB = Math.sqrt(b.reduce((sum, v) => sum + v * v, 0));
  return dot / (magA * magB);
}

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q") || "";
  if (!query) return NextResponse.json([]);

  await dbConnect();
  const queryEmbed = await generateEmbedding(query);
  if (!queryEmbed) return NextResponse.json([]);

  const pages = await Page.find({ embedding: { $exists: true } }).lean();
  const scored = pages.map((p: any) => ({
    ...p,
    score: cosineSimilarity(queryEmbed, p.embedding as number[]),
  }));
  scored.sort((a, b) => b.score - a.score);
  return NextResponse.json(scored.slice(0, 10));
}
