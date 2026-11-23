import type { Metadata } from "next";

/**
 * The bootcamp and the club each have their own root layout, so a missing page has none to borrow:
 * this one brings its own document.
 */
export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#080808",
          color: "#f1efe9",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
        }}
      >
        <main>
          <p style={{ opacity: 0.6, letterSpacing: "0.12em", fontSize: 13 }}>404</p>
          <h1 style={{ fontWeight: 500, margin: "8px 0 24px" }}>Esta página no existe.</h1>
          <a href="/" style={{ color: "#d9b46a" }}>
            Ir al bootcamp
          </a>
        </main>
      </body>
    </html>
  );
}
