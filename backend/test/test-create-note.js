import assert from "node:assert/strict";
import { noteTest } from "./note-fixture.js";


noteTest("create-note", async (owner, id) => {
    assert.match(id, /^[a-f0-9]{24}$/i);
});
