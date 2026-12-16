import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { askNutritionAssistant } from "@/lib/ai-assistant";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const db = await getDb();
    await ensureSeeded(db);

    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId");
    if (!sessionId) {
      return NextResponse.json({ messages: [] });
    }

    const messages = await db.all(
      "SELECT id, role, content, language, provider, created_at FROM chat_messages WHERE session_id = ? ORDER BY created_at ASC LIMIT 40",
      [sessionId]
    );
    return NextResponse.json({ messages });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load chat history" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      sessionId?: string;
      message?: string;
      language?: "bn" | "en";
    };

    const question = body.message?.trim();
    if (!question) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const sessionId = body.sessionId || `sess-${Date.now()}`;
    const db = await getDb();
    await ensureSeeded(db);

    const prior = await db.all<{ role: "user" | "assistant"; content: string }>(
      "SELECT role, content FROM chat_messages WHERE session_id = ? ORDER BY created_at DESC LIMIT 6",
      [sessionId]
    );

    const aiRes = await askNutritionAssistant(question, body.language, prior.reverse());

    const nowUser = new Date().toISOString();
    const nowBot = new Date(Date.now() + 5).toISOString();

    await db.run(
      `INSERT INTO chat_messages (id, session_id, role, content, language, provider, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        `msg-u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sessionId,
        "user",
        question,
        aiRes.language,
        null,
        nowUser,
      ]
    );

    await db.run(
      `INSERT INTO chat_messages (id, session_id, role, content, language, provider, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        `msg-a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sessionId,
        "assistant",
        aiRes.reply,
        aiRes.language,
        aiRes.provider,
        nowBot,
      ]
    );

    return NextResponse.json({
      sessionId,
      reply: aiRes.reply,
      provider: aiRes.provider,
      language: aiRes.language,
      references: aiRes.references,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Assistant unavailable" },
      { status: 500 }
    );
  }
}
