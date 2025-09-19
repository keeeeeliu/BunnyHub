const { Router } = require("express");
const { db, admin } = require("../FirebaseAdmin");

const router = Router();

// List posts (newest first)
router.get("/", async (_req, res, next) => {
try {
const snap = await db
.collection("posts")
.orderBy("createdAt", "desc")
.limit(50)
.get();

const posts = snap.docs.map((d) => {
const data = d.data();
return {
id: d.id,
title: data.title || "",
content: data.content || "",
likeCount: data.likeCount || 0,
createdAt:
data.createdAt && data.createdAt.toDate
? data.createdAt.toDate().toISOString()
: null,
};
});

res.json(posts);
} catch (e) {
next(e);
}
});

// Create post
router.post("/", async (req, res, next) => {
try {
const { title, content } = req.body || {};
if (!title || typeof title !== "string") {
return res.status(400).json({ error: "Title is required" });
}

const doc = await db.collection("posts").add({
title: title.trim(),
content: (content || "").trim(),
likeCount: 0,
createdAt: admin.firestore.FieldValue.serverTimestamp(),
updatedAt: admin.firestore.FieldValue.serverTimestamp(),
});

res.status(201).json({ id: doc.id });
} catch (e) {
next(e);
}
});

// Get a single post
router.get("/:id", async (req, res, next) => {
try {
const doc = await db.collection("posts").doc(req.params.id).get();
if (!doc.exists) return res.status(404).json({ error: "Not found" });
const data = doc.data();
res.json({
id: doc.id,
title: data.title || "",
content: data.content || "",
likeCount: data.likeCount || 0,
createdAt:
data.createdAt && data.createdAt.toDate
? data.createdAt.toDate().toISOString()
: null,
});
} catch (e) {
next(e);
}
});

// Update (optional)
router.put("/:id", async (req, res, next) => {
try {
const { title, content } = req.body || {};
const updates = { updatedAt: admin.firestore.FieldValue.serverTimestamp() };
if (typeof title === "string") updates.title = title.trim();
if (typeof content === "string") updates.content = content.trim();
await db.collection("posts").doc(req.params.id).update(updates);
res.json({ ok: true });
} catch (e) {
next(e);
}
});

// Delete (optional)
router.delete("/:id", async (req, res, next) => {
    try {
        await db.collection("posts").doc(req.params.id).delete();
        res.json({ ok: true });
    } catch (e) {
        next(e);
    }
});
module.exports = router;