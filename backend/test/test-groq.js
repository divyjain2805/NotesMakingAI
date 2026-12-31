import { test } from "node:test";
import assert from "node:assert/strict";

test("Groq selects a tool", { skip: process.env.RUN_GROQ_TEST !== "1" }, async () => {
    const { getToolDecision } = await import("../services/llm.js");
    const result = await getToolDecision([
        { role: "user", content: "Schedule a meeting with Rajveer on class project" }
    ]);
    assert.ok(result);
});
