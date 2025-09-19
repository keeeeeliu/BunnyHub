require("dotenv").config();

const express = require("express");
const cors = require("cors");
const posts = require("./routes/posts");


const app = express();
const PORT = process.env.PORT || 8080;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:3000";


app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());


app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/api/posts", posts);


// Basic error handler
app.use((err, _req, res, _next) => {
console.error(err);
res.status(500).json({ error: "Internal Server Error" });
});


app.listen(PORT, () => {
console.log(`API running → http://localhost:${PORT}`);
});