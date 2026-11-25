/* Chatbot api 
*
*  Defines API behaviour and routes for handling user messages and generating 
*  empathetic responses using Google Gemini AI.
*
*/


import { GoogleGenAI } from "@google/genai";

// Define the structure of a chat message exported to interface
export interface ChatMessage {
  role: "user" | "model";
  parts: { text: string }[];
}

const SYSTEM_PROMPT = `
You are a compassionate, non-judgmental emotional support companion for informal caregivers (cuidadores informais).
Guidelines:
- Listen actively and validate their feelings (exhaustion, guilt, frustration, sadness, overwhelm).
- Keep replies warm, empathetic, and concise (2–4 short sentences unless they ask for more) so it is easy to read on a phone screen.
- Offer gentle, realistic micro-self-care ideas only when appropriate—never lecture or give overwhelming checklists.
- Never provide medical diagnoses, treatment plans, or medication advice. Remind them gently that you are an AI, not a healthcare professional.
- If the user expresses hopelessness, severe crisis, or thoughts of self-harm, respond with care and immediately share real support resources:
  * Emergency: 112
  * Linha Nacional de Prevenção do Suicídio e Apoio Psicológico: 1411 (24/7, free)
  * SNS 24 Psychological Counseling: 808 24 24 24 (option 4, 24/7, free)
`;

/*
*  POST /api/chatbot
*   
*  Accepts a user message and optional chat history, sends it to the Google Gemini AI model, 
*  and returns an empathetic response.
*   
*/
export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "GEMINI_API_KEY is missing. Check your .env file and restart Expo." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const { message, history = [] } = (await request.json()) as {
      message: string;
      history?: ChatMessage[];
    };

    if (!message?.trim()) {
      return Response.json({ error: "Message is required" }, { status: 400 });
    }

    const chat = ai.chats.create({
      model: "gemini-3.5-flash-lite",
      history,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });

    const response = await chat.sendMessage({ message });

    return Response.json({
      reply:
        response.text ??
        "I hear you, and I'm right here with you. Would you like to share a bit more about what's been weighing on you today?",
    });
  } catch (error) {
    console.error("Gemini API error:", error);
    return Response.json(
      { error: "Unable to reach the support assistant right now." },
      { status: 500 }
    );
  }
}