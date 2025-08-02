import { openai } from "@/lib/openai";

export async function generateSummary(content: string): Promise<string | null> {
  if (!openai) return null;
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      temperature: 0.7,
      messages: [
        {
          role: "system",
          content: "Summarize the user's markdown page in 2-3 concise sentences.",
        },
        { role: "user", content },
      ],
    });
    return response.choices[0].message.content?.trim() || null;
  } catch (e) {
    console.error("OpenAI summary error", e);
    return null;
  }
}

export async function generateEmbedding(text: string): Promise<number[] | null> {
  if (!openai) return null;
  try {
    const resp = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: text,
    });
    return resp.data[0].embedding;
  } catch (e) {
    console.error("OpenAI embed error", e);
    return null;
  }
}
