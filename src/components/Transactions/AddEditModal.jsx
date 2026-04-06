import { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { ALL_CATEGORIES } from "../../data/mockData";
import Icon from "../ui/Icon";

const today = () => new Date().toISOString().split("T")[0];

const EMPTY_FORM = { date: today(), description: "", amount: "", category: "Freelance", type: "income" };

export default function AddEditModal() {
  const { modal, setModal, editTxn, saveTxn } = useApp();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  /* Sync form when editing */
  useEffect(() => {
    if (editTxn) {
      setForm({
        date: editTxn.date,
        description: editTxn.description,
        amount: String(editTxn.amount),
        category: editTxn.category,
        type: editTxn.type,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editTxn, modal]);

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = "Required";
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) e.amount = "Enter a valid amount";
    if (!form.date) e.date = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    saveTxn(form);
  };

  const inp = (hasErr) => ({
    width: "100%",
    background: "var(--surf2)",
    border: `1px solid ${hasErr ? "var(--red)" : "var(--border)"}`,
    borderRadius: 10,
    padding: "10px 13px",
    color: "var(--text)",
    fontFamily: "var(--font-body)",
    fontSize: 14,
    outline: "none",
    transition: "border-color .2s",
  });

  if (!modal) return null;

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && setModal(false)}
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,.75)",
        backdropFilter: "blur(6px)", display: "flex",
        alignItems: "center", justifyContent: "center",
        zIndex: 9000, padding: 16,
      }}
    >
      <div
        className="scale-in"
        style={{
          background: "var(--surf)",
          border: "1px solid var(--border)",
          borderRadius: 20, padding: "28px 26px",
          width: "100%", maxWidth: 430,
          boxShadow: "var(--shadow-lg)",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ fontFamily: "var(--font-head)", fontSize: 18, fontWeight: 700, color: "var(--text)" }}>
            {editTxn ? "Edit Transaction" : "New Transaction"}
          </h2>
          <button
            onClick={() => setModal(false)}
            style={{ background: "var(--surf2)", border: "1px solid var(--border)", borderRadius: 8, width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <Icon name="close" size={16} color="var(--muted)" />
          </button>
        </div>

        {/* Description */}
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "var(--muted)", display: "block", marginBottom: 6 }}>
            Description
          </label>
          <input
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
            onBlur={(e) => (e.target.style.borderColor = errors.description ? "var(--red)" : "var(--border)")}
            placeholder="e.g. Freelance Payment"
            style={inp(errors.description)}
          />
          {errors.description && <p style={{ fontSize: 11, color: "var(--red)", marginTop: 4 }}>{errors.description}</p>}
        </div>

        {/* Amount + Date */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
          <div>
            <label style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "var(--muted)", display: "block", marginBottom: 6 }}>Amount (₹)</label>
            <input
              type="number" min="1"
              value={form.amount}
              onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
              onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
              onBlur={(e) => (e.target.style.borderColor = errors.amount ? "var(--red)" : "var(--border)")}
              placeholder="0"
              style={inp(errors.amount)}
            />
            {errors.amount && <p style={{ fontSize: 11, color: "var(--red)", marginTop: 4 }}>{errors.amount}</p>}
          </div>
          <div>
            <label style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "var(--muted)", display: "block", marginBottom: 6 }}>Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
              onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
              style={inp(errors.date)}
            />
          </div>
        </div>

        {/* Category + Type */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
          <div>
            <label style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "var(--muted)", display: "block", marginBottom: 6 }}>Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              style={{ ...inp(false), cursor: "pointer", appearance: "auto" }}
            >
              {ALL_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: "var(--muted)", display: "block", marginBottom: 6 }}>Type</label>
            {/* Toggle buttons */}
            <div style={{ display: "flex", gap: 6 }}>
              {["income", "expense"].map((t) => (
                <button
                  key={t}
                  onClick={() => setForm((p) => ({ ...p, type: t }))}
                  style={{
                    flex: 1, padding: "9px 4px", borderRadius: 9, cursor: "pointer",
                    fontSize: 12, fontWeight: 600, textTransform: "capitalize",
                    fontFamily: "var(--font-body)",
                    border: `1px solid ${form.type === t ? (t === "income" ? "rgba(16,185,129,.4)" : "rgba(239,68,68,.4)") : "var(--border)"}`,
                    background: form.type === t ? (t === "income" ? "rgba(16,185,129,.13)" : "rgba(239,68,68,.11)") : "var(--surf2)",
                    color: form.type === t ? (t === "income" ? "var(--green)" : "var(--red)") : "var(--muted2)",
                    transition: "all .18s",
                  }}
                >
                  {t === "income" ? "↑" : "↓"} {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button
            onClick={() => setModal(false)}
            style={{
              background: "var(--surf2)", border: "1px solid var(--border)",
              borderRadius: 10, padding: "10px 18px",
              color: "var(--muted2)", fontFamily: "var(--font-head)",
              fontSize: 13, cursor: "pointer", transition: "all .2s",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              background: "linear-gradient(135deg, var(--gold), var(--gold2))",
              border: "none", borderRadius: 10, padding: "10px 24px",
              color: "#0a0f1e", fontFamily: "var(--font-head)",
              fontSize: 13, fontWeight: 700, cursor: "pointer",
              transition: "opacity .2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            {editTxn ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
