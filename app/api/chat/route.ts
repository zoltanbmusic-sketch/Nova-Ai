import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Hiányzik a GEMINI_API_KEY környezeti változó. Add hozzá a Vercel projekt beállításaihoz." }, { status: 500 });

    const body = await request.json();
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const history = messages.slice(-16).map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.text ?? "").slice(0, 12000) }]
    }));

    const last = history.pop();
    if (!last || last.role !== "user") return NextResponse.json({ error: "Küldj egy üzenetet." }, { status: 400 });

    const ai = new GoogleGenAI({ apiKey });
    const chat = ai.chats.create({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      history,
      config: {
        systemInstruction: "A neved NOVA AI. Magyar nyelvű, segítőkész, pontos AI-asszisztens vagy. Alapértelmezetten magyarul válaszolj. Ha valamiben nem vagy biztos, mondd el világosan."
      }
    });
    const result = await chat.sendMessage({ message: last.parts[0].text });
    return NextResponse.json({ text: result.text || "Most nem tudtam választ készíteni." });
  } catch (error) {
    console.error("NOVA API error:", error);
    return NextResponse.json({ error: "Az AI-kapcsolat most nem sikerült. Ellenőrizd az API-kulcsot és a modell elérhetőségét." }, { status: 500 });
  }
}
