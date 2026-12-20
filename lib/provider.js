// Provider auto-detection from API key format.
// Key kabhi kahin bheji nahi jaati — detection sirf prefix se hota hai.
// Browser aur Node dono me chalta hai (tests ke liye).

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.OpenPerplexityProvider = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var PROVIDERS = {
    openrouter: {
      name: "OpenRouter",
      defaultModel: "openrouter/free",
      endpoint: "https://openrouter.ai/api/v1/chat/completions",
      style: "openai"
    },
    openai: {
      name: "OpenAI",
      defaultModel: "gpt-4o-mini",
      endpoint: "https://api.openai.com/v1/chat/completions",
      style: "openai"
    },
    gemini: {
      name: "Google Gemini",
      defaultModel: "gemini-2.0-flash",
      endpoint: "https://generativelanguage.googleapis.com/v1beta/models",
      style: "gemini"
    },
    groq: {
      name: "Groq",
      defaultModel: "llama-3.3-70b-versatile",
      endpoint: "https://api.groq.com/openai/v1/chat/completions",
      style: "openai"
    }
  };

  // Order important hai: "sk-or-" pehle check karo, warna OpenAI samajh lega.
  function detectProvider(apiKey) {
    if (!apiKey || typeof apiKey !== "string") return null;
    var key = apiKey.trim();
    if (key.length < 10) return null;
    if (key.indexOf("sk-or-") === 0) return "openrouter";
    if (key.indexOf("gsk_") === 0) return "groq";
    if (key.indexOf("AIza") === 0) return "gemini";
    if (key.indexOf("sk-") === 0) return "openai";
    return null;
  }

  function getProvider(id) {
    return PROVIDERS[id] || null;
  }

  return {
    PROVIDERS: PROVIDERS,
    detectProvider: detectProvider,
    getProvider: getProvider
  };
});
