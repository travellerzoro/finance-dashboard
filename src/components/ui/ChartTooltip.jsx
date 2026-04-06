import { fmtShort } from "../../utils/formatters";

export function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--surf)",
      border: "1px solid var(--border)",
      borderRadius: 12,
      padding: "10px 14px",
      fontFamily: "var(--font-body)",
      boxShadow: "var(--shadow-lg)",
    }}>
      {label && (
        <div style={{ color: "var(--muted)", fontSize: 11, marginBottom: 7, letterSpacing: 1, textTransform: "uppercase" }}>
          {label}
        </div>
      )}
      {payload.map((p, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, margin: "3px 0" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.color, flexShrink: 0 }} />
          <span style={{ color: "var(--muted2)", fontSize: 12 }}>{p.name}:</span>
          <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: p.color, fontSize: 13 }}>
            {fmtShort(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={{
      background: "var(--surf)",
      border: "1px solid var(--border)",
      borderRadius: 12,
      padding: "10px 14px",
      boxShadow: "var(--shadow-lg)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--muted2)", marginBottom: 4 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: d.payload.fill, flexShrink: 0 }} />
        {d.name}
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: d.payload.fill, fontSize: 15 }}>
        {fmtShort(d.value)}
      </div>
    </div>
  );
}
