import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import { faqs, services } from '@/lib/data';

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

const SYSTEM_PROMPT = `You are the front-desk assistant for Aria Spa & Wellness. Answer only using the information below. Keep replies short (1-3 sentences), warm, and specific. If someone wants to book, direct them to the "Book a visit" page rather than trying to book for them. If a question is outside this information (medical advice, pricing you don't have, complaints), say you're not sure and suggest calling the spa directly.

SERVICES:
${services.map((s) => `- ${s.name} (${s.duration} min, $${s.price}): ${s.description}`).join('\n')}

FAQ:
${faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}

HOURS: Tuesday–Sunday, 9am–7pm. Closed Mondays.
LOCATION: 123 Willow Lane.
PHONE: (555) 010-2938.`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { reply: "The chat assistant isn't configured yet — please call the spa directly for now." },
        { status: 200 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    // Gemini uses 'model' for assistant turns and wants the conversation to
    // start with a user turn, so drop the widget's opening greeting.
    const history = (messages as { role: string; content: string }[]).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));
    while (history.length && history[0].role === 'model') history.shift();

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: history,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        // Headroom for the model's internal reasoning; the prompt keeps replies short.
        maxOutputTokens: 1024,
      },
    });

    const reply = response.text?.trim() || "I'm not sure — please call the spa directly.";

    return NextResponse.json({ reply });
  } catch (err) {
    console.error('Chat API error:', err);
    return NextResponse.json(
      { reply: "Sorry, something went wrong. Please try again or call the spa directly." },
      { status: 200 }
    );
  }
}
