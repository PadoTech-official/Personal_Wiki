import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import { Page } from "@/models/Page";

export async function GET() {
  await dbConnect();
  const pages = await Page.find().lean();
  return NextResponse.json(pages);
}

export async function POST(request: NextRequest) {
  await dbConnect();
  const body = await request.json();
  try {
    // AI summary & embedding
    const { generateSummary, generateEmbedding } = await import("@/lib/ai");
    const summary = await generateSummary(body.content);
    const embedding = await generateEmbedding(body.content);

    const page = await Page.create({ ...body, summary, embedding });
    return NextResponse.json(page, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
