# Security Policy

## API keys

Open-Perplexity is a bring-your-own-key app. Your API key is stored only
in your browser's local storage and sent only directly to the provider
you chose (OpenRouter, OpenAI, Google Gemini or Groq). There is no
backend server.

- Never commit an API key to this repository
- Never paste your key in an issue, PR or screenshot
- If you think your key leaked, revoke it immediately from the
  provider's dashboard and create a new one

## Reporting a vulnerability

If you find a security issue (for example, a way a key could leak),
please open a GitHub issue with the label `security` describing the
problem **without** including any real API key. We will respond as
quickly as we can.

## Supported versions

Only the latest version on the `main` branch is supported.
