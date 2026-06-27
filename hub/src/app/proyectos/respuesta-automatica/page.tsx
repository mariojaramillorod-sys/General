"use client";

import { useState } from "react";

export default function RespuestaAutomaticaPage() {
  const [ordersPerMonth, setOrdersPerMonth] = useState(500);
  const [activeTab, setActiveTab] = useState<"overview" | "flow" | "impact">("overview");

  // Calculations
  const ticketsPerMonth = Math.round(ordersPerMonth * 0.3); // 30% support rate
  const manualHoursPerMonth = Math.round((ticketsPerMonth * 5) / 60); // 5 mins per ticket
  const savedHoursPerMonth = Math.round(manualHoursPerMonth * 0.7); // 70% automation rate
  const monetarySavings = Math.round(savedHoursPerMonth * 8.5); // $8.5 USD hourly virtual assistant rate

  return (
    <main style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "var(--font-sans, system-ui, sans-serif)", color: "#1e293b" }}>
      {/* Header */}
      <header style={{
        background: "#ffffff",
        borderBottom: "1px solid #e2e8f0",
        padding: "16px 32px",
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}>
        <a href="/" style={{ fontSize: 13, color: "#64748b", textDecoration: "none", fontWeight: 500 }}>
          ← Marito Company PM Tools
        </a>
        <span style={{ color: "#cbd5e1" }}>/</span>
        <span style={{ fontSize: 13, color: "#0f172a", fontWeight: 600 }}>Agente de Respuesta Automática</span>
      </header>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px" }}>
        {/* Project Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <span style={{
              fontSize: 11, fontWeight: 700, background: "#d1fae5",
              color: "#065f46", padding: "4px 10px", borderRadius: 20,
            }}>
              ARA-001
            </span>
            <span style={{
              fontSize: 11, fontWeight: 700, background: "#dbeafe",
              color: "#1e40af", padding: "4px 10px", borderRadius: 20,
            }}>
              Fase: Discovery & Definición
            </span>
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "#0f172a", marginBottom: 8, letterSpacing: "-0.025em" }}>
            Agente de Respuesta Automática a Clientes
          </h1>
          <p style={{ fontSize: 16, color: "#64748b", lineHeight: 1.6, maxWidth: 800 }}>
            Agente inteligente integrado a los sistemas de Marito Company que atiende automáticamente
            las consultas de los compradores sobre stock, estado de sus guías de envío y detalles de pedidos,
            reduciendo radicalmente el tiempo de respuesta.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: "flex", gap: 8, borderBottom: "1px solid #e2e8f0", marginBottom: 32 }}>
          {[
            { id: "overview", label: "Descripción General" },
            { id: "flow", label: "Flujo AS-IS vs TO-BE" },
            { id: "impact", label: "Calculadora de Impacto" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                background: "none",
                border: "none",
                padding: "12px 16px",
                fontSize: 14,
                fontWeight: 600,
                color: activeTab === tab.id ? "#10b981" : "#64748b",
                borderBottom: activeTab === tab.id ? "2px solid #10b981" : "2px solid transparent",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        {activeTab === "overview" && (
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
            {/* Left Column: Objectives & Painpoints */}
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div style={{ background: "#ffffff", padding: 24, borderRadius: 16, border: "1px solid #e2e8f0" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 12 }}>🎯 Objetivos del Proyecto</h3>
                <ul style={{ paddingLeft: 20, margin: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: 14, lineHeight: 1.5, color: "#475569" }}>
                  <li><strong>Reducción de FRT (First Response Time):</strong> Disminuir el tiempo de primera respuesta a menos de 2 minutos para el 90% de las consultas comunes.</li>
                  <li><strong>Tasa de Automatización:</strong> Lograr que el 70% de las dudas recurrentes sobre rastreo y stock se resuelvan sin intervención humana.</li>
                  <li><strong>Mejora de la Conversión y Retención:</strong> Incrementar la confianza del comprador final, resultando en una reducción de cancelaciones y disputas por retraso de atención.</li>
                </ul>
              </div>

              <div style={{ background: "#ffffff", padding: 24, borderRadius: 16, border: "1px solid #e2e8f0" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 12 }}>🚨 Puntos de Dolor Actuales (Painpoints)</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ padding: 12, background: "#fef2f2", borderRadius: 10, borderLeft: "4px solid #ef4444" }}>
                    <h4 style={{ fontSize: 13, fontWeight: 700, color: "#991b1b", margin: "0 0 4px 0" }}>Bajo tiempo de respuesta en horas pico</h4>
                    <p style={{ fontSize: 13, color: "#7f1d1d", margin: 0 }}>Los compradores esperan más de 4 horas para saber si su producto fue enviado o si hay stock.</p>
                  </div>
                  <div style={{ padding: 12, background: "#fef2f2", borderRadius: 10, borderLeft: "4px solid #ef4444" }}>
                    <h4 style={{ fontSize: 13, fontWeight: 700, color: "#991b1b", margin: "0 0 4px 0" }}>Carga operativa insostenible</h4>
                    <p style={{ fontSize: 13, color: "#7f1d1d", margin: 0 }}>Los suppliers pasan hasta el 80% de su tiempo copiando números de guía desde Marito Company para enviarlos manualmente por chat.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Metadata & Links */}
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div style={{ background: "#ffffff", padding: 20, borderRadius: 16, border: "1px solid #e2e8f0" }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 12 }}>Ficha Técnica</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#64748b" }}>Célula:</span>
                    <span style={{ fontWeight: 600, color: "#0f172a" }}>Supplier Success</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#64748b" }}>Owner/PM:</span>
                    <span style={{ fontWeight: 600, color: "#0f172a" }}>Mario (PO)</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#64748b" }}>Firma Kickoff:</span>
                    <span style={{ fontWeight: 600, color: "#0f172a" }}>27/06/2026</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#64748b" }}>Estado:</span>
                    <span style={{ fontWeight: 600, color: "#3b82f6" }}>Discovery</span>
                  </div>
                </div>
              </div>

              <div style={{ background: "#ffffff", padding: 20, borderRadius: 16, border: "1px solid #e2e8f0" }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 12 }}>Enlaces y Recursos</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13 }}>
                  <a href="https://marito-company.atlassian.net/browse/ARA-001" target="_blank" style={{ color: "#10b981", textDecoration: "none", fontWeight: 500 }}>
                    🔗 Épica Jira: ARA-001
                  </a>
                  <a href="https://figma.com/file/marito-company/ara-design" target="_blank" style={{ color: "#10b981", textDecoration: "none", fontWeight: 500 }}>
                    🎨 Canvas de Diseño Figma
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "flow" && (
          <div style={{ background: "#ffffff", padding: 24, borderRadius: 16, border: "1px solid #e2e8f0" }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", marginBottom: 20 }}>Comparación de Flujo de Operaciones</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              {/* AS-IS */}
              <div style={{ padding: 20, background: "#f8fafc", borderRadius: 12, border: "1px solid #e2e8f0" }}>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: "#ef4444", marginBottom: 12 }}>Flujo Actual (AS-IS) ❌</h4>
                <ol style={{ paddingLeft: 20, margin: 0, display: "flex", flexDirection: "column", gap: 12, fontSize: 13, color: "#475569" }}>
                  <li>El comprador final envía un WhatsApp preguntando por su guía de despacho.</li>
                  <li>El mensaje queda en cola (tiempo de espera de 2 a 6 horas).</li>
                  <li>El operador de soporte del supplier lee el mensaje.</li>
                  <li>El operador inicia sesión en Marito Company, busca la orden por nombre o cédula.</li>
                  <li>El operador copia el número de guía y la transportadora.</li>
                  <li>El operador regresa a WhatsApp y escribe la respuesta manualmente.</li>
                </ol>
              </div>

              {/* TO-BE */}
              <div style={{ padding: 20, background: "#f0fdf4", borderRadius: 12, border: "1px solid #dcfce7" }}>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: "#10b981", marginBottom: 12 }}>Flujo Propuesto (TO-BE)  🚀</h4>
                <ol style={{ paddingLeft: 20, margin: 0, display: "flex", flexDirection: "column", gap: 12, fontSize: 13, color: "#374151" }}>
                  <li>El comprador final envía un mensaje con intención de rastreo a la línea del supplier.</li>
                  <li>El webhook de la API de mensajería notifica al **Agente de IA**.</li>
                  <li>El agente extrae el número de orden o datos del comprador y consulta la API de Marito Company.</li>
                  <li>La API de Marito Company retorna el estado del envío en milisegundos.</li>
                  <li>El Agente genera una respuesta contextualizada usando la plantilla seleccionada por el supplier.</li>
                  <li>El comprador final recibe su respuesta en **menos de 30 segundos**.</li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {activeTab === "impact" && (
          <div style={{ background: "#ffffff", padding: 24, borderRadius: 16, border: "1px solid #e2e8f0" }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>Calculadora de Ahorro e Impacto Proyectado</h3>
            <p style={{ fontSize: 14, color: "#64748b", marginBottom: 24 }}>
              Ajusta el volumen mensual de órdenes del supplier para estimar las horas y costos de soporte que el agente de respuesta automatizará.
            </p>

            <div style={{ background: "#f8fafc", padding: 20, borderRadius: 12, marginBottom: 24 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 700, color: "#334155", marginBottom: 8 }}>
                Órdenes mensuales estimadas: <span style={{ color: "#10b981", fontSize: 16 }}>{ordersPerMonth}</span>
              </label>
              <input
                type="range"
                min="50"
                max="5000"
                step="50"
                value={ordersPerMonth}
                onChange={(e) => setOrdersPerMonth(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#10b981", cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8", marginTop: 4 }}>
                <span>50 órdenes</span>
                <span>5,000 órdenes</span>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              <div style={{ padding: 16, background: "#f1f5f9", borderRadius: 12, textAlign: "center" }}>
                <span style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 4 }}>Tickets Soporte Estimados</span>
                <span style={{ fontSize: 24, fontWeight: 800, color: "#0f172a" }}>{ticketsPerMonth}</span>
                <span style={{ fontSize: 11, color: "#94a3b8", display: "block", marginTop: 4 }}>30% de las órdenes</span>
              </div>
              <div style={{ padding: 16, background: "#f1f5f9", borderRadius: 12, textAlign: "center" }}>
                <span style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 4 }}>Horas Manuales / Mes</span>
                <span style={{ fontSize: 24, fontWeight: 800, color: "#0f172a" }}>{manualHoursPerMonth} hrs</span>
                <span style={{ fontSize: 11, color: "#94a3b8", display: "block", marginTop: 4 }}>5 mins/ticket promedio</span>
              </div>
              <div style={{ padding: 16, background: "#ecfdf5", borderRadius: 12, border: "1px solid #a7f3d0", textAlign: "center" }}>
                <span style={{ fontSize: 12, color: "#065f46", display: "block", marginBottom: 4 }}>Horas Ahorradas / Mes</span>
                <span style={{ fontSize: 24, fontWeight: 800, color: "#059669" }}>{savedHoursPerMonth} hrs</span>
                <span style={{ fontSize: 11, color: "#059669", display: "block", marginTop: 4 }}>70% automatizable</span>
              </div>
              <div style={{ padding: 16, background: "#ecfdf5", borderRadius: 12, border: "1px solid #a7f3d0", textAlign: "center" }}>
                <span style={{ fontSize: 12, color: "#065f46", display: "block", marginBottom: 4 }}>Ahorro Económico Estimado</span>
                <span style={{ fontSize: 24, fontWeight: 800, color: "#059669" }}>${monetarySavings} USD</span>
                <span style={{ fontSize: 11, color: "#059669", display: "block", marginTop: 4 }}>basado en costo asistente virtual</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
