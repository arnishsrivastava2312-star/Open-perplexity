"use strict";

const test = require("node:test");
const assert = require("node:assert");
const { detectProvider, getProvider } = require("../lib/provider.js");

// Dummy keys sirf prefix test ke liye hain, asli keys nahi.
test("OpenRouter key pehchanta hai", () => {
  assert.strictEqual(detectProvider("sk-or-" + "x".repeat(20)), "openrouter");
});

test("OpenAI key pehchanta hai", () => {
  assert.strictEqual(detectProvider("sk-" + "x".repeat(20)), "openai");
});

test("Groq key pehchanta hai", () => {
  assert.strictEqual(detectProvider("gsk_" + "x".repeat(20)), "groq");
});

test("Gemini key pehchanta hai", () => {
  assert.strictEqual(detectProvider("AIza" + "x".repeat(20)), "gemini");
});

test("sk-or- ko OpenAI nahi samajhta (order test)", () => {
  assert.notStrictEqual(detectProvider("sk-or-" + "y".repeat(20)), "openai");
});

test("khaali ya chhoti key par null deta hai", () => {
  assert.strictEqual(detectProvider(""), null);
  assert.strictEqual(detectProvider("abc"), null);
  assert.strictEqual(detectProvider(null), null);
  assert.strictEqual(detectProvider(undefined), null);
});

test("anjaan format par null deta hai", () => {
  assert.strictEqual(detectProvider("hello-world-this-is-not-a-key"), null);
});

test("har provider ka default model aur endpoint hai", () => {
  for (const id of ["openrouter", "openai", "gemini", "groq"]) {
    const p = getProvider(id);
    assert.ok(p, id + " provider missing");
    assert.ok(p.defaultModel, id + " defaultModel missing");
    assert.ok(p.endpoint.startsWith("https://"), id + " endpoint https hona chahiye");
  }
});
