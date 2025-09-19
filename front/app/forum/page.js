"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ForumPage() {
  const [search, setSearch] = useState("");
  const [posts, setPosts] = useState([]);

  // extrac posts from backend 
  useEffect(() => {
    fetch("http://localhost:8080/api/posts")
      .then((res) => res.json())
      .then(setPosts)
      .catch((err) => console.error("Error fetching posts:", err));
  }, []);

  // search 
  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        padding: "2rem",
        backgroundColor: "#fdf6ec",
        minHeight: "100vh",
        color: "#000",
      }}
    >
      {/* search + button */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "1.5rem",
        }}
      >
        <h2 style={{ margin: 0 }}>Forum</h2>
        <div style={{ display: "flex", gap: "1rem" }}>
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              background: "#fff",
              color: "#000",
              border: "1px solid #ccc",
              borderRadius: "4px",
              padding: "0.5rem",
            }}
          />
          <Link
            href="/forum/new"
            style={{
              background: "#add8e6",
              color: "#000",
              border: "1px solid #87ceeb",
              borderRadius: "4px",
              padding: "0.5rem 1rem",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            + Create New Post
          </Link>
        </div>
      </div>

      {/* posts list */}
      <ul style={{ listStyle: "disc", paddingLeft: "1.5rem" }}>
        {filteredPosts.map((p) => (
          <li key={p.id}>
            <Link
              href={`/forum/${p.id}`}
              style={{ color: "#000", textDecoration: "none" }}
            >
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
