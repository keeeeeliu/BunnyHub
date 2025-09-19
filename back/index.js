import express from "express";
import cors from "cors";
import { db } from "./src/FirebaseAdmin.js";

const app = express();
app.use(cors());
app.use(express.json());

// get all posts
app.get("/api/posts", async (req, res) => {
  const snapshot = await db.collection("posts").orderBy("createdAt", "desc").get();
  const posts = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  res.json(posts);
});

// create new posts
app.post("/api/posts", async (req, res) => {
  const { title, content } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  const docRef = await db.collection("posts").add({
    title,
    content,
    createdAt: new Date().toISOString(),
  });

  res.status(201).json({ id: docRef.id });
});

// get a singl post
app.get("/api/posts/:id", async (req, res) => {
  const doc = await db.collection("posts").doc(req.params.id).get();
  if (!doc.exists) return res.status(404).json({ error: "Post not found" });
  res.json({ id: doc.id, ...doc.data() });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
