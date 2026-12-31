import assert from "node:assert/strict";
import { noteTest, sample } from "./note-fixture.js";
import { executeTool } from "../services/toolExecutor.js";

noteTest("tool-executor", async (owner, id) => {
    assert.equal((await executeTool("createNote", { ...sample, title: "Second" }, owner)).success, true);
    assert.equal((await executeTool("getAllNotes", {}, owner)).data.length, 2);
    assert.equal((await executeTool("unknownTool", {}, owner)).success, false);
});
