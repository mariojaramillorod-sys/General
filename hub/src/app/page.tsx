"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";

const projects = [
  {
    key: "respuesta-automatica",
    name: "Agente de Respuesta",
    description: "Agente inteligente para responder automáticamente dudas de compradores sobre stock, guías de envío y pedidos.",
    url: "/proyectos/respuesta-automatica",
    color: "#10B981",
    tag: "ARA-001 · IA",
    icon: "🤖",
  },
];

export default function HubPage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setUserEmail(data.user?.email ?? null);
    });
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <main style={{ minHeight: "100vh", padding: "0", background: "#f8fafc" }}>
      {/* Header */}
      <header style={{
        background: "#fff",
        borderBottom: "1px solid var(--border)",
        padding: "20px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "var(--marito)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18,
          }}>
            🧩
          </div>
          <div>
            <h1 style={{ fontSize: 16, fontWeight: 700, color: "var(--fg)", lineHeight: 1.2 }}>
              Marito Company PM Tools
            </h1>
            <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
              Herramientas internas de Producto
            </p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {userEmail && (
            <>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>{userEmail}</span>
              <button
                onClick={handleLogout}
                style={{
                  fontSize: 12, fontWeight: 600,
                  color: "var(--muted)",
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  padding: "6px 12px",
                  cursor: "pointer",
                }}
              >
                Salir
              </button>
            </>
          )}
        </div>
      </header>

      {/* Grid */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 24px" }}>

        {/* Proyectos section */}
        <div>
          <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 20, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>
            Proyectos Activos
          </p>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 20,
          }}>
            {projects.map((project) => (
              <a
                key={project.key}
                href={project.url}
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 14,
                  padding: "24px",
                  textDecoration: "none",
                  display: "block",
                  transition: "box-shadow 0.15s, transform 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "none";
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: `${project.color}15`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22,
                  }}>
                    {project.icon}
                  </div>
                  <span style={{
                    fontSize: 11, fontWeight: 600,
                    color: project.color,
                    background: `${project.color}12`,
                    padding: "3px 8px", borderRadius: 20,
                    marginTop: 4,
                  }}>
                    {project.tag}
                  </span>
                </div>
                <h2 style={{ fontSize: 15, fontWeight: 700, color: "var(--fg)", marginBottom: 6 }}>
                  {project.name}
                </h2>
                <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.5 }}>
                  {project.description}
                </p>
                <div style={{ marginTop: 20, fontSize: 12, fontWeight: 600, color: project.color, display: "flex", alignItems: "center", gap: 4 }}>
                  Ver proyecto →
                </div>
              </a>
            ))}
          </div>
        </div>

        <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 64, textAlign: "center" }}>
          Marito Company · PM Tools · {new Date().getFullYear()}
        </p>
      </div>
    </main>
  );
}
