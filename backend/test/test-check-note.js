import assert from "node:assert/strict";
import { noteTest, sample } from "./note-fixture.js";
import { checkNoteExists } from "../tools/checkNoteExists.js";

noteTest("check-note", async (owner, id) => {
    assert.equal((await checkNoteExists({ title: sample.title }, owner)).exists, true);
    assert.equal((await checkNoteExists({ title: "Unknown Topic" }, owner)).exists, false);
});
