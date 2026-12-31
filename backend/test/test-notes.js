import assert from "node:assert/strict";
import { noteTest, sample } from "./note-fixture.js";
import { getNote } from "../tools/getNote.js";
import { getAllNotes } from "../tools/getAllNotes.js";

noteTest("notes", async (owner, id) => {
    assert.equal((await getNote({ id }, owner)).data.title, sample.title);
    assert.deepEqual((await getAllNotes({}, owner)).data.map(note => note.id), [id]);
});
