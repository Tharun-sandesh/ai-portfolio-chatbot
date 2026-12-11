import { chatbotSystemPrompt } from "../src/resumeData.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  const body = req.body || {};

  const messages = Array.isArray(body.messages) ? body.messages.slice(-8) : [];
  const lastMessage = messages.at(-1);
  if (!lastMessage || lastMessage.role !== "user" || typeof lastMessage.content !== "string") {
    res.status(400).json({ error: "A user question is required." });
    return;
  }

  if (!process.env.GROQ_API_KEY) {
    res.status(500).json({ error: "GROQ_API_KEY is not configured." });
    return;
  }

  try {
    const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "qwen/qwen3.8-27b",
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content: chatbotSystemPrompt
          },
          ...messages
        ]
      })
    });

    const data = await groqResponse.json();
    if (!groqResponse.ok) {
      throw new Error(data.error?.message || "Groq request failed.");
    }

    res.status(200).json({ answer: data.choices?.[0]?.message?.content || "I could not generate a response." });
  } catch (error) {
    res.status(502).json({ error: error.message || "Unable to reach Groq." });
  }
}
