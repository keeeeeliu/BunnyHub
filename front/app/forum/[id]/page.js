"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ForumDetailPage({ params }) {
  const { id } = params;
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch(`http://localhost:8080/api/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data);
        setTitle(data.title || "");
        setContent(data.content || "");
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching post:", err);
        setLoading(false);
      });
  }, [id]);

  async function handleUpdate() {
    const res = await fetch(`http://localhost:8080/api/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    if (res.ok) {
      alert("Post updated!");
      setEditing(false);
      const updated = await res.json();
      console.log("Update result:", updated);
      router.refresh(); 
    } else {
      alert("Failed to update post");
    }
  }

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this post?")) return;
    const res = await fetch(`http://localhost:8080/api/posts/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      alert("Post deleted!");
      router.push("/forum");
    } else {
      alert("Failed to delete post");
    }
  }

  if (loading) return <p style={{ padding: "2rem" }}>Loading...</p>;
  if (!post || post.error)
    return <p style={{ padding: "2rem" }}>Post not found.</p>;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fdf6ec",
        padding: "2rem",
        color: "#000",
      }}
    >
      {editing ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input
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
          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={handleUpdate}
              style={{
                background: "#add8e6",
                color: "#000",
                border: "1px solid #87ceeb",
                borderRadius: "4px",
                padding: "0.5rem 1rem",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Save
            </button>
            <button
              onClick={() => setEditing(false)}
              style={{
                background: "#eee",
                color: "#000",
                border: "1px solid #ccc",
                borderRadius: "4px",
                padding: "0.5rem 1rem",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
            {post.title}
          </h2>
          <p style={{ marginTop: "1rem", fontSize: "1.1rem" }}>{post.content}</p>
          <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#333" }}>
            Created: {post.createdAt || "Unknown"}
          </p>

          <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
            <button
              onClick={() => setEditing(true)}
              style={{
                background: "#add8e6",
                color: "#000",
                border: "1px solid #87ceeb",
                borderRadius: "4px",
                padding: "0.5rem 1rem",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              style={{
                background: "#f88",
                color: "#000",
                border: "1px solid #e66",
                borderRadius: "4px",
                padding: "0.5rem 1rem",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
