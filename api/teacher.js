// Vercel serverless function: the AI teacher's brain.
// Needs ONE of: ANTHROPIC_API_KEY (Claude) or MINIMAX_API_KEY (MiniMax).
// Optional: APP_PASSCODE (recommended), AI_MODEL to choose a different model.

const USE_MINIMAX = !process.env.ANTHROPIC_API_KEY && !!process.env.MINIMAX_API_KEY;
const API_KEY = process.env.ANTHROPIC_API_KEY || process.env.MINIMAX_API_KEY;
const API_URL = USE_MINIMAX ? "https://api.minimax.io/anthropic/v1/messages" : "https://api.anthropic.com/v1/messages";
let MODEL = process.env.AI_MODEL || process.env.CLAUDE_MODEL || (USE_MINIMAX ? "MiniMax-M3" : "claude-haiku-5-5");
const clip = (s, n = 300) => String(s ?? "").slice(0, n);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  const code = process.env.APP_PASSCODE;
  if (code && body.passcode !== code) return res.status(401).json({ error: "wrong_passcode" });
  if (!API_KEY) return res.status(500).json({ error: "missing_api_key" });
  if (body.action === "ping") return res.status(200).json({ ok: true });

  const language = clip(body.language || "English", 40);
  const level = Math.max(1, Math.min(20, parseInt(body.level, 10) || 1));

  let task;
  try { task = buildTask(body, language, level); }
  catch (e) { return res.status(400).json({ error: e.message }); }

  try {
    const out = await askClaude(task.system, task.user, task.maxTokens);
    return res.status(200).json(out);
  } catch (e) {
    return res.status(502).json({ error: "ai_error", detail: clip(e.message, 300) });
  }
}

function levelRule(level) {
  if (level <= 7) return "The learner is a total beginner: use very short sentences (8 words or fewer), very common words, and only one question at a time.";
  if (level <= 14) return "The learner is a beginner: use short sentences (12 words or fewer) and common words.";
  return "The learner is improving: use natural but simple sentences (15 words or fewer).";
}

function buildTask(body, language, level) {
  const system =
    `You are a kind, patient English teacher for a total beginner who works as an assistant in an aesthetics (beauty and skin care) clinic. ` +
    `Her own language is ${language}. Always reply with one JSON object only, no other text.`;

  switch (body.action) {
    case "translate": {
      const phrases = (Array.isArray(body.phrases) ? body.phrases : []).slice(0, 20).map(p => clip(p, 200)).filter(Boolean);
      if (!phrases.length) throw new Error("no_phrases");
      return {
        system,
        maxTokens: 2500,
        user:
          `Translate each English phrase into natural, simple ${language}, the way a clinic assistant would say it to a customer.\n` +
          `Also give "sound": how the English phrase sounds, written so a ${language} speaker who cannot read English can say it ` +
          `(use the ${language} writing system; if ${language} uses the Latin alphabet, write simple syllables like "PLEEZ hav a SEET").\n` +
          `Keep the same order.\n\nPhrases:\n${phrases.map((p, i) => `${i + 1}. ${p}`).join("\n")}\n\n` +
          `Return: {"items":[{"text":"...","sound":"..."}]}`
      };
    }

    case "check": {
      const target = clip(body.target, 200);
      const heard = clip(body.heard, 300);
      const alts = (Array.isArray(body.alternatives) ? body.alternatives : []).slice(0, 3).map(a => clip(a, 300));
      if (!target) throw new Error("no_target");
      return {
        system,
        maxTokens: 400,
        user:
          `The learner tried to say: "${target}"\n` +
          `Speech recognition heard: "${heard}"` + (alts.length ? `\nOther possible hearings: ${alts.map(a => `"${a}"`).join(", ")}` : "") + `\n\n` +
          `Speech recognition always writes the closest real English words, so wrong, extra or missing words usually mean she mispronounced or skipped something.\n` +
          `Judge her attempt:\n` +
          `- "good": all the words are right (ignore capital letters, punctuation, numbers written as digits, and tiny differences like "okay"/"ok").\n` +
          `- "close": most words are right.\n` +
          `- "retry": many words are wrong or missing.\n` +
          `"message": in ${language}, at most 2 short, kind sentences. Say which English word(s) to practise and give one simple tip on how to say it (a sound, which part to stress, or to speak more slowly). If good, just praise her.\n` +
          `"focus_words": the English words to practise (empty if good).\n\n` +
          `Return: {"result":"good|close|retry","message":"...","focus_words":["..."]}`
      };
    }

    case "roleplay_start": {
      const scenario = clip(body.scenario, 300);
      return {
        system,
        maxTokens: 400,
        user:
          `Start a role-play. You are a CUSTOMER at an aesthetics clinic. Situation: ${scenario}\n` +
          `The learner plays the clinic assistant. ${levelRule(level)}\n` +
          `Write the customer's first line ("customer"), the same line in ${language} ("translation"), ` +
          `and "hint": one short, simple English sentence the assistant could say in reply.\n\n` +
          `Return: {"customer":"...","translation":"...","hint":"..."}`
      };
    }

    case "roleplay_turn": {
      const scenario = clip(body.scenario, 300);
      const history = (Array.isArray(body.history) ? body.history : []).slice(-16)
        .map(h => `${h && h.role === "customer" ? "Customer" : "Assistant (learner)"}: ${clip(h && h.text, 300)}`);
      if (!history.length) throw new Error("no_history");
      const turnsLeft = Math.max(0, parseInt(body.turns_left, 10) || 0);
      return {
        system,
        maxTokens: 600,
        user:
          `Role-play at an aesthetics clinic. Situation: ${scenario}\n` +
          `You are the CUSTOMER; the learner is the clinic assistant. ${levelRule(level)}\n\n` +
          `Conversation so far (the assistant's lines come from speech recognition, so a wrong word may be a mispronunciation):\n` +
          `${history.join("\n")}\n\n` +
          `Do two things.\n` +
          `1. Coach the assistant's LAST line:\n` +
          `   "ok": true if a customer would understand it, even with small mistakes.\n` +
          `   "better": a correct, natural, short English sentence for what she meant ("" if her sentence was already good).\n` +
          `   "feedback": in ${language}, one or two short, kind sentences: praise what was good, and explain the main mistake simply if there is one.\n` +
          `2. Continue as the customer: "customer" is your next line, "translation" is that line in ${language}, ` +
          `"hint" is one short, simple English sentence the assistant could say next.\n` +
          (turnsLeft <= 0
            ? `This must be your last line: end the conversation politely (for example, thank her and say goodbye) and set "done": true.\n`
            : `Set "done": true only if the conversation has naturally ended.\n`) +
          `\nReturn: {"ok":true,"better":"","feedback":"...","customer":"...","translation":"...","hint":"...","done":false}`
      };
    }

    default:
      throw new Error("unknown_action");
  }
}

// If the provider rejects the model name, ask it which models this key can use and switch to one.
async function pickAvailableModel(headers) {
  const r = await fetch(API_URL.replace(/messages$/, "models"), { headers });
  const data = await r.json().catch(() => null);
  const ids = ((data && data.data) || []).map(m => m.id).filter(Boolean);
  return ids.find(id => /M3/i.test(id)) || ids[0] || null;
}

async function askClaude(system, user, maxTokens, retried = false) {
  const headers = { "anthropic-version": "2023-06-01", "content-type": "application/json" };
  if (USE_MINIMAX) headers.authorization = `Bearer ${API_KEY}`; else headers["x-api-key"] = API_KEY;
  const r = await fetch(API_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({
      model: MODEL,
      // MiniMax models think before answering, so leave room for that
      max_tokens: USE_MINIMAX ? maxTokens + 4000 : maxTokens,
      system,
      messages: [{ role: "user", content: user }]
    })
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) {
    const msg = (data && data.error && data.error.message) || `HTTP ${r.status}`;
    if (!retried && /model/i.test(msg)) {
      const other = await pickAvailableModel(headers).catch(() => null);
      if (other && other !== MODEL) { MODEL = other; return askClaude(system, user, maxTokens, true); }
    }
    throw new Error(msg);
  }
  const text = ((data && data.content) || []).filter(b => b.type === "text").map(b => b.text).join("");
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("no JSON in reply");
  return JSON.parse(text.slice(start, end + 1));
}
