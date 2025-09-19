export default function BreedsPage() {
  const breeds = [
    {
      name: "Holland Lop",
      origin: "Netherlands",
      length: "25–35 cm",
      weight: "1.5–2 kg",
      description: "Holland Lops are small, friendly rabbits with floppy ears, popular as pets.",
      image:
        "https://consensus.app/home/wp-content/uploads/2024/12/Holland-Lop-Bunnies-Are-They-Good-Pets.webp",
    },
    {
      name: "Netherland Dwarf",
      origin: "Netherlands",
      length: "20–25 cm",
      weight: "0.5–1.1 kg",
      description: "One of the smallest breeds, energetic and curious, but can be shy at first.",
      image:
        "https://image.petmd.com/files/styles/863x625/public/2023-08/netherland.dwarf_.jpg",
    },
    {
      name: "Mini Rex",
      origin: "France",
      length: "25–30 cm",
      weight: "1.4–2 kg",
      description: "Mini Rex rabbits are known for their plush, velvety fur and gentle temperament.",
      image:
        "https://img.hobbyfarms.com/mini-rex-scaled.jpeg",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "1.5rem",
        padding: "2rem",
        backgroundColor: "#fdf6ec",
      }}
    >
      {breeds.map((b) => (
        <div
          key={b.name}
          style={{
            backgroundColor: "#fff",
            border: "1px solid #ddd",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            overflow: "hidden",
            color: "#000",
          }}
        >
          <img
            src={b.image}
            alt={b.name}
            style={{ width: "100%", height: "180px", objectFit: "cover" }}
          />
          <div style={{ padding: "1rem" }}>
            <h3
              style={{
                margin: "0 0 0.5rem 0",
                fontSize: "1.25rem",
                fontWeight: "bold",
                color: "#000",
              }}
            >
              {b.name}
            </h3>
            <p style={{ margin: "0.25rem 0", fontSize: "0.9rem" }}>
              <strong>Origin:</strong> {b.origin}
            </p>
            <p style={{ margin: "0.25rem 0", fontSize: "0.9rem" }}>
              <strong>Length:</strong> {b.length}
            </p>
            <p style={{ margin: "0.25rem 0", fontSize: "0.9rem" }}>
              <strong>Weight:</strong> {b.weight}
            </p>
            <p style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
              {b.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}