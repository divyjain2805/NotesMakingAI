import { test } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import Note from "../models/Note.js";
import { createNote } from "../tools/createNote.js";

export const sample = { title: "Docker Discussion", content: "Meeting with Raj", time: "5:00 PM" };

// Opt in with TEST_MONGODB_URI. Never use the application's database.
export function noteTest(name, run) {
    const uri = process.env.TEST_MONGODB_URI;
    test(name, { skip: !uri && "Set TEST_MONGODB_URI to run note integration tests" }, async () => {
        const owner = new mongoose.Types.ObjectId().toString();
        await mongoose.connect(uri, { dbName: "notesmakingai_test" });
        try {
            const created = await createNote(sample, owner);
            assert.equal(created.success, true, created.message);
            await run(owner, created.data.id);
        } finally {
            try {
                await Note.deleteMany({ ownerId: owner });
            } finally {
                await mongoose.disconnect();
            }
        }
    });
}
