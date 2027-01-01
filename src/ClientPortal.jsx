import { useRef, useState } from "react";

const FAMILY_KPIS = {
  consolidated: {
    label: "Consolidated Family",
    value: "₹1,48,60,000",
    invested: "₹1,09,20,000",
    gain: "+₹39,40,000 (+36.1%)",
    sip: "₹1,35,000 / mo",
    alloc: [
      { label: "Direct Equity MF", pct: 62, color: "#0F3D3E" },
      { label: "Sovereign & Short Debt", pct: 28, color: "#9A5B13" },
      { label: "Gold / Arbitrage", pct: 10, color: "#64748B" },
    ],
  },
  arjun: {
    label: "Arjun Mehta",
    value: "₹96,40,000",
    invested: "₹71,00,000",
    gain: "+₹25,40,000 (+35.8%)",
    sip: "₹85,000 / mo",
    alloc: [
      { label: "Direct Equity MF", pct: 68, color: "#0F3D3E" },
      { label: "Sovereign & Short Debt", pct: 24, color: "#9A5B13" },
      { label: "Gold / Arbitrage", pct: 8, color: "#64748B" },
    ],
  },
  neha: {
    label: "Neha Mehta",
    value: "₹52,20,000",
    invested: "₹38,20,000",
    gain: "+₹14,00,000 (+36.6%)",
    sip: "₹50,000 / mo",
    alloc: [
      { label: "Direct Equity MF", pct: 52, color: "#0F3D3E" },
      { label: "Sovereign & Short Debt", pct: 35, color: "#9A5B13" },
      { label: "Gold / Arbitrage", pct: 13, color: "#64748B" },
    ],
  },
};

const INITIAL_HOLDINGS = [
  {
    id: 1,
    scheme: "Parag Parikh Flexi Cap Fund",
    plan: "Direct",
    health: "In-Form",
    invested: "₹28,50,000",
    current: "₹41,20,000",
    xirr: "17.4%",
    benchmark: "14.2%",
  },
  {
    id: 2,
    scheme: "UTI Nifty 50 Index Fund",
    plan: "Direct",
    health: "On-Track",
    invested: "₹24,00,000",
    current: "₹31,80,000",
    xirr: "13.9%",
    benchmark: "14.0%",
  },
  {
    id: 3,
    scheme: "HDFC Mid-Cap Opportunities",
    plan: "Regular",
    health: "Off-Track",
    invested: "₹16,20,000",
    current: "₹21,40,000",
    xirr: "11.8%",
    benchmark: "14.6%",
  },
  {
    id: 4,
    scheme: "ICICI Prudential Balanced Adv.",
    plan: "Regular",
    health: "Out-of-Form",
    invested: "₹14,50,000",
    current: "₹16,80,000",
    xirr: "8.4%",
    benchmark: "11.2%",
  },
  {
    id: 5,
    scheme: "SBI Short Term Debt Fund",
    plan: "Direct",
    health: "On-Track",
    invested: "₹18,00,000",
    current: "₹22,60,000",
    xirr: "7.6%",
    benchmark: "7.3%",
  },
  {
    id: 6,
    scheme: "Nippon India Gold Savings",
    plan: "Direct",
    health: "In-Form",
    invested: "₹8,00,000",
    current: "₹14,80,000",
    xirr: "14.8%",
    benchmark: "14.5%",
  },
];

const GOALS = [
  {
    id: "retirement",
    title: "Financial Independence",
    year: 2041,
    priority: "High Priority",
    allocated: 8200000,
    target: 45000000,
    activeSip: 75000,
    requiredSip: 92000,
  },
  {
    id: "education",
    title: "Daughter's Higher Education",
    year: 2034,
    priority: "Critical",
    allocated: 3600000,
    target: 12000000,
    activeSip: 35000,
    requiredSip: 40000,
  },
  {
    id: "home",
    title: "Alibaug Second Home",
    year: 2031,
    priority: "Medium",
    allocated: 2100000,
    target: 7500000,
    activeSip: 25000,
    requiredSip: 32000,
  },
  {
    id: "sabbatical",
    title: "Family World Sabbatical",
    year: 2029,
    priority: "Lifestyle",
    allocated: 960000,
    target: 2000000,
    activeSip: 10000,
    requiredSip: 12000,
  },
];

const INITIAL_RECS = [
  {
    id: "REC-2026-14",
    date: "22 Dec 2026 • 11:20 IST",
    action: "Switch",
    instrument: "ICICI Pru Balanced Adv. (Regular → Direct)",
    amount: "₹16,80,000",
    rationale:
      "Regular plan carries 1.08% annual trail commission drag (₹18,144/yr). Phased switch across Q4 FY26 & Q1 FY27 captures ₹1.25L annual LTCG exemption cleanly.",
    acknowledged: false,
  },
  {
    id: "REC-2026-11",
    date: "10 Nov 2026 • 15:40 IST",
    action: "Exit",
    instrument: "HDFC Mid-Cap Opportunities (Regular)",
    amount: "₹6,50,000",
    rationale:
      "Tranche 1 exit to trim mid-cap overlap below 28% IPS threshold and eliminate 0.96% distributor trail drag.",
    acknowledged: true,
  },
  {
    id: "REC-2026-08",
    date: "04 Oct 2026 • 10:05 IST",
    action: "Rebalance",
    instrument: "UTI Nifty 50 Index Fund — Direct",
    amount: "₹4,00,000",
    rationale:
      "Re-deploy bonus surplus into low-cost Direct index core (ER 0.17%) to restore 62% target equity allocation.",
    acknowledged: true,
  },
];

const INVOICES = [
  {
    num: "VT-INV-2026-042",
    model: "Fixed-Fee Retainer",
    period: "FY 2026–27",
    base: "₹45,000",
    gst: "₹8,100",
    total: "₹53,100",
    status: "Paid",
  },
  {
    num: "VT-INV-2025-019",
    model: "Fixed-Fee Retainer",
    period: "FY 2025–26",
    base: "₹45,000",
    gst: "₹8,100",
    total: "₹53,100",
    status: "Paid",
  },
];

const INITIAL_VAULT_DOCS = [
  {
    id: 1,
    type: "IPS PDF",
    title: "Investment Policy Statement",
    subtitle: "Version 3.2 • Signed Mandate",
    badge: "FY 26–27",
    image: "/assets/mandate-planning.jpg",
    meta: ["62/28/10 Mix", "PDF • 1.8 MB", "12 Apr 2026"],
    summary:
      "Binding written Investment Policy Statement documenting family risk tolerance, asset allocation bands, and quarterly rebalancing rules.",
  },
  {
    id: 2,
    type: "Tax PDF",
    title: "LTCG Harvesting Schedule",
    subtitle: "Phased Switch & Tax Sheet",
    badge: "FY 26–27",
    image: "/assets/mandate-transition.jpg",
    meta: ["₹1.25L Exempt", "PDF • 940 KB", "03 Nov 2026"],
    summary:
      "Detailed Regular-to-Direct mutual fund exit calendar structured to minimize capital gains tax outflow across FY 2026–27.",
  },
  {
    id: 3,
    type: "MITC PDF",
    title: "SEBI Agreement & MITC",
    subtitle: "Fixed-Fee ₹45,000 + GST",
    badge: "FY 26–27",
    image: "/assets/hero-hq.jpg",
    meta: ["MITC-2026.1", "PDF • 2.4 MB", "01 Apr 2026"],
    summary:
      "Executed digital fiduciary agreement under SEBI IA Regulations, including zero-commission pledge and 21-day grievance SLA.",
  },
  {
    id: 4,
    type: "Audit PDF",
    title: "Q3 Portfolio Diagnostic",
    subtitle: "Rolling Alpha & Overlap",
    badge: "FY 26–27",
    image: "/assets/foundation-blueprint.jpg",
    meta: ["6 Schemes", "PDF • 3.1 MB", "18 Dec 2026"],
    summary:
      "Complete health review comparing each mutual fund against its category benchmark with overlap matrix and action flags.",
  },
  {
    id: 5,
    type: "Cover PDF",
    title: "HLV & Insurance Audit",
    subtitle: "Term & Floater Adequacy",
    badge: "FY 25–26",
    image: "/assets/mandate-retirement.jpg",
    meta: ["Pure Term", "PDF • 1.2 MB", "19 Feb 2026"],
    summary:
      "Human Life Value calculation confirming pure-term life coverage and family floater health protection adequacy.",
  },
  {
    id: 6,
    type: "CAS PDF",
    title: "Consolidated Statement",
    subtitle: "CAMS / KFintech Verified",
    badge: "FY 26–27",
    image: "/assets/mandate-nri.jpg",
    meta: ["₹1.48 Cr", "PDF • 1.6 MB", "20 Dec 2026"],
    summary:
      "Latest consolidated mutual fund account statement spanning all family folios and active Direct/Regular SIPs.",
  },
];

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: "advisor",
    author: "Raghavendra Kulkarni, CFA, CFP",
    time: "22 Dec 2026 • 11:25 IST",
    text: "Hi Arjun, I have uploaded the Q3 diagnostic PDF in your Document Vault and flagged two legacy Regular-plan holdings for phased switch into Direct plans before March 31.",
  },
  {
    id: 2,
    sender: "client",
    author: "Arjun Mehta",
    time: "22 Dec 2026 • 14:10 IST",
    text: "Thanks Raghavendra. Should we execute the full ICICI Balanced Advantage switch in one go or split across FY26 and FY27?",
  },
  {
    id: 3,
    sender: "advisor",
    author: "Raghavendra Kulkarni, CFA, CFP",
    time: "22 Dec 2026 • 16:02 IST",
    text: "Split it into two tranches—Tranche 1 now uses your remaining ₹1.25L LTCG exemption for FY26–27, keeping tax outflow close to zero. You can acknowledge REC-2026-14 in the Audit Log when ready.",
  },
];

const DEMO_REPLIES = [
  "Thank you for reaching out, Arjun. I have logged your note in the VintusTech advisory desk and will review your latest CAS allocations ahead of our quarterly check-in. (Demo auto-reply)",
  "Noted! For any execution step, remember your investments stay in your own demat/MFCentral folio—I have also updated the phasing memo in your Document Vault. (Demo auto-reply)",
  "Great question—I will include a side-by-side Direct vs. Regular tax comparison before we schedule our next review call. Typical advisor response SLA is under 48 hours. (Demo auto-reply)",
];

function NavIcon({ id }) {
  const props = {
    width: 17,
    height: 17,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  switch (id) {
    case "overview":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "portfolio":
      return (
        <svg {...props}>
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      );
    case "goals":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case "risk":
      return (
        <svg {...props}>
          <path d="M12 2l8 4v6c0 5-3.4 9.5-8 10-4.6-.5-8-5-8-10V6l8-4z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      );
    case "audit":
      return (
        <svg {...props}>
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 12h6M9 16h4" />
        </svg>
      );
    case "agreements":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <path d="M8 13h8M8 17h5" />
        </svg>
      );
    case "vault":
      return (
        <svg {...props}>
          <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
        </svg>
      );
    case "messages":
      return (
        <svg {...props}>
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
      );
    default:
      return null;
  }
}

function BrandLogo() {
  return (
    <span className="vt-logo-mark" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 5L10.5 19H13.5L20 5H16.6L12 15.2L7.4 5H4Z"
          fill="#F7F5F0"
        />
        <circle cx="12" cy="6.2" r="2" fill="#E8C089" />
      </svg>
    </span>
  );
}

const NAV_TABS = [
  { id: "overview", label: "Wealth Overview" },
  { id: "portfolio", label: "Portfolio & Health" },
  { id: "goals", label: "Goals & Roadmap" },
  { id: "risk", label: "Risk Profile & IPS" },
  { id: "audit", label: "Advisory Audit Log" },
  { id: "agreements", label: "MITC & Invoices" },
  { id: "vault", label: "Document Vault" },
  { id: "messages", label: "Advisor Desk" },
];

const formatInr = (num) => `₹${Math.round(num).toLocaleString("en-IN")}`;

export default function ClientPortal({ onExit }) {
  const [authed, setAuthed] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Overview
  const [member, setMember] = useState("consolidated");

  // Portfolio
  const [planFilter, setPlanFilter] = useState("All");
  const [healthFilter, setHealthFilter] = useState("All");
  const [casMsg, setCasMsg] = useState("");

  // Goals
  const [sipBoost, setSipBoost] = useState(10000);

  // Risk Profile
  const [riskScores, setRiskScores] = useState({ q1: 20, q2: 20, q3: 15, q4: 17 });
  const [ipsHistory, setIpsHistory] = useState([
    { version: "IPS v3.2", date: "12 Apr 2026", score: 72, band: "62% Eq / 28% Debt / 10% Gold" },
    { version: "IPS v3.1", date: "08 Apr 2025", score: 68, band: "60% Eq / 30% Debt / 10% Gold" },
  ]);

  // Audit Log
  const [recs, setRecs] = useState(INITIAL_RECS);

  // MITC
  const [mitcLog, setMitcLog] = useState([
    { version: "MITC-2026.1", timestamp: "01 Apr 2026 • 10:14:22 IST", ip: "Digital OTP Verified" },
  ]);

  // Document Vault (PDF Vault + Modal Preview + Demo Upload)
  const [vaultDocs, setVaultDocs] = useState(INITIAL_VAULT_DOCS);
  const [openPdf, setOpenPdf] = useState(null);
  const vaultFileRef = useRef(null);

  // Advisor Desk Messaging with Pre-Written Demo Auto-Reply
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [draftMsg, setDraftMsg] = useState("");
  const [replyIndex, setReplyIndex] = useState(0);

  if (!authed) {
    return (
      <main className="portal-auth-page">
        <div className="portal-auth-card">
          <div className="portal-auth-brand">
            <BrandLogo />
            <div>
              <strong>VintusTech</strong>
              <small className="mono">SEBI Reg. INA000019482</small>
            </div>
          </div>

          <h1>{authMode === "login" ? "Client Portal Sign In" : "Client Onboarding"}</h1>
          <p className="portal-auth-sub">
            {authMode === "login"
              ? "Access your consolidated family portfolio, written IPS, CAS diagnostics, and encrypted PDF document vault."
              : "Register for fee-only onboarding and SEBI-compliant risk profiling."}
          </p>

          <form
            className="portal-auth-form"
            onSubmit={(e) => {
              e.preventDefault();
              setAuthed(true);
            }}
          >
            {authMode === "register" && (
              <div className="portal-form-row">
                <input type="text" placeholder="First Name" required />
                <input type="text" placeholder="Last Name" required />
              </div>
            )}
            <input
              type="text"
              placeholder={authMode === "login" ? "Username / Client ID" : "Email Address"}
              required
            />
            {authMode === "register" && <input type="tel" placeholder="Mobile Number (+91)" required />}
            <input type="password" placeholder="Password" required />

            <button type="submit" className="portal-btn-primary">
              {authMode === "login" ? "Sign In" : "Create Client Account"}
            </button>
          </form>

          {authMode === "login" && (
            <button type="button" className="portal-btn-demo" onClick={() => setAuthed(true)}>
              One-Click Demo Client Login (Arjun Mehta)
            </button>
          )}

          <div className="portal-auth-foot">
            <button
              type="button"
              className="portal-link-btn"
              onClick={() => setAuthMode(authMode === "login" ? "register" : "login")}
            >
              {authMode === "login" ? "New client? Register →" : "Already have an account? Sign In →"}
            </button>
            <button type="button" className="portal-link-btn" onClick={onExit}>
              ← Public Site
            </button>
          </div>
        </div>
      </main>
    );
  }

  const kpi = FAMILY_KPIS[member];
  const filteredHoldings = INITIAL_HOLDINGS.filter((h) => {
    const planOk =
      planFilter === "All" ||
      (planFilter === "Direct" && h.plan === "Direct") ||
      (planFilter === "Regular" && h.plan === "Regular");
    const healthOk = healthFilter === "All" || h.health === healthFilter;
    return planOk && healthOk;
  });

  const pendingRecsCount = recs.filter((r) => !r.acknowledged).length;
  const totalRiskScore = riskScores.q1 + riskScores.q2 + riskScores.q3 + riskScores.q4;

  const handleSaveRisk = (e) => {
    e.preventDefault();
    const band =
      totalRiskScore >= 75
        ? "75% Eq / 20% Debt / 5% Gold"
        : totalRiskScore >= 60
        ? "62% Eq / 28% Debt / 10% Gold"
        : "45% Eq / 45% Debt / 10% Gold";
    const versionNum = `IPS v3.${ipsHistory.length + 1}`;
    const today = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    setIpsHistory([{ version: versionNum, date: today, score: totalRiskScore, band }, ...ipsHistory]);
  };

  const handleAckRec = (id) => {
    setRecs((prev) => prev.map((r) => (r.id === id ? { ...r, acknowledged: true } : r)));
  };

  const handleAckMitc = () => {
    const stamp = new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "medium" });
    setMitcLog([
      { version: "MITC-2026.1", timestamp: `${stamp} IST`, ip: "Portal Re-Acknowledged" },
      ...mitcLog,
    ]);
  };

  const handleAddPdf = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const today = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const newDoc = {
      id: Date.now(),
      type: "Client PDF",
      title: file.name.replace(/\.pdf$/i, ""),
      subtitle: "Uploaded to Vault",
      badge: "FY 26–27",
      image: "/assets/hero-pavilion.jpg",
      meta: [
        "Encrypted",
        `PDF • ${Math.max(1, Math.round(file.size / 1024))} KB`,
        today,
      ],
      summary: `Client-uploaded PDF document (${file.name}) safely stored in the VintusTech encrypted vault.`,
      blobUrl: URL.createObjectURL(file),
    };
    setVaultDocs((prev) => [newDoc, ...prev]);
    e.target.value = "";
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!draftMsg.trim()) return;
    const sentText = draftMsg.trim();
    const replyText = DEMO_REPLIES[replyIndex % DEMO_REPLIES.length];
    setReplyIndex((i) => i + 1);

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "client",
        author: "Arjun Mehta",
        time: "Just now",
        text: sentText,
      },
    ]);
    setDraftMsg("");

    // Automatic pre-written advisor reply for demo
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "advisor",
          author: "Raghavendra Kulkarni, CFA, CFP",
          time: "Just now • VintusTech Desk",
          text: replyText,
        },
      ]);
    }, 650);
  };

  const currentTabMeta = NAV_TABS.find((t) => t.id === activeTab);

  return (
    <div className="portal-shell">
      {/* DARK FOREST SIDEBAR */}
      <aside className={`portal-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="portal-sidebar-brand">
          <BrandLogo />
          <div>
            <strong>VintusTech</strong>
            <small className="mono">VT-CL-2041</small>
          </div>
        </div>

        <nav className="portal-nav" aria-label="Portal Navigation">
          {NAV_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`portal-nav-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => {
                setActiveTab(tab.id);
                setSidebarOpen(false);
              }}
            >
              <span className="portal-nav-left">
                <NavIcon id={tab.id} />
                <span>{tab.label}</span>
              </span>
              {tab.id === "audit" && pendingRecsCount > 0 && (
                <em className="portal-badge-dot mono">{pendingRecsCount}</em>
              )}
            </button>
          ))}
        </nav>

        <div className="portal-sidebar-foot">
          <div className="portal-user-info">
            <strong>Arjun Mehta</strong>
            <span className="mono">Fixed-Fee Retainer</span>
          </div>
          <div className="portal-side-actions">
            <button type="button" onClick={onExit}>Public Site</button>
            <button type="button" onClick={() => setAuthed(false)}>Sign Out</button>
          </div>
        </div>
      </aside>

      {/* MAIN PORTAL CONTENT (Matches Public Website Ivory Canvas — Zero Animations) */}
      <div className="portal-main">
        <header className="portal-topbar">
          <div>
            <h1>{currentTabMeta?.label}</h1>
          </div>
          <div className="portal-top-actions">
            <span className="portal-kyc-badge mono">CKYC Verified</span>
            <button type="button" className="portal-top-btn" onClick={() => setActiveTab("messages")}>
              Schedule Review
            </button>
            <button
              type="button"
              className="portal-menu-toggle"
              onClick={() => setSidebarOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </header>

        <div className="portal-content">
          {/* A. WEALTH OVERVIEW */}
          {activeTab === "overview" && (
            <div className="portal-stack">
              <div className="portal-switcher">
                {Object.entries(FAMILY_KPIS).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    className={member === key ? "active" : ""}
                    onClick={() => setMember(key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="portal-kpi-grid">
                <div className="portal-kpi-card">
                  <div className="portal-kpi-top">
                    <span>Current Portfolio Value</span>
                    <em className="mono">Live</em>
                  </div>
                  <strong className="mono">{kpi.value}</strong>
                </div>
                <div className="portal-kpi-card">
                  <div className="portal-kpi-top">
                    <span>Total Invested</span>
                    <em className="mono">Cost</em>
                  </div>
                  <strong className="mono">{kpi.invested}</strong>
                </div>
                <div className="portal-kpi-card">
                  <div className="portal-kpi-top">
                    <span>Unrealized Gain</span>
                    <em className="mono">P&amp;L</em>
                  </div>
                  <strong className="mono positive">{kpi.gain}</strong>
                </div>
                <div className="portal-kpi-card">
                  <div className="portal-kpi-top">
                    <span>Active Monthly SIP</span>
                    <em className="mono">Direct</em>
                  </div>
                  <strong className="mono">{kpi.sip}</strong>
                </div>
              </div>

              {pendingRecsCount > 0 && (
                <div className="portal-alert">
                  <div>
                    <strong>Action Required</strong>
                    <p>
                      {pendingRecsCount} pending recommendation &amp; 2 Regular-Plan holdings flagged for tax-aware switch to Direct plans.
                    </p>
                  </div>
                  <button type="button" onClick={() => setActiveTab("audit")}>
                    Review Audit Log →
                  </button>
                </div>
              )}

              <div className="portal-two-col">
                <div className="portal-card">
                  <div className="portal-card-head">
                    <h3>Asset Allocation Mix</h3>
                    <span className="mono p-tag">Target IPS</span>
                  </div>
                  <div className="portal-alloc-list">
                    {kpi.alloc.map((a) => (
                      <div className="portal-alloc-row" key={a.label}>
                        <div className="portal-alloc-head">
                          <span>{a.label}</span>
                          <strong className="mono">{a.pct}%</strong>
                        </div>
                        <div className="portal-bar-track">
                          <div style={{ width: `${a.pct}%`, background: a.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="portal-card">
                  <div className="portal-card-head">
                    <h3>SEBI Risk Profile &amp; IPS</h3>
                    <span className="mono p-tag">Verified</span>
                  </div>
                  <div className="portal-ips-summary">
                    <div className="portal-ips-score mono">
                      {ipsHistory[0].score}
                      <span>/100</span>
                    </div>
                    <div className="service-divider" aria-hidden="true" />
                    <div>
                      <strong className="mono">{ipsHistory[0].version}</strong>
                      <p>Horizon: 10+ Years • Moderate Growth</p>
                      <small className="mono">{ipsHistory[0].band}</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="portal-card">
                <div className="portal-card-head">
                  <h3>Top Holdings &amp; Health Diagnostics</h3>
                  <button
                    type="button"
                    className="portal-link-btn"
                    onClick={() => setActiveTab("portfolio")}
                  >
                    View All →
                  </button>
                </div>
                <div className="portal-table-wrap">
                  <table className="portal-table">
                    <thead>
                      <tr>
                        <th>Scheme</th>
                        <th>Plan</th>
                        <th>Health</th>
                        <th>Current Value</th>
                        <th>XIRR</th>
                      </tr>
                    </thead>
                    <tbody>
                      {INITIAL_HOLDINGS.slice(0, 4).map((h) => (
                        <tr key={h.id}>
                          <td>{h.scheme}</td>
                          <td>
                            <span className={`p-pill ${h.plan === "Regular" ? "warn" : "ok"}`}>{h.plan}</span>
                          </td>
                          <td>
                            <span className={`p-health ${h.health.toLowerCase().replace(/[^a-z]/g, "")}`}>
                              {h.health}
                            </span>
                          </td>
                          <td className="mono">{h.current}</td>
                          <td className="mono">{h.xirr}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* B. PORTFOLIO & HEALTH */}
          {activeTab === "portfolio" && (
            <div className="portal-stack">
              <div className="portal-card portal-cas-bar">
                <div>
                  <h3>CAMS / KFintech CAS Import</h3>
                  <p>Upload your password-free CAS PDF or run a sample scan to flag Regular-plan commission drag.</p>
                </div>
                <div className="portal-cas-actions">
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) =>
                      setCasMsg(`Loaded ${e.target.files?.[0]?.name || "CAS file"} — ready to analyze.`)
                    }
                  />
                  <button
                    type="button"
                    className="portal-btn-primary sm"
                    onClick={() =>
                      setCasMsg(
                        "Sample CAS scanned: 6 schemes verified, 2 Regular-plan holdings flagged (₹36,200/yr drag)."
                      )
                    }
                  >
                    Run Sample CAS Scan
                  </button>
                </div>
                {casMsg && <p className="portal-cas-status mono">{casMsg}</p>}
              </div>

              <div className="portal-filters">
                <div className="portal-switcher">
                  {["All", "Direct", "Regular"].map((f) => (
                    <button
                      key={f}
                      type="button"
                      className={planFilter === f ? "active" : ""}
                      onClick={() => setPlanFilter(f)}
                    >
                      {f === "Regular" ? "Regular (Leakage)" : f === "Direct" ? "Direct Only" : "All Plans"}
                    </button>
                  ))}
                </div>
                <div className="portal-switcher">
                  {["All", "In-Form", "On-Track", "Off-Track", "Out-of-Form"].map((h) => (
                    <button
                      key={h}
                      type="button"
                      className={healthFilter === h ? "active" : ""}
                      onClick={() => setHealthFilter(h)}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              <div className="portal-card">
                <div className="portal-table-wrap">
                  <table className="portal-table">
                    <thead>
                      <tr>
                        <th>Scheme</th>
                        <th>Plan</th>
                        <th>Health</th>
                        <th>Invested</th>
                        <th>Current</th>
                        <th>XIRR vs Benchmark</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredHoldings.map((h) => (
                        <tr key={h.id}>
                          <td>{h.scheme}</td>
                          <td>
                            <span className={`p-pill ${h.plan === "Regular" ? "warn" : "ok"}`}>{h.plan}</span>
                          </td>
                          <td>
                            <span className={`p-health ${h.health.toLowerCase().replace(/[^a-z]/g, "")}`}>
                              {h.health}
                            </span>
                          </td>
                          <td className="mono">{h.invested}</td>
                          <td className="mono">{h.current}</td>
                          <td className="mono">
                            {h.xirr} <small>/ {h.benchmark}</small>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* C. GOALS & ROADMAP */}
          {activeTab === "goals" && (
            <div className="portal-stack">
              <div className="portal-card">
                <div className="portal-slider-head">
                  <div>
                    <h3>What-If SIP Boost Simulator</h3>
                    <p>Drag to see how additional monthly Direct-plan SIP accelerates goal completion.</p>
                  </div>
                  <strong className="mono">+{formatInr(sipBoost)} / mo</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={50000}
                  step={2500}
                  value={sipBoost}
                  onChange={(e) => setSipBoost(Number(e.target.value))}
                  className="portal-range"
                />
              </div>

              <div className="portal-goals-grid">
                {GOALS.map((g) => {
                  const pct = Math.min(100, Math.round((g.allocated / g.target) * 100));
                  const yearsSaved =
                    sipBoost > 0 ? Math.min(3.5, sipBoost / (g.requiredSip * 1.8)).toFixed(1) : "0.0";
                  const projectedYear = Math.max(2027, Math.round(g.year - Number(yearsSaved)));
                  return (
                    <article className="portal-card" key={g.id}>
                      <div className="service-main-row">
                        <div className="service-title-col">
                          <h3>{g.title}</h3>
                          <span className="service-sub">{g.priority}</span>
                        </div>
                        <div className="service-divider" aria-hidden="true" />
                        <div className="service-tag-col mono">{g.year}</div>
                      </div>
                      <div className="portal-bar-track lg">
                        <div style={{ width: `${pct}%`, background: "#0F3D3E" }} />
                      </div>
                      <div className="portal-goal-stats mono">
                        <span>
                          {formatInr(g.allocated)} / {formatInr(g.target)} ({pct}%)
                        </span>
                        <span>Active SIP: {formatInr(g.activeSip)}</span>
                      </div>
                      <p className="portal-goal-proj mono">
                        With +{formatInr(sipBoost)}/mo → Est. <strong>{projectedYear}</strong> ({yearsSaved} yrs saved)
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* D. RISK PROFILE & IPS */}
          {activeTab === "risk" && (
            <div className="portal-two-col">
              <form className="portal-card portal-risk-form" onSubmit={handleSaveRisk}>
                <h3>SEBI Suitability Questionnaire</h3>
                <label>
                  <span>1. Reaction to a 20% market drawdown</span>
                  <select
                    value={riskScores.q1}
                    onChange={(e) => setRiskScores({ ...riskScores, q1: Number(e.target.value) })}
                  >
                    <option value={5}>Exit immediately to cash (5)</option>
                    <option value={12}>Pause SIPs temporarily (12)</option>
                    <option value={20}>Stay invested per IPS (20)</option>
                    <option value={25}>Deploy surplus cash into equity (25)</option>
                  </select>
                </label>
                <label>
                  <span>2. Income &amp; emergency runway stability</span>
                  <select
                    value={riskScores.q2}
                    onChange={(e) => setRiskScores({ ...riskScores, q2: Number(e.target.value) })}
                  >
                    <option value={8}>Under 3 months runway (8)</option>
                    <option value={15}>6 months liquid runway (15)</option>
                    <option value={20}>12+ months stable surplus (20)</option>
                  </select>
                </label>
                <label>
                  <span>3. Market cycle experience</span>
                  <select
                    value={riskScores.q3}
                    onChange={(e) => setRiskScores({ ...riskScores, q3: Number(e.target.value) })}
                  >
                    <option value={8}>Under 3 years (8)</option>
                    <option value={15}>3–10 years (15)</option>
                    <option value={22}>10+ years across cycles (22)</option>
                  </select>
                </label>
                <label>
                  <span>4. Primary portfolio objective</span>
                  <select
                    value={riskScores.q4}
                    onChange={(e) => setRiskScores({ ...riskScores, q4: Number(e.target.value) })}
                  >
                    <option value={8}>Capital preservation (8)</option>
                    <option value={17}>Inflation-beating growth (17)</option>
                    <option value={25}>Long-term compounding (25)</option>
                  </select>
                </label>
                <div className="portal-risk-foot">
                  <strong className="mono">Computed Score: {totalRiskScore}/100</strong>
                  <button type="submit" className="portal-btn-primary sm">
                    Save New IPS Version
                  </button>
                </div>
              </form>

              <div className="portal-card">
                <h3>Documented IPS History</h3>
                <div className="portal-ips-history">
                  {ipsHistory.map((item) => (
                    <div className="portal-ips-row" key={item.version}>
                      <div>
                        <strong className="mono">{item.version}</strong>
                        <small className="mono">{item.date}</small>
                      </div>
                      <div>
                        <span className="mono">Score {item.score}/100</span>
                        <p>{item.band}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* E. ADVISORY AUDIT LOG */}
          {activeTab === "audit" && (
            <div className="portal-stack">
              {recs.map((rec) => (
                <article className="portal-card" key={rec.id}>
                  <div className="service-main-row">
                    <div className="service-title-col">
                      <div className="portal-rec-meta" style={{ marginBottom: 6 }}>
                        <span className={`p-pill ${rec.action === "Switch" ? "warn" : "ok"}`}>
                          {rec.action}
                        </span>
                        <strong className="mono">{rec.id}</strong>
                        <small className="mono">{rec.date}</small>
                      </div>
                      <h3>{rec.instrument}</h3>
                    </div>
                    <div className="service-divider" aria-hidden="true" />
                    <div className="service-tag-col mono">{rec.amount}</div>
                  </div>
                  <p className="portal-rec-body">{rec.rationale}</p>
                  <div className="portal-rec-foot">
                    {rec.acknowledged ? (
                      <span className="portal-ack-done mono">✓ Acknowledged</span>
                    ) : (
                      <button
                        type="button"
                        className="portal-btn-primary sm"
                        onClick={() => handleAckRec(rec.id)}
                      >
                        Acknowledge Recommendation
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* F. MITC & FEE INVOICES */}
          {activeTab === "agreements" && (
            <div className="portal-stack">
              <div className="portal-card portal-mitc-card">
                <div>
                  <span className="mono p-tag">Mandatory Onboarding</span>
                  <h3>Most Important Terms &amp; Conditions (MITC-2026.1)</h3>
                  <p>
                    Non-execution fiduciary mandate, ₹1,51,000 statutory fee cap, zero commissions, and 21-day grievance SLA.
                  </p>
                </div>
                <button type="button" className="portal-btn-primary sm" onClick={handleAckMitc}>
                  Re-Acknowledge MITC
                </button>
              </div>

              <div className="portal-card">
                <h3>Acknowledgement Audit Trail</h3>
                <ul className="portal-mitc-log mono">
                  {mitcLog.map((l, i) => (
                    <li key={i}>
                      {l.version} — {l.timestamp} ({l.ip})
                    </li>
                  ))}
                </ul>
              </div>

              <div className="portal-card">
                <h3>SEBI-Capped Advisory Fee Invoices</h3>
                <div className="portal-table-wrap">
                  <table className="portal-table">
                    <thead>
                      <tr>
                        <th>Invoice #</th>
                        <th>Fee Model</th>
                        <th>Period</th>
                        <th>Base Fee</th>
                        <th>GST 18%</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {INVOICES.map((inv) => (
                        <tr key={inv.num}>
                          <td className="mono">{inv.num}</td>
                          <td>{inv.model}</td>
                          <td className="mono">{inv.period}</td>
                          <td className="mono">{inv.base}</td>
                          <td className="mono">{inv.gst}</td>
                          <td className="mono">{inv.total}</td>
                          <td>
                            <span className="p-pill ok">{inv.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* G. PDF DOCUMENT VAULT (Matches Homepage Services Card UI + Open PDF Button) */}
          {activeTab === "vault" && (
            <div className="portal-stack">
              <div className="portal-card portal-vault-upload-bar">
                <div>
                  <h3>Encrypted PDF Document Vault</h3>
                  <p>Preview signed IPS copies, tax harvesting packs, invoices, and CAS PDFs.</p>
                </div>
                <div>
                  <input
                    ref={vaultFileRef}
                    type="file"
                    accept="application/pdf,.pdf"
                    className="contact-file-hidden"
                    onChange={handleAddPdf}
                  />
                  <button
                    type="button"
                    className="portal-btn-primary sm"
                    onClick={() => vaultFileRef.current?.click()}
                  >
                    + Add PDF to Vault
                  </button>
                </div>
              </div>

              <div className="portal-vault-services-grid">
                {vaultDocs.map((doc) => (
                  <article className="vault-pdf-card" key={doc.id}>
                    <div className="service-img-wrap vault-pdf-preview">
                      <img src={doc.image} alt={doc.title} />
                      <span className="vault-pdf-chip mono">{doc.type}</span>
                    </div>
                    <div className="service-body">
                      <div className="service-main-row">
                        <div className="service-title-col">
                          <h3>{doc.title}</h3>
                          <span className="service-sub">{doc.subtitle}</span>
                        </div>
                        <div className="service-divider" aria-hidden="true" />
                        <div className="service-tag-col mono">{doc.badge}</div>
                      </div>
                      <div className="service-meta" style={{ marginBottom: 14 }}>
                        {doc.meta.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="vault-open-btn"
                        onClick={() => setOpenPdf(doc)}
                      >
                        Open PDF
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* H. ADVISOR DESK (Auto Pre-Written Demo Reply on Send) */}
          {activeTab === "messages" && (
            <div className="portal-card portal-chat-card">
              <div className="portal-thread">
                {messages.map((m) => (
                  <div key={m.id} className={`portal-msg ${m.sender}`}>
                    <div className="portal-msg-meta">
                      <strong>{m.author}</strong>
                      <span className="mono">{m.time}</span>
                    </div>
                    <p>{m.text}</p>
                  </div>
                ))}
              </div>
              <form className="portal-chat-form" onSubmit={handleSendMessage}>
                <input
                  type="text"
                  placeholder="Write a secure message to your Principal Officer..."
                  value={draftMsg}
                  onChange={(e) => setDraftMsg(e.target.value)}
                />
                <button type="submit" className="portal-btn-primary sm">
                  Send Secure Message
                </button>
              </form>
            </div>
          )}
        </div>

        {/* MOBILE BOTTOM NAV */}
        <nav className="portal-mobile-nav" aria-label="Mobile Portal Nav">
          {[
            { id: "overview", label: "Overview" },
            { id: "portfolio", label: "Portfolio" },
            { id: "goals", label: "Goals" },
            { id: "audit", label: "Audit" },
            { id: "messages", label: "Advisor" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={activeTab === item.id ? "active" : ""}
              onClick={() => setActiveTab(item.id)}
            >
              <NavIcon id={item.id} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* PDF PREVIEW MODAL */}
      {openPdf && (
        <div className="pdf-modal-backdrop" onClick={() => setOpenPdf(null)} role="dialog" aria-modal="true">
          <div className="pdf-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="pdf-modal-head">
              <div>
                <span className="mono p-tag">{openPdf.type} • {openPdf.badge}</span>
                <h2>{openPdf.title}</h2>
              </div>
              <button type="button" className="pdf-modal-close" onClick={() => setOpenPdf(null)}>
                ✕
              </button>
            </div>
            {openPdf.blobUrl ? (
              <iframe title={openPdf.title} src={openPdf.blobUrl} className="pdf-modal-iframe" />
            ) : (
              <div className="pdf-modal-preview">
                <img src={openPdf.image} alt={openPdf.title} />
                <div className="pdf-modal-meta">
                  <p>{openPdf.summary}</p>
                  <div className="service-meta">
                    {openPdf.meta.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div className="pdf-modal-foot">
              <span className="mono">VintusTech Encrypted Vault • Demo PDF Preview</span>
              <button type="button" className="portal-btn-primary sm" onClick={() => setOpenPdf(null)}>
                Close PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
