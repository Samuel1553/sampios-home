// Sampi, the sampios.com assistant. POST /api/chat {messages:[{role, content}]}
import { handle, json, readJson, sameOrigin, env, visitorKey, today, HttpError, cleanText } from "../lib/util.mjs";
import { bump } from "../lib/store.mjs";
import { SYSTEM_PROMPT } from "../lib/knowledge.mjs";

export const config = { path: "/api/chat", method: ["POST"] };

const MAX_TURNS = 10;
const MAX_CHARS = 600;

export default handle(async (req, context) => {
  sameOrigin(req);
  const body = await readJson(req, 12_000);
  const history = Array.isArray(body.messages) ? body.messages.slice(-MAX_TURNS) : [];
  const messages = history
    .filter((m) => m && (m.role === "user" || m.role === "assistant"))
    .map((m) => ({ role: m.role, content: cleanText(m.content, m.role === "user" ? MAX_CHARS : 1500) }))
    .filter((m) => m.content);
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") throw new HttpError(400, "Please type a question.");

  // Limits protect the site from abuse and keep costs predictable.
  const perVisitor = Number(process.env.CHAT_LIMIT_PER_VISITOR || 40);
  const perDay = Number(process.env.CHAT_LIMIT_PER_DAY || 1500);
  const d = today();
  if ((await bump("limits", `chat/${d}/all`)) > perDay) {
    return json({ reply: "I'm taking a short break because of high demand. Please email support@sampios.com and you'll get an answer soon." });
  }
  if ((await bump("limits", `chat/${d}/${visitorKey(req, context)}`)) > perVisitor) {
    return json({ reply: "You've reached today's question limit. For anything else, please email support@sampios.com." });
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": env("ANTHROPIC_API_KEY"), "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: env("CLAUDE_MODEL", "claude-haiku-5-5"), max_tokens: 450, system: SYSTEM_PROMPT, messages }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    console.error("Chat model error", res.status, data?.error?.message);
    throw new HttpError(502, "Sampi is not available right now. Please try again in a minute.");
  }
  const reply = (data?.content || []).filter((c) => c.type === "text").map((c) => c.text).join("\n").trim();
  return json({ reply: reply || "Sorry, I could not answer that. Please email support@sampios.com." });
});
