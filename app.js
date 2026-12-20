"use strict";

// Open-Perplexity v0.1 — Bring Your Own Key answer engine for students.
// API key sirf is browser ke localStorage me rehti hai.

var P = window.OpenPerplexityProvider;

var els = {
  key: document.getElementById("api-key"),
  saveKey: document.getElementById("save-key"),
  status: document.getElementById("provider-status"),
  model: document.getElementById("model"),
  question: document.getElementById("question"),
  ask: document.getElementById("ask"),
  error: document.getElementById("error"),
  answerCard: document.getElementById("answer-card"),
  answer: document.getElementById("answer"),
  download: document.getElementById("download"),
  copy: document.getElementById("copy"),
  historyCard: document.getElementById("history-card"),
  history: document.getElementById("history"),
  clearHistory: document.getElementById("clear-history"),
  modes: document.querySelectorAll(".mode")
};

var currentMode = "answer";
var lastQuestion = "";
var lastAnswer = "";

var MODE_PROMPTS = {
  answer:
    "You are Open-Perplexity, a helpful study assistant for students. " +
    "Answer clearly with headings and bullet points where useful. " +
    "Reply in the same language the user asked in (Hindi, Hinglish or English). " +
    "If you are not sure about a fact, say so instead of guessing.",
  notes:
    "You are Open-Perplexity in Exam Mode. Convert the topic into short revision notes: " +
    "definition, key points, important formulas/facts, and 3 likely exam questions. " +
    "Keep it compact enough to revise in 5 minutes. " +
    "Reply in the same language the user asked in (Hindi, Hinglish or English).",
  viva:
    "You are Open-Perplexity in Viva Mode. Generate 10 viva/oral exam questions with short " +
    "one-or-two-line answers on the topic, from easy to hard. " +
    "Reply in the same language the user asked in (Hindi, Hinglish or English)."
};

function showProvider() {
  var key = els.key.value.trim();
  var id = P.detectProvider(key);
  if (!key) {
    els.status.textContent = "";
    return null;
  }
  if (!id) {
    els.status.textContent = "⚠️ Provider pehchana nahi gaya. OpenRouter, OpenAI, Gemini ya Groq ki key lagao.";
    return null;
  }
  var provider = P.getProvider(id);
  els.status.textContent = "✅ Provider: " + provider.name;
  if (!els.model.value.trim()) els.model.value = provider.defaultModel;
  return id;
}

els.key.addEventListener("input", showProvider);

els.saveKey.addEventListener("click", function () {
  var id = showProvider();
  if (!id) return;
  localStorage.setItem("op_api_key", els.key.value.trim());
  localStorage.setItem("op_model", els.model.value.trim());
  els.status.textContent += " · Key is browser me save ho gayi ✔";
});

els.modes.forEach(function (btn) {
  btn.addEventListener("click", function () {
    els.modes.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    currentMode = btn.dataset.mode;
  });
});

function loadSaved() {
  var key = localStorage.getItem("op_api_key");
  var model = localStorage.getItem("op_model");
  if (key) els.key.value = key;
  if (model) els.model.value = model;
  showProvider();
  renderHistory();
}

function getHistory() {
  try { return JSON.parse(localStorage.getItem("op_history") || "[]"); }
  catch (e) { return []; }
}

function saveToHistory(question, answer, mode) {
  var history = getHistory();
  history.unshift({ q: question, a: answer, mode: mode, at: new Date().toISOString() });
  localStorage.setItem("op_history", JSON.stringify(history.slice(0, 30)));
  renderHistory();
}

function renderHistory() {
  var history = getHistory();
  els.historyCard.hidden = history.length === 0;
  els.history.innerHTML = "";
  history.forEach(function (item) {
    var li = document.createElement("li");
    li.textContent = item.q;
    li.title = item.mode;
    li.addEventListener("click", function () {
      lastQuestion = item.q;
      lastAnswer = item.a;
      els.answer.textContent = item.a;
      els.answerCard.hidden = false;
      els.answerCard.scrollIntoView({ behavior: "smooth" });
    });
    els.history.appendChild(li);
  });
}

els.clearHistory.addEventListener("click", function () {
  localStorage.removeItem("op_history");
  renderHistory();
});

async function askOpenAIStyle(provider, key, model, question) {
  var res = await fetch(provider.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + key
    },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: "system", content: MODE_PROMPTS[currentMode] },
        { role: "user", content: question }
      ],
      max_tokens: 1500
    })
  });
  var data = await res.json().catch(function () { return {}; });
  if (!res.ok) {
    throw new Error((data.error && data.error.message) || ("Request failed: " + res.status));
  }
  return data.choices[0].message.content;
}

async function askGemini(provider, key, model, question) {
  var url = provider.endpoint + "/" + encodeURIComponent(model) +
    ":generateContent?key=" + encodeURIComponent(key);
  var res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: MODE_PROMPTS[currentMode] }] },
      contents: [{ parts: [{ text: question }] }],
      generationConfig: { maxOutputTokens: 1500 }
    })
  });
  var data = await res.json().catch(function () { return {}; });
  if (!res.ok) {
    throw new Error((data.error && data.error.message) || ("Request failed: " + res.status));
  }
  return data.candidates[0].content.parts.map(function (p) { return p.text; }).join("");
}

els.ask.addEventListener("click", async function () {
  els.error.textContent = "";
  var key = els.key.value.trim();
  var question = els.question.value.trim();
  var id = P.detectProvider(key);
  if (!id) { els.error.textContent = "Pehle sahi API key lagao."; return; }
  if (!question) { els.error.textContent = "Sawaal likho pehle."; return; }

  var provider = P.getProvider(id);
  var model = els.model.value.trim() || provider.defaultModel;

  els.ask.disabled = true;
  els.ask.textContent = "Soch raha hu…";
  try {
    var answer = provider.style === "gemini"
      ? await askGemini(provider, key, model, question)
      : await askOpenAIStyle(provider, key, model, question);
    lastQuestion = question;
    lastAnswer = answer;
    els.answer.textContent = answer;
    els.answerCard.hidden = false;
    saveToHistory(question, answer, currentMode);
    els.answerCard.scrollIntoView({ behavior: "smooth" });
  } catch (err) {
    els.error.textContent = "Galti hui: " + err.message +
      " — key aur model naam check karo, phir dobara try karo.";
  } finally {
    els.ask.disabled = false;
    els.ask.textContent = "Ask →";
  }
});

els.download.addEventListener("click", function () {
  if (!lastAnswer) return;
  var md = "# " + lastQuestion + "\n\n" + lastAnswer +
    "\n\n---\n*Open-Perplexity se banaya gaya notes*\n";
  var blob = new Blob([md], { type: "text/markdown" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "open-perplexity-notes.md";
  a.click();
  URL.revokeObjectURL(a.href);
});

els.copy.addEventListener("click", function () {
  if (!lastAnswer) return;
  navigator.clipboard.writeText(lastAnswer).then(function () {
    els.copy.textContent = "✔ Copy ho gaya";
    setTimeout(function () { els.copy.textContent = "📋 Copy"; }, 1600);
  });
});

loadSaved();

// Phone par app ki tarah install hone ke liye (PWA), sirf https/localhost par.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {
      // Offline cache na bane toh bhi app chalta rahega.
    });
  });
}
