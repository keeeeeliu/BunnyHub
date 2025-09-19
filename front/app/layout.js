import "./globals.css";

export const metadata = {
  title: "BunnyHub",
  description: "A place to learn and share about pet rabbits",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: "#fdf6ec" }}>
        <nav
          style={{
            display: "flex",
            justifyContent: "flex-end", 
            gap: "1.5rem",
            padding: "1rem 2rem",
            backgroundColor: "#fdf6ec",
          }}
        >
          <a href="/" style={{ color: "#000", textDecoration: "none" }}>Home</a>
          <a href="/breeds" style={{ color: "#000", textDecoration: "none" }}>Breeds</a>
          <a href="/forum" style={{ color: "#000", textDecoration: "none" }}>Forum</a>
        </nav>

        <main>{children}</main>
      </body>
    </html>
  );
}
