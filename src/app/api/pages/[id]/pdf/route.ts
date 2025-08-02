import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import { Page } from "@/models/Page";
import puppeteer from "puppeteer-core";
import { marked } from "marked";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  await dbConnect();
  const page = await Page.findById(params.id).lean();
  if (!page) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const html = `<!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8" />
      <title>${page.title}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; }
        h1,h2,h3 { color: #333; }
      </style>
    </head>
    <body>
      <h1>${page.title}</h1>
      ${marked.parse(page.content)}
    </body>
  </html>`;

  const browser = await puppeteer.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
    headless: "new",
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
  });
  const pageObj = await browser.newPage();
  await pageObj.setContent(html, { waitUntil: "networkidle0" });
  const pdfBuffer = await pageObj.pdf({ format: "A4" });
  await browser.close();

  return new NextResponse(pdfBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=\"${page.slug}.pdf\"`,
    },
  });
}
