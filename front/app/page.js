export default function HomePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fdf6ec", 
      }}
    >
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: "bold",
          marginBottom: "1rem",
          color: "#000", 
        }}
      >
        Welcome to BunnyHub 🐰
      </h1>
      <p style={{ fontSize: "1.25rem", color: "#000" }}>
        A place to learn and share about pet rabbits
      </p>
    </div>
  );
}
