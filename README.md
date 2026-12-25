Live demo: https://arnishsrivastava2312-star.github.io/Open-perplexity/

<!-- readme-templates:project -->
<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/block-party-hero-dark.svg">
  <img alt="Open-perplexity: Ask questions. Get clear answers. Turn them into exam notes. The name is built from bricks beside a blocky street concert, with a host on stage, an equaliser wall and a jumping crowd. 0 stars, 0 forks, MIT license." src="./assets/block-party-hero-light.svg" width="100%">
</picture>
</p>

<p align="center"><b>Open-perplexity</b> · Ask questions. Get clear answers. Turn them into exam notes.</p>

<p align="center"><a href="#project-overview">Project overview</a> · <a href="#features">Features</a> · <a href="#installation">Installation</a> · <a href="#technologies-used">Technologies used</a> · <a href="#project-structure">Project structure</a> · <a href="#contributing">Contributing</a> · <a href="#license">License</a></p>

## Project overview

**Ask questions. Get clear answers. Turn them into exam notes.**

Open-Perplexity is a free, open-source AI answer engine built for students.
It runs entirely in your browser with **your own API key** — no account,
no subscription, no server collecting your data.

![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)
![Status: v0.1](https://img.shields.io/badge/status-v0.1%20early-orange.svg)

## Features

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/block-party-features-dark.svg">
  <img alt="The features as an album tracklist: Bring Your Own Key, Three modes, Hindi + English, Offline history, Export, Credit-friendly, Installable app (PWA)." src="./assets/block-party-features-light.svg" width="100%">
</picture>
</p>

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

## Installation

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/block-party-install-dark.svg">
  <img alt="The install steps as an obstacle course: Clone (Get the code), then Open (index.html in your browser), then Paste (your free API key), then Ask (in Hindi or English)." src="./assets/block-party-install-light.svg" width="100%">
</picture>
</p>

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

## Technologies used

- JavaScript
- HTML
- CSS

## Project structure

```text
Open-perplexity/
├── .github/
├── icons/
├── lib/
├── tests/
├── .gitignore
├── app.js
├── CONTRIBUTING.md
├── index.html
├── LICENSE
├── manifest.webmanifest
├── package.json
├── README.md
├── SECURITY.md
├── style.css
└── sw.js
```

## Contributing

Issues aur pull requests welcome hain! Pehle [CONTRIBUTING.md](CONTRIBUTING.md)
padho, aur `good first issue` label wale kaam se shuru karo.

## License

[MIT](LICENSE) — free to use, modify and share.

---

*Open-Perplexity is an independent open-source project by a student developer.
It is not affiliated with, or endorsed by, Perplexity AI.*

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

## 🔒 Privacy

- API key sirf tumhare browser me rehti hai
- Koi analytics, koi tracking, koi backend server nahi
- History bhi sirf tumhare browser me save hoti hai

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/block-party-encore-dark.svg">
  <img alt="The whole crowd waving goodbye. Badge unlocked: You stayed for the encore." src="./assets/block-party-encore-light.svg" width="100%">
</picture>
</p>
