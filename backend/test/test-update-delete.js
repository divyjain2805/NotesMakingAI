import assert from "node:assert/strict";
import { noteTest } from "./note-fixture.js";
import { updateNote } from "../tools/updateNote.js";
import { getNote } from "../tools/getNote.js";
import { deleteNote } from "../tools/deleteNote.js";
import { getAllNotes } from "../tools/getAllNotes.js";

noteTest("update-delete", async (owner, id) => {
    assert.equal((await updateNote({ id, time: "6:00 PM" }, owner)).success, true);
    assert.equal((await getNote({ id }, owner)).data.time, "6:00 PM");
    assert.equal((await deleteNote({ id }, owner)).success, true);
    assert.deepEqual((await getAllNotes({}, owner)).data, []);
});
