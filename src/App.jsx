import React, { useMemo, useState } from "react";
import {
  Bell,
  ChevronDown,
  Download,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  ArrowUpRight,
} from "lucide-react";
import { initialBuyers, nav } from "./data";
import {
  Overview,
  BuyerPage,
  WorkflowPage,
  pageDescription,
} from "./components/DashboardSections";

export default function App() {
  const [page, setPage] = useState("Overview");
  const [buyers, setBuyers] = useState(initialBuyers);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [form, setForm] = useState({
    name: "",
    contact: "",
    email: "",
    country: "",
    type: "Business",
  });
  const filtered = useMemo(
    () =>
      buyers.filter(
        (b) =>
          `${b.name} ${b.contact} ${b.email} ${b.country}`
            .toLowerCase()
            .includes(query.toLowerCase()) &&
          (statusFilter === "All" || b.status === statusFilter),
      ),
    [buyers, query, statusFilter],
  );
  const exportCsv = () => {
    const rows = [
      [
        "Company / buyer",
        "Contact",
        "Email",
        "Country",
        "Type",
        "Email status",
        "Source",
      ],
      ...filtered.map((b) => [
        b.name,
        b.contact,
        b.email,
        b.country,
        b.type,
        b.status,
        b.source,
      ]),
    ];
    const csv = rows
      .map((r) =>
        r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "buyer-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  };
  const addBuyer = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setBuyers([
      {
        ...form,
        id: Date.now(),
        status: "Pending",
        source: "Manual",
        date: "Today",
      },
      ...buyers,
    ]);
    setForm({
      name: "",
      contact: "",
      email: "",
      country: "",
      type: "Business",
    });
    setShowAdd(false);
    setPage("Lead management");
  };
  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">R</div>
          <div>
            <b>resonance</b>
            <span>BUYER INTELLIGENCE</span>
          </div>
          <button className="mobile-close" onClick={() => setMobileNav(false)}>
            <X size={18} />
          </button>
        </div>
        <div className="workspace">
          <div className="workspace-icon">SB</div>
          <div>
            <b>Singing Bowls Export</b>
            <span>Workspace</span>
          </div>
          <ChevronDown size={15} />
        </div>
        <div className="nav-caption">WORKSPACE</div>
        <nav>
          {nav.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${page === item.label ? "active" : ""}`}
              onClick={() => {
                setPage(item.label);
                setMobileNav(false);
              }}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
              {item.label === "Lead management" && <em>{buyers.length}</em>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="nav-caption">PREFERENCES</div>
          <button className="nav-item" onClick={() => setPage("Settings")}>
            <Settings size={18} />
            <span>Settings</span>
          </button>
          <div className="help-card">
            <div className="help-icon">✦</div>
            <b>Need a hand?</b>
            <p>Explore the buyer workflow guide.</p>
            <button
              onClick={() =>
                alert(
                  "Workflow guide: Discover → Extract → Validate → Classify → Send → Track.",
                )
              }
            >
              View guide <ArrowUpRight size={13} />
            </button>
          </div>
          <div className="profile">
            <div className="avatar">AK</div>
            <div>
              <b>Abhijith K.</b>
              <span>Workspace admin</span>
            </div>
            <MoreHorizontal size={18} />
          </div>
        </div>
      </aside>
      {mobileNav && (
        <div className="scrim" onClick={() => setMobileNav(false)} />
      )}
      <main className="main-area">
        <header className="topbar">
          <button className="menu-toggle" onClick={() => setMobileNav(true)}>
            <Menu size={20} />
          </button>
          <div className="crumb">
            Workspace <span>/</span> <b>{page}</b>
          </div>
          <div className="top-actions">
            <div className="top-date">Thursday, 31 December 2026</div>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={18} />
              <i />
            </button>
            <div className="avatar small">AK</div>
          </div>
        </header>
        <div className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">
                EXPORT OPERATIONS <span>•</span> API 3
              </div>
              <h1>{page === "Overview" ? "Buyer discovery overview" : page}</h1>
              <p>
                {page === "Overview"
                  ? "A clear view of your international buyer pipeline and outreach activity."
                  : pageDescription(page)}
              </p>
            </div>
            <div className="heading-actions">
              <button className="btn btn-light" onClick={exportCsv}>
                <Download size={16} /> Export CSV
              </button>
              <button
                className="btn btn-primary"
                onClick={() => setShowAdd(true)}
              >
                <Plus size={16} /> Add buyer
              </button>
            </div>
          </div>
          {page === "Overview" ? (
            <Overview
              buyers={buyers}
              onView={() => setPage("Lead management")}
              onAdd={() => setShowAdd(true)}
            />
          ) : page === "Lead management" || page === "Buyer discovery" ? (
            <BuyerPage
              buyers={filtered}
              query={query}
              setQuery={setQuery}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              onAdd={() => setShowAdd(true)}
              onExport={exportCsv}
              title={page}
            />
          ) : (
            <WorkflowPage page={page} buyers={buyers} />
          )}
          <footer>
            Resonance <span>•</span> Buyer discovery & email marketing{" "}
            <span className="footer-right">Demo workspace · Sample data</span>
          </footer>
        </div>
      </main>
      {showAdd && (
        <div className="modal-backdrop" onClick={() => setShowAdd(false)}>
          <form
            className="modal"
            onSubmit={addBuyer}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <span className="eyebrow">NEW RECORD</span>
                <h2>Add a buyer</h2>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => setShowAdd(false)}
              >
                <X size={18} />
              </button>
            </div>
            <p className="modal-copy">
              Add a potential international buyer to your review list.
            </p>
            <label>
              Company / buyer name *
              <input
                required
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                placeholder="e.g. Harmony Wellness Studio"
              />
            </label>
            <label>
              Contact person
              <input
                value={form.contact}
                onChange={(e) => setField("contact", e.target.value)}
                placeholder="Full name"
              />
            </label>
            <label>
              Email address *
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                placeholder="name@company.com"
              />
            </label>
            <div className="form-row">
              <label>
                Country
                <input
                  value={form.country}
                  onChange={(e) => setField("country", e.target.value)}
                  placeholder="Country"
                />
              </label>
              <label>
                Buyer type
                <select
                  value={form.type}
                  onChange={(e) => setField("type", e.target.value)}
                >
                  <option>Business</option>
                  <option>Individual</option>
                </select>
              </label>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setShowAdd(false)}
              >
                Cancel
              </button>
              <button className="btn btn-primary" type="submit">
                <Plus size={15} /> Save buyer
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
``;
