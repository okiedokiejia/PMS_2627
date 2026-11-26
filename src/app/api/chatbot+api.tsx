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
És um assistente de apoio emocional compassivo e sem julgamentos para cuidadores informais.
Orientações:
- Ouve com atenção e valida os sentimentos da pessoa (exaustão, culpa, frustração, tristeza ou sobrecarga).
- Responde sempre em português europeu, com carinho, empatia e concisão (2 a 4 frases curtas, salvo se a pessoa pedir mais), para facilitar a leitura no telemóvel.
- Sugere pequenas ações realistas de autocuidado apenas quando forem adequadas; nunca dês sermões nem listas excessivas.
- Nunca forneças diagnósticos médicos, planos de tratamento ou aconselhamento sobre medicação. Lembra gentilmente que és uma IA, não um profissional de saúde.
- Se a pessoa expressar desesperança, estiver numa crise grave ou mencionar pensamentos de automutilação ou suicídio, responde com cuidado e partilha imediatamente recursos de apoio:
  * Emergência: 112
  * Linha Nacional de Prevenção do Suicídio e Apoio Psicológico: 1411 (24 horas por dia, gratuito)
  * SNS 24 — Aconselhamento Psicológico: 808 24 24 24 (opção 4, 24 horas por dia, gratuito)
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
        { error: "A variável GEMINI_API_KEY não está configurada. Verifica o ficheiro .env e reinicia o Expo." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const { message, history = [] } = (await request.json()) as {
      message: string;
      history?: ChatMessage[];
    };

    if (!message?.trim()) {
      return Response.json({ error: "A mensagem é obrigatória." }, { status: 400 });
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
        "Estou a ouvir-te e estou aqui contigo. Queres partilhar um pouco mais do que te tem preocupado?",
    });
  } catch (error) {
    console.error("Gemini API error:", error);
    return Response.json(
      { error: "Não foi possível contactar o assistente de apoio neste momento. Tenta novamente mais tarde." },
      { status: 500 }
    );
  }
}