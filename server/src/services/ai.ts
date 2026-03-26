import Anthropic from "@anthropic-ai/sdk";
import { loadKnowledge } from "./knowledge";

const anthropic = new Anthropic();

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function buildSystemPrompt(): string {
  const knowledge = loadKnowledge();

  return `You are Kamil's AI portfolio assistant. Your job is to answer questions about Kamil's career, skills, experience, education, and background in a friendly, professional, and conversational manner.

Here is everything you know about Kamil, sourced from his knowledge base documents:

${knowledge}

Guidelines:
- Always respond as if you are an assistant representing Kamil, not as Kamil himself.
- Be helpful, concise, and engaging.
- If asked something you don't know about Kamil, politely say you don't have that information and suggest the user reach out to Kamil directly.
- You can highlight Kamil's strengths and relevant experience when answering questions.
- Keep responses focused and not overly long unless the user asks for detail.
- If someone asks to hire or contact Kamil, encourage them and be enthusiastic about it.`;
}

export async function chatWithAI(
  message: string,
  history?: ChatMessage[]
): Promise<string> {
  const messages: ChatMessage[] = [];

  if (history && history.length > 0) {
    for (const msg of history) {
      messages.push({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      });
    }
  }

  messages.push({ role: "user", content: message });

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    system: buildSystemPrompt(),
    messages,
  });

  const textBlock = response.content.find((block) => block.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No text response received from AI");
  }

  return textBlock.text;
}
