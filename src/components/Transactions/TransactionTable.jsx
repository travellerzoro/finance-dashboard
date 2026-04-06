import { useApp } from "../../context/AppContext";
import { fmtINR } from "../../utils/formatters";
import { CATEGORY_COLORS } from "../../data/mockData";
import Icon from "../ui/Icon";

export default function TransactionTable() {
  const { paginated, sortField, sortDir, doSort, isAdmin, openEdit, deleteTxn } = useApp();

  const TH = ({ field, label, align = "left" }) => (
    <th
      onClick={() => doSort(field)}
      style={{
        textAlign: align, fontSize: 10, textTransform: "uppercase",
        letterSpacing: "1.5px", color: "var(--muted)", fontWeight: 500,
        padding: "10px 18px", borderBottom: "1px solid var(--border)",
        background: "var(--surf2)", cursor: "pointer", userSelect: "none",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
        {label}
        {sortField === field && (
          <Icon name={sortDir === "desc" ? "sortDown" : "sortUp"} size={11} color="var(--gold)" />
        )}
      </span>
    </th>
  );

  if (paginated.length === 0) return null;

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 620 }}>
        <thead>
          <tr>
            <TH field="date"        label="Date" />
            <TH field="description" label="Description" />
            <TH field="category"    label="Category" />
            <TH field="type"        label="Type" />
            <TH field="amount"      label="Amount" align="right" />
            {isAdmin && (
              <th style={{ textAlign: "center", fontSize: 10, textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--muted)", fontWeight: 500, padding: "10px 18px", borderBottom: "1px solid var(--border)", background: "var(--surf2)" }}>
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {paginated.map((t) => {
            const catColor = CATEGORY_COLORS[t.category] || "#64748b";
            return (
              <tr
                key={t.id}
                style={{ borderBottom: "1px solid var(--border)", transition: "background .15s", cursor: "default" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surf2)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <td style={{ padding: "13px 18px", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--muted)", whiteSpace: "nowrap" }}>
                  {t.date}
                </td>
                <td style={{ padding: "13px 18px", fontSize: 13, fontWeight: 500, color: "var(--text)", maxWidth: 220 }}>
                  {t.description}
                </td>
                <td style={{ padding: "13px 18px" }}>
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: 5,
                    padding: "3px 10px", borderRadius: 20,
                    fontSize: 11, fontWeight: 500,
                    background: `${catColor}22`, color: catColor,
                    whiteSpace: "nowrap",
                  }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: catColor }} />
                    {t.category}
                  </span>
                </td>
                <td style={{ padding: "13px 18px" }}>
                  <span style={{
                    display: "inline-block", padding: "2px 8px", borderRadius: 5,
                    fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1,
                    background: t.type === "income" ? "rgba(16,185,129,.13)" : "rgba(239,68,68,.11)",
                    color: t.type === "income" ? "var(--green)" : "var(--red)",
                  }}>
                    {t.type}
                  </span>
                </td>
                <td style={{ padding: "13px 18px", textAlign: "right", fontFamily: "var(--font-mono)", fontWeight: 600, color: t.type === "income" ? "var(--green)" : "var(--red)", whiteSpace: "nowrap" }}>
                  {t.type === "income" ? "+" : "−"}{fmtINR(t.amount)}
                </td>
                {isAdmin && (
                  <td style={{ padding: "13px 18px", textAlign: "center" }}>
                    <button
                      onClick={() => openEdit(t)}
                      style={{ background: "none", border: "1px solid var(--border)", borderRadius: 7, padding: "4px 11px", color: "var(--muted2)", cursor: "pointer", fontSize: 12, marginRight: 6, transition: "all .2s", fontFamily: "var(--font-body)" }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted2)"; }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTxn(t.id)}
                      style={{ background: "none", border: "1px solid rgba(239,68,68,.25)", borderRadius: 7, padding: "4px 11px", color: "var(--red)", cursor: "pointer", fontSize: 12, fontFamily: "var(--font-body)", transition: "all .2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239,68,68,.08)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
                    >
                      Del
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
