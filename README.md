# Clinic English

A phone web app that teaches English to an aesthetics clinic assistant. The teacher speaks first: she taps **Start**, then listens and repeats. The app hears her, corrects her, and moves on by itself.

## What it does each day

1. **Today's lesson** (picked automatically, 20 lessons over 4 weeks)
   - Teacher says each phrase in English, then in her language, then English again
   - She repeats; the AI checks what she said and gives a tip in her language
   - Up to 3 tries per phrase, then a short quiz (her language → English)
2. **Conversation practice**: the AI plays a customer (walk-in, consultation, laser, aftercare, payment, phone booking, worried customer). She answers by speaking; it corrects her and shows a better sentence.

Progress, streak and translations are saved on her phone.

## Deploy to Vercel

1. Put this folder in a GitHub repo (or run `npx vercel` inside it).
2. In Vercel → Project → Settings → Environment Variables, add:
   - `ANTHROPIC_API_KEY` — from console.anthropic.com, **or** `MINIMAX_API_KEY` — from platform.minimax.io (one is required)
   - `APP_PASSCODE` — any word you choose (recommended, so strangers can't use your API credits)
   - `AI_MODEL` — optional. Defaults: `claude-haiku-5-5` for Claude, `MiniMax-M4-Highspeed` for MiniMax
3. Deploy. No build step needed.

## Set up her phone

1. Open the site in **Chrome (Android)** or **Safari (iPhone)** — these support speech recognition.
2. Choose her language, enter the passcode, tap Save.
3. Allow the microphone when asked.
4. Add to Home Screen so it opens like an app.

On Android, installing the Google voice for her language (Settings → Text-to-speech) lets the app read translations aloud too.

## Editing lessons

All phrases and role-play situations are in `lessons.js`. Change prices, treatment names or clinic phrases to match her workplace.
