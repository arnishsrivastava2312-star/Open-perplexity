# 🔍 Open-Perplexity

**Ask questions. Get clear answers. Turn them into exam notes.**

Open-Perplexity is a free, open-source AI answer engine built for students.
It runs entirely in your browser with **your own API key** — no account,
no subscription, no server collecting your data.

![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)
![Status: v0.1](https://img.shields.io/badge/status-v0.1%20early-orange.svg)

## ✨ Features (v0.1 — working now)

- **Bring Your Own Key** — paste an API key from OpenRouter, OpenAI,
  Google Gemini or Groq; the provider is auto-detected from the key format.
  Your key stays in your browser's local storage and is never sent anywhere
  except directly to that provider.
- **Three modes**
  - 💬 **Answer** — clear explanation with headings and bullet points
  - 📝 **Exam Notes** — any topic converted into 5-minute revision notes
  - 🎤 **Viva Q&A** — 10 oral-exam questions with short answers, easy to hard
- **Hindi + English** — ask in Hindi, Hinglish or English; the answer
  comes back in the same language.
- **Offline history** — your last 30 questions and answers are saved in the
  browser and readable without internet.
- **Export** — download any answer as a Markdown notes file, or copy it.
- **Credit-friendly** — answers are capped at 1500 tokens so a free-tier
  key lasts longer.
- **Installable app (PWA)** — phone par app ki tarah install ho jata hai
  (Android: Chrome menu → "Install app"; iPhone: Safari → Share →
  "Add to Home Screen"). Ek hi code Android, iOS aur computer par chalta hai,
  aur app shell offline bhi khulta hai.

## 🚀 Quick Start

No build step, no dependencies.

```bash
git clone https://github.com/arnishsrivastava2312-star/Open-perplexity.git
cd Open-perplexity
# Bas index.html browser me kholo, ya:
python3 -m http.server 8000
# phir http://localhost:8000 kholo
```

1. Apni API key paste karo (free key [OpenRouter](https://openrouter.ai/keys)
   ya [Groq](https://console.groq.com/keys) se mil jati hai)
2. Mode chuno — Answer, Exam Notes ya Viva Q&A
3. Sawaal poochho

## 🧪 Tests

Provider auto-detection ke tests Node ke built-in test runner se chalte hain:

```bash
npm test
```

## 🗺️ Roadmap

- [ ] Live web search with source citations
- [ ] PDF export of notes
- [ ] Voice input (Hindi + English)
- [ ] Follow-up questions with conversation context
- [ ] Android app (same BYOK design)
- [ ] More providers (Mistral, Together, Hugging Face)

## 🤝 Contributing

Issues aur pull requests welcome hain! Pehle [CONTRIBUTING.md](CONTRIBUTING.md)
padho, aur `good first issue` label wale kaam se shuru karo.

## 🔒 Privacy

- API key sirf tumhare browser me rehti hai
- Koi analytics, koi tracking, koi backend server nahi
- History bhi sirf tumhare browser me save hoti hai

## 📄 License

[MIT](LICENSE) — free to use, modify and share.

---

*Open-Perplexity is an independent open-source project by a student developer.
It is not affiliated with, or endorsed by, Perplexity AI.*
