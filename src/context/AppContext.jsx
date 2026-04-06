import { createContext, useContext, useState, useMemo, useCallback } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { SEED_TRANSACTIONS } from "../data/mockData";
import { exportToCSV } from "../utils/formatters";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  /* ── Persisted state ── */
  const [dark,  setDark]  = useLocalStorage("ff_dark",  true);
  const [role,  setRole]  = useLocalStorage("ff_role",  "admin");
  const [txns,  setTxns]  = useLocalStorage("ff_txns",  SEED_TRANSACTIONS);

  /* ── UI state ── */
  const [tab,       setTab]       = useState("dashboard");
  const [search,    setSearch]    = useState("");
  const [fType,     setFType]     = useState("all");
  const [fCat,      setFCat]      = useState("all");
  const [sortField, setSortField] = useState("date");
  const [sortDir,   setSortDir]   = useState("desc");
  const [modal,     setModal]     = useState(false);
  const [editTxn,   setEditTxn]   = useState(null);
  const [sidebar,   setSidebar]   = useState(false);
  const [toasts,    setToasts]    = useState([]);
  const [page,      setPage]      = useState(1);

  const PER_PAGE = 10;
  const isAdmin  = role === "admin";

  /* ── Toast helper ── */
  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  /* ── Stats ── */
  const stats = useMemo(() => {
    const income   = txns.filter((t) => t.type === "income").reduce((a, t) => a + t.amount, 0);
    const expenses = txns.filter((t) => t.type === "expense").reduce((a, t) => a + t.amount, 0);
    const balance  = income - expenses;
    const savingsRate = income ? ((balance / income) * 100).toFixed(1) : 0;
    return { income, expenses, balance, savingsRate };
  }, [txns]);

  /* ── Category breakdown ── */
  const catData = useMemo(() => {
    const map = {};
    txns
      .filter((t) => t.type === "expense")
      .forEach((t) => { map[t.category] = (map[t.category] || 0) + t.amount; });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [txns]);

  /* ── Filtered + sorted transactions ── */
  const filtered = useMemo(() => {
    let d = [...txns];
    if (fType !== "all") d = d.filter((t) => t.type === fType);
    if (fCat  !== "all") d = d.filter((t) => t.category === fCat);
    if (search) {
      const q = search.toLowerCase();
      d = d.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.date.includes(q)
      );
    }
    d.sort((a, b) => {
      let va = a[sortField], vb = b[sortField];
      if (sortField === "amount") { va = +va; vb = +vb; }
      return sortDir === "asc" ? (va < vb ? -1 : 1) : (va > vb ? -1 : 1);
    });
    return d;
  }, [txns, fType, fCat, search, sortField, sortDir]);

  const paginated   = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages  = Math.ceil(filtered.length / PER_PAGE);
  const allCats     = [...new Set(txns.map((t) => t.category))].sort();

  /* ── Sort ── */
  const doSort = useCallback((field) => {
    setSortField((prev) => {
      if (prev === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      else { setSortField(field); setSortDir("desc"); }
      return field;
    });
    setPage(1);
  }, []);

  /* ── CRUD ── */
  const saveTxn = useCallback((form) => {
    const entry = { ...form, amount: +form.amount };
    if (editTxn) {
      setTxns((p) => p.map((t) => (t.id === editTxn.id ? { ...t, ...entry } : t)));
      addToast("Transaction updated ✓", "success");
    } else {
      setTxns((p) => [{ ...entry, id: Date.now() }, ...p]);
      addToast("Transaction added ✓", "success");
    }
    setModal(false);
    setEditTxn(null);
  }, [editTxn, setTxns, addToast]);

  const deleteTxn = useCallback((id) => {
    setTxns((p) => p.filter((t) => t.id !== id));
    addToast("Transaction deleted", "info");
  }, [setTxns, addToast]);

  const openAdd = useCallback(() => {
    setEditTxn(null);
    setModal(true);
  }, []);

  const openEdit = useCallback((txn) => {
    setEditTxn(txn);
    setModal(true);
  }, []);

  const doExport = useCallback(() => {
    exportToCSV(txns);
    addToast("CSV exported ✓", "success");
  }, [txns, addToast]);

  const goTab = useCallback((t) => {
    setTab(t);
    setSidebar(false);
    setPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setSearch("");
    setFType("all");
    setFCat("all");
    setSortField("date");
    setSortDir("desc");
    setPage(1);
  }, []);

  return (
    <AppContext.Provider
      value={{
        /* theme / role */
        dark, setDark, role, setRole, isAdmin,
        /* nav */
        tab, goTab, sidebar, setSidebar,
        /* data */
        txns, stats, catData, filtered, paginated, totalPages,
        allCats, page, setPage, PER_PAGE,
        /* filters */
        search, setSearch, fType, setFType, fCat, setFCat,
        sortField, sortDir, doSort, resetFilters,
        /* modal */
        modal, setModal, editTxn, openAdd, openEdit,
        /* actions */
        saveTxn, deleteTxn, doExport,
        /* toasts */
        toasts, addToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
