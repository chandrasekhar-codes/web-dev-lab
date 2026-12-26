import test from "node:test";
import assert from "node:assert/strict";
import handler from "../api/chat.js";

function response() {
  return {
    code: 0, body: null,
    setHeader() {},
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; return this; }
  };
}

test("returns the study helper reply", async (t) => {
  const oldKey = process.env.ANTHROPIC_API_KEY;
  const oldModel = process.env.ANTHROPIC_MODEL;
  process.env.ANTHROPIC_API_KEY = "test-placeholder";
  process.env.ANTHROPIC_MODEL = "test-model";
  t.after(() => {
    if (oldKey === undefined) delete process.env.ANTHROPIC_API_KEY;
    else process.env.ANTHROPIC_API_KEY = oldKey;
    if (oldModel === undefined) delete process.env.ANTHROPIC_MODEL;
    else process.env.ANTHROPIC_MODEL = oldModel;
  });
  t.mock.method(globalThis, "fetch", async () => ({
    ok: true,
    json: async () => ({ content: [{ type: "text", text: "A CSS class groups styles." }] })
  }));
  const res = response();
  await handler({ method: "POST", body: { message: "What is a CSS class?" } }, res);
  assert.equal(res.code, 200);
  assert.equal(res.body.reply, "A CSS class groups styles.");
});

test("explains when the helper is not configured", async () => {
  const oldKey = process.env.ANTHROPIC_API_KEY;
  const oldModel = process.env.ANTHROPIC_MODEL;
  delete process.env.ANTHROPIC_API_KEY;
  delete process.env.ANTHROPIC_MODEL;
  try {
    const res = response();
    await handler({ method: "POST", body: { message: "Hello" } }, res);
    assert.equal(res.code, 503);
    assert.match(res.body.error, /configured/);
  } finally {
    if (oldKey !== undefined) process.env.ANTHROPIC_API_KEY = oldKey;
    if (oldModel !== undefined) process.env.ANTHROPIC_MODEL = oldModel;
  }
});
