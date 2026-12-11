import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { chatbotSystemPrompt } from "./src/resumeData.js";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const groqApiKey = env.GROQ_API_KEY || process.env.GROQ_API_KEY;

  return {
  plugins: [
    react(),
    {
      name: "local-groq-chat",
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (!req.url?.startsWith("/api/chat")) {
            next();
            return;
          }
          if (req.method !== "POST") {
            res.statusCode = 405;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "Method not allowed." }));
            return;
          }

          let body = "";
          req.on("data", (chunk) => { body += chunk; });
          req.on("end", async () => {
            try {
              const parsed = JSON.parse(body || "{}");
              const messages = Array.isArray(parsed.messages) ? parsed.messages.slice(-8) : [];
              const lastMessage = messages.at(-1);
              if (!lastMessage || lastMessage.role !== "user" || typeof lastMessage.content !== "string") {
                res.statusCode = 400;
                res.setHeader("Content-Type", "application/json");
                res.end(JSON.stringify({ error: "A user question is required." }));
                return;
              }

              if (!groqApiKey) {
                res.statusCode = 500;
                res.setHeader("Content-Type", "application/json");
                res.end(JSON.stringify({ error: "GROQ_API_KEY is not configured." }));
                return;
              }

              const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${groqApiKey}`,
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
              res.statusCode = groqResponse.ok ? 200 : 502;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify(groqResponse.ok
                ? { answer: data.choices?.[0]?.message?.content || "I could not generate a response." }
                : { error: data.error?.message || "Groq request failed." }));
            } catch (error) {
              res.statusCode = 502;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error: error.message || "Unable to reach Groq." }));
            }
          });
        });
      }
    }
  ]
  };
});
