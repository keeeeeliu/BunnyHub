"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewPostPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return alert("Title cannot be empty!");

    const res = await fetch("http://localhost:8080/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    if (!res.ok) return alert("Failed to create post");
    await res.json();
    router.push("/forum");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fdf6ec",
        padding: "2rem",
        color: "#000",
      }}
    >
      <h2 style={{ marginBottom: "1rem" }}>Create New Post</h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          maxWidth: "500px",
        }}
      >
        <input
          type="text"
          placeholder="Post title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            background: "#fff",
            color: "#000",
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "0.5rem",
          }}
        />
        <textarea
          placeholder="Write your post..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          style={{
            background: "#fff",
            color: "#000",
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "0.5rem",
          }}
        />
        <button
          type="submit"
          style={{
            background: "#add8e6",
            color: "#000",
            border: "1px solid #87ceeb",
            borderRadius: "4px",
            padding: "0.5rem 1rem",
            fontWeight: "bold",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
