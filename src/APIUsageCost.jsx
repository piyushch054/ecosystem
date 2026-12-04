import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Download,
  Search,
  ShieldCheck,
  Zap,
  X,
} from "lucide-react";
import { Sidebar, Topbar } from "./Dashboard.jsx";

const panel = "rounded-[12px] border border-line bg-white shadow-panel";

const clients = [
  { initials: "SD", name: "Shri Darshan Jewellers", domain: "shridarshanjewellery.com", requests: "4,52,10,328", success: "99.02%", latency: "118 ms", volume: "3.26 TB", cost: "₹22,69,540", tone: "blue" },
  { initials: "KJ", name: "Kalyan Jewels", domain: "kalyanjewels.com", requests: "3,98,11,220", success: "98.91%", latency: "132 ms", volume: "2.94 TB", cost: "₹19,93,440", tone: "cyan" },
  { initials: "MG", name: "Malabar Gold & Diamonds", domain: "malabargoldanddiamonds.com", requests: "3,74,62,991", success: "98.87%", latency: "128 ms", volume: "2.81 TB", cost: "₹18,72,890", tone: "amber" },
  { initials: "TJ", name: "Tanishq Jewellery", domain: "tanishq.co.in", requests: "3,21,38,704", success: "98.71%", latency: "141 ms", volume: "2.37 TB", cost: "₹16,06,980", tone: "purple" },
  { initials: "JJ", name: "Joyalukkas", domain: "joyalukkas.com", requests: "2,84,17,556", success: "98.63%", latency: "145 ms", volume: "2.11 TB", cost: "₹14,22,310", tone: "red" },
  { initials: "BJ", name: "Bhima Jewellers", domain: "bhimajewellers.com", requests: "2,26,09,882", success: "98.58%", latency: "149 ms", volume: "1.69 TB", cost: "₹11,33,760", tone: "green" },
  { initials: "PC", name: "P C Chandra Jewellers", domain: "pcchandraindia.com", requests: "1,92,04,460", success: "98.49%", latency: "152 ms", volume: "1.42 TB", cost: "₹9,62,140", tone: "orange" },
  { initials: "LJ", name: "Lalitha Jewellery", domain: "lalithajewellery.com", requests: "1,78,66,295", success: "98.47%", latency: "155 ms", volume: "1.31 TB", cost: "₹8,96,720", tone: "indigo" },
  { initials: "SK", name: "Sree Kumaran Thangamaligai", domain: "sreekumaran.com", requests: "1,62,44,781", success: "98.41%", latency: "158 ms", volume: "1.19 TB", cost: "₹8,12,460", tone: "pink" },
  { initials: "RS", name: "RidhhiSiddhi Jewellers", domain: "riddhisiddhijewellers.com", requests: "1,48,30,917", success: "98.37%", latency: "162 ms", volume: "1.08 TB", cost: "₹7,41,630", tone: "sky" },
];

const clientTone = {
  blue: "bg-blue-50 text-blue-600",
  cyan: "bg-cyan-50 text-cyan-600",
  amber: "bg-amber-50 text-amber-600",
  purple: "bg-violet-50 text-violet-600",
  red: "bg-red-50 text-red-600",
  green: "bg-emerald-50 text-emerald-600",
  orange: "bg-orange-50 text-orange-600",
  indigo: "bg-indigo-50 text-indigo-600",
  pink: "bg-pink-50 text-pink-600",
  sky: "bg-sky-50 text-sky-600",
};

function MetricCard({ title, value, note, icon: Icon, tone = "blue", trend = "up" }) {
  const toneClass = tone === "green"
    ? "border-emerald-100 bg-emerald-50 text-emerald-600"
    : tone === "red"
      ? "border-red-100 bg-red-50 text-red-500"
      : tone === "amber"
        ? "border-amber-100 bg-amber-50 text-amber-600"
        : "border-blue-100 bg-blue-50 text-primary";
  return (
    <article className={`${panel} min-w-0 px-[10px] py-[9px]`}>
      <div className="flex items-start justify-between gap-1">
        <h2 className="min-w-0 text-[9px] leading-[12px] text-muted">{title}</h2>
        <Icon size={13} className={`shrink-0 rounded-[5px] border p-[2px] ${toneClass}`} />
      </div>
      <p className="mt-[7px] truncate text-[14px] font-semibold leading-[18px] tracking-[-0.02em] text-ink">{value}</p>
      <p className={`mt-[3px] truncate text-[8px] leading-[11px] ${trend === "down" ? "text-red-500" : trend === "flat" ? "text-muted" : "text-emerald-600"}`}>
        {trend === "down" ? <ArrowDownRight size={9} className="mr-[2px] inline" /> : trend === "up" ? <ArrowUpRight size={9} className="mr-[2px] inline" /> : null}
        {note}
      </p>
    </article>
  );
}

function TrendChart({ title, badge, color = "#2563eb", series }) {
  const gradientId = title.replace(/[^a-zA-Z0-9]+/g, "-");
  const points = series.map((value, index) => `${12 + index * 45},${94 - value * 0.72}`).join(" ");
  const path = `M ${points.replaceAll(" ", " L ")}`;
  const last = series[series.length - 1];
  const lastY = 94 - last * 0.72;
  const lastX = 12 + (series.length - 1) * 45;
  return (
    <section className={`${panel} min-w-0 p-[10px]`}>
      <header className="mb-[5px] flex items-center justify-between gap-2">
        <h2 className="truncate text-[9px] font-semibold text-ink">{title}</h2>
        <span className="shrink-0 rounded-full bg-blue-50 px-[6px] py-[2px] text-[8px] font-medium text-primary">{badge}</span>
      </header>
      <div className="relative h-[86px] pl-[28px]">
        <div className="absolute inset-y-[3px] left-0 flex flex-col justify-between pb-[13px] text-[7px] text-muted">
          <span>{title.includes("Volume") ? "120M" : "₹60L"}</span><span>{title.includes("Volume") ? "90M" : "₹45L"}</span><span>{title.includes("Volume") ? "60M" : "₹30L"}</span><span>{title.includes("Volume") ? "30M" : "₹15L"}</span>
        </div>
        <div className="absolute inset-x-[28px] top-[4px] bottom-[14px] flex flex-col justify-between">
          {[0, 1, 2, 3].map((line) => <div key={line} className="border-t border-slate-100" />)}
        </div>
        <svg viewBox="0 0 220 100" preserveAspectRatio="none" className="relative h-[72px] w-full">
          <defs>
            <linearGradient id={`fill-${gradientId}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity=".17" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} L ${lastX},100 L 12,100 Z`} fill={`url(#fill-${gradientId})`} />
          <path d={path} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <circle cx={lastX} cy={lastY} r="3" fill={color} />
        </svg>
        <div className="absolute bottom-0 left-[28px] right-0 flex justify-between text-[7px] text-muted">
          <span>01 Jan</span><span>07 Jan</span><span>15 Jan</span><span>23 Jan</span><span>29 Jan</span>
        </div>
      </div>
    </section>
  );
}

function HealthPanel() {
  return (
    <section className={`${panel} flex min-w-0 flex-col p-[10px]`}>
      <h2 className="text-[9px] font-semibold text-ink">API Health (All Clients)</h2>
      <div className="my-auto flex items-center justify-center py-[8px]">
        <div className="relative flex h-[82px] w-[82px] items-center justify-center rounded-full" style={{ background: "conic-gradient(#10b981 0deg 220deg, #34d399 220deg 310deg, #e2e8f0 310deg 360deg)" }}>
          <div className="flex h-[60px] w-[60px] flex-col items-center justify-center rounded-full bg-white">
            <strong className="text-[12px] leading-[15px] text-ink">98.48%</strong>
            <span className="text-[7px] text-emerald-600">Healthy</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-[8px] gap-y-[3px] text-[7px] text-muted">
        <span><i className="mr-[4px] inline-block h-[5px] w-[5px] rounded-full bg-emerald-500" />Success <b className="float-right text-ink">98.48%</b></span>
        <span><i className="mr-[4px] inline-block h-[5px] w-[5px] rounded-full bg-red-400" />Failure <b className="float-right text-ink">1.52%</b></span>
        <span><i className="mr-[4px] inline-block h-[5px] w-[5px] rounded-full bg-amber-500" />Timeout <b className="float-right text-ink">0.41%</b></span>
        <span><i className="mr-[4px] inline-block h-[5px] w-[5px] rounded-full bg-slate-400" />Other <b className="float-right text-ink">0.09%</b></span>
      </div>
    </section>
  );
}

function RateLimitPanel() {
  return (
    <section className={`${panel} p-[10px]`}>
      <header className="flex items-center justify-between gap-2">
        <h2 className="text-[9px] font-semibold text-ink">Rate Limit Utilisations</h2>
        <span className="rounded-full border border-blue-100 bg-blue-50 px-[6px] py-[2px] text-[7px] font-medium text-primary">Live Quota</span>
      </header>
      <div className="relative mx-auto mt-[5px] h-[62px] w-[112px]">
        <svg viewBox="0 0 120 68" className="h-full w-full" aria-label="71 percent overall quota usage">
          <path d="M 14 60 A 46 46 0 0 1 106 60" fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
          <path d="M 14 60 A 46 46 0 0 1 89 21" fill="none" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" strokeDasharray="9 12" />
          <path d="M 91 23 A 46 46 0 0 1 106 60" fill="none" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" strokeDasharray="8 12" />
        </svg>
        <div className="absolute inset-x-0 bottom-[1px] text-center">
          <strong className="block text-[13px] leading-[15px] text-ink">71%</strong>
          <span className="text-[7px] text-muted">Overall Usage</span>
        </div>
      </div>
      <div className="mt-[4px] grid grid-cols-3 text-center text-[7px] text-muted">
        <span>Used<strong className="mt-[1px] block text-[8px] text-ink">7.14B</strong></span>
        <span>Limit<strong className="mt-[1px] block text-[8px] text-ink">10.00B</strong></span>
        <span>Remaining<strong className="mt-[1px] block text-[8px] text-emerald-600">2.86B</strong></span>
      </div>
    </section>
  );
}

function AlertsPanel() {
  const alerts = [
    { title: "Rate limit at 92% - Malabar Gold & Diamonds", time: "5 min ago", icon: AlertTriangle, tone: "text-red-500 bg-red-50" },
    { title: "High failure rate (3.8%) - Joyalukkas", time: "18 min ago", icon: AlertTriangle, tone: "text-amber-600 bg-amber-50" },
    { title: "Unusual traffic spike - Kalyan Jewels (+210%)", time: "32 min ago", icon: Activity, tone: "text-blue-600 bg-blue-50" },
    { title: "Budget auto-extended - Tanishq Jewellery", time: "1 hr ago", icon: CheckCircle2, tone: "text-emerald-600 bg-emerald-50" },
  ];
  return (
    <section className={`${panel} p-[10px]`}>
      <header className="mb-[7px] flex items-center justify-between gap-2">
        <h2 className="text-[9px] font-semibold text-ink">API Alerts &amp; Notifications</h2>
        <button type="button" className="text-[7px] font-medium text-primary">View All (12) ›</button>
      </header>
      <div className="space-y-[4px]">
        {alerts.map(({ title, time, icon: Icon, tone }) => (
          <article key={title} className="flex min-w-0 items-start gap-[6px] rounded-[6px] bg-slate-50 px-[6px] py-[5px]">
            <Icon size={11} className={`mt-[1px] shrink-0 rounded-full p-[1px] ${tone}`} />
            <div className="min-w-0">
              <p className="truncate text-[7px] font-medium text-ink">{title}</p>
              <p className="mt-[1px] text-[6px] text-muted">{time}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const topApis = [
  ["Inventory API", "7.68B", "27.7%", 100],
  ["Product Catalog API", "6.12B", "21.5%", 81],
  ["Pricing & Rates API", "4.48B", "15.8%", 61],
  ["Order & POS API", "3.21B", "11.3%", 45],
  ["Customer API", "2.14B", "7.5%", 31],
];

function TopApisPanel() {
  return (
    <section className={`${panel} p-[10px]`}>
      <h2 className="mb-[7px] text-[9px] font-semibold text-ink">Top APIs by Usage (All Clients)</h2>
      <div className="space-y-[6px]">
        {topApis.map(([name, count, share, width]) => (
          <div key={name}>
            <div className="mb-[2px] flex items-center justify-between gap-2 text-[7px]">
              <span className="truncate text-ink">{name}</span>
              <span className="shrink-0 text-muted">{count} ({share})</span>
            </div>
            <div className="h-[4px] rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-blue-500" style={{ width: `${width}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CostBreakdownPanel() {
  const categories = [
    ["Inventory & Stock", "₹39,39,520", "#2563eb"],
    ["Sales & POS", "₹20,47,430", "#10b981"],
    ["Pricing & Billing", "₹22,07,980", "#f59e0b"],
    ["Inventory & Reports", "₹17,28,420", "#8b5cf6"],
    ["E-commerce", "₹13,71,240", "#ef4444"],
  ];
  return (
    <section className={`${panel} p-[10px]`}>
      <h2 className="mb-[7px] text-[9px] font-semibold text-ink">API Cost Breakdown (This Period)</h2>
      <div className="flex items-center gap-[10px]">
        <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full" style={{ background: "conic-gradient(#2563eb 0deg 115deg,#10b981 115deg 190deg,#f59e0b 190deg 255deg,#8b5cf6 255deg 310deg,#ef4444 310deg 360deg)" }}>
          <div className="flex h-[48px] w-[48px] flex-col items-center justify-center rounded-full bg-white">
            <strong className="text-[9px] text-ink">₹1.43 Cr</strong>
            <span className="text-[6px] text-muted">Total Cost</span>
          </div>
        </div>
        <ul className="min-w-0 flex-1 space-y-[4px]">
          {categories.map(([name, amount, color]) => (
            <li key={name} className="flex items-center justify-between gap-2 text-[6px]">
              <span className="flex min-w-0 items-center gap-[4px] truncate text-ink"><i className="h-[5px] w-[5px] shrink-0 rounded-full" style={{ backgroundColor: color }} />{name}</span>
              <strong className="shrink-0 text-muted">{amount}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ClientTable({ onSelectClient }) {
  const [query, setQuery] = useState("");
  const [clientType, setClientType] = useState("All");
  const filteredClients = useMemo(() => clients.filter((client) => (
    client.name.toLowerCase().includes(query.toLowerCase())
      && (clientType === "All" || (clientType === "Platform" ? client.initials === "SD" : client.initials !== "SD"))
  )), [clientType, query]);

  return (
    <section className={`${panel} min-w-0 overflow-hidden`}>
      <header className="flex flex-col gap-[6px] border-b border-line px-[9px] py-[8px] sm:flex-row sm:items-center sm:justify-between">
        <h2 className="rounded-full bg-blue-50 px-[7px] py-[3px] text-[8px] font-semibold text-primary">All Clients (100)</h2>
        <div className="flex flex-wrap items-center gap-[4px]">
          <label className="relative min-w-[105px] flex-1 sm:flex-none">
            <Search size={9} className="pointer-events-none absolute left-[7px] top-1/2 -translate-y-1/2 text-muted" />
            <input aria-label="Filter clients" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter Clients..." className="h-[24px] w-full rounded-[5px] border border-line bg-white pl-[21px] pr-[6px] text-[7px] outline-none focus:border-primary" />
          </label>
          <select aria-label="Client type" value={clientType} onChange={(event) => setClientType(event.target.value)} className="h-[24px] rounded-[5px] border border-line bg-white px-[5px] text-[7px] text-ink">
            <option>All</option><option>Platform</option><option>Client</option>
          </select>
          <button type="button" className="inline-flex h-[24px] items-center gap-[3px] rounded-[5px] border border-line px-[6px] text-[7px] font-medium text-ink hover:bg-slate-50"><Download size={9} />Export</button>
          <button type="button" className="inline-flex h-[24px] items-center gap-[3px] rounded-[5px] border border-line px-[6px] text-[7px] font-medium text-ink hover:bg-slate-50">All Clients<ChevronDown size={8} /></button>
          <button type="button" className="h-[24px] rounded-[5px] bg-primary px-[8px] text-[7px] font-medium text-white hover:bg-blue-700">View All</button>
        </div>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[740px] border-collapse text-left text-[7px]">
          <thead className="bg-slate-50 text-muted">
            <tr className="h-[24px] border-b border-line">
              {["#", "Client / Organization", "API Requests", "Success Rate", "Latency (Avg)", "Data Volume", "Current Cost (₹)"].map((heading) => (
                <th key={heading} className="whitespace-nowrap px-[6px] font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredClients.map((client, index) => (
              <tr key={client.name} className="h-[34px] border-b border-line last:border-b-0">
                <td className="px-[6px] text-muted">{index + 1}</td>
                <td className="px-[6px]">
                  <div className="flex min-w-0 items-center gap-[5px]">
                    <span className={`flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full text-[6px] font-semibold ${clientTone[client.tone]}`}>{client.initials}</span>
                    <span className="min-w-0">
                      <button type="button" aria-label={`Manage API quota and budget for ${client.name}`} onClick={() => onSelectClient(client)} className="block max-w-full truncate text-left text-[7px] font-semibold text-ink hover:text-primary">{client.name}</button>
                      <span className="block truncate text-[6px] text-muted">{client.domain}</span>
                    </span>
                  </div>
                </td>
                <td className="whitespace-nowrap px-[6px] text-ink">{client.requests}</td>
                <td className="px-[6px]"><span className="rounded-full bg-emerald-50 px-[5px] py-[2px] text-[6px] font-medium text-emerald-600">{client.success}</span></td>
                <td className="whitespace-nowrap px-[6px] text-ink">{client.latency}</td>
                <td className="whitespace-nowrap px-[6px] text-ink">{client.volume}</td>
                <td className="whitespace-nowrap px-[6px] font-semibold text-ink">{client.cost}</td>
              </tr>
            ))}
            {filteredClients.length === 0 && <tr><td colSpan={7} className="px-[8px] py-[18px] text-center text-[8px] text-muted">No clients match your search.</td></tr>}
          </tbody>
        </table>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-[6px] px-[8px] py-[7px] text-[7px] text-muted">
        <span>Showing 1 - {filteredClients.length} of 100 Clients</span>
        <div className="flex items-center gap-[3px]">
          {[1, 2, 3, 4, 5].map((page) => (
            <button key={page} type="button" disabled={page !== 1} aria-current={page === 1 ? "page" : undefined} className={`h-[18px] min-w-[18px] rounded-[4px] px-[4px] ${page === 1 ? "bg-primary text-white" : "text-muted disabled:opacity-50"}`}>{page}</button>
          ))}
          <span className="px-[2px]">...</span>
          <button type="button" disabled className="h-[18px] min-w-[18px] rounded-[4px] px-[4px] text-muted disabled:opacity-50">10</button>
        </div>
        <span className="hidden sm:inline">Rows per page: <strong className="ml-[3px] rounded border border-line px-[5px] py-[2px] text-ink">10⌄</strong></span>
      </footer>
    </section>
  );
}

function APIQuotaPolicyModal({ client, policy, onClose, onSave }) {
  const [planTier, setPlanTier] = useState(policy?.planTier ?? "Monthly");
  const [requestQuota, setRequestQuota] = useState(policy?.requestQuota ?? "57");
  const [burstRate, setBurstRate] = useState(policy?.burstRate ?? "20000");
  const [spendCap, setSpendCap] = useState(policy?.spendCap ?? "2767772");
  const [breachAction, setBreachAction] = useState(policy?.breachAction ?? "Notify & Alert");
  const [notification, setNotification] = useState(policy?.notification ?? `ops@${client.domain}`);
  const [budgetHeadroom, setBudgetHeadroom] = useState(policy?.budgetHeadroom ?? "80");
  const [notes, setNotes] = useState(policy?.notes ?? "Retain existing spend cap; request approval for further threshold increase for this billing cycle.");
  const inputClassName = "h-[31px] w-full min-w-0 rounded-[6px] border border-line bg-white px-[8px] text-[9px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100";

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const save = (event) => {
    event.preventDefault();
    onSave({ planTier, requestQuota, burstRate, spendCap, breachAction, notification, budgetHeadroom, notes });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 px-4 py-4 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="api-quota-policy-title"
        className="flex max-h-[calc(100vh-32px)] w-full max-w-[820px] flex-col overflow-y-auto rounded-[11px] border border-line bg-white p-[10px] shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
      >
        <header className="flex items-start justify-between gap-[10px] rounded-[8px] border border-line bg-white px-[10px] py-[8px]">
          <div className="flex min-w-0 items-center gap-[8px]">
            <span className={`flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-full text-[8px] font-semibold ${clientTone[client.tone]}`}>{client.initials}</span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-[5px]">
                <h2 className="truncate text-[10px] font-semibold text-ink">{client.name}</h2>
                <span className="rounded-full bg-blue-50 px-[6px] py-[2px] text-[7px] font-medium text-primary">Enterprise</span>
                <span className="rounded-full bg-emerald-50 px-[6px] py-[2px] text-[7px] font-medium text-emerald-600">Within (82%)</span>
              </div>
              <p className="mt-[2px] truncate text-[7px] text-muted">{client.domain} · IN-West (Mumbai) · Rank #1</p>
            </div>
          </div>
          <button type="button" aria-label="Close API quota policy" onClick={onClose} className="flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-[6px] border border-line text-muted hover:bg-slate-50">
            <X size={12} />
          </button>
        </header>

        <section aria-label={`${client.name} API summary`} className="mt-[6px] grid grid-cols-2 gap-[5px] sm:grid-cols-4">
          {[
            ["Total Requests (30D)", client.requests],
            ["Current Spend (₹)", client.cost],
            ["Success & Latency", `${client.success} · ${client.latency}`],
            ["Data & Burst", `${client.volume} · 74%`],
          ].map(([label, value]) => (
            <article key={label} className="min-w-0 rounded-[7px] border border-line bg-white px-[7px] py-[6px]">
              <p className="truncate text-[7px] text-muted">{label}</p>
              <p className="mt-[3px] truncate text-[9px] font-semibold text-ink">{value}</p>
            </article>
          ))}
        </section>

        <form id="api-quota-policy-form" onSubmit={save} className="mt-[7px] rounded-[8px] border border-line p-[8px]">
          <header className="mb-[7px] flex flex-wrap items-center justify-between gap-[6px]">
            <h2 id="api-quota-policy-title" className="flex items-center gap-[5px] text-[9px] font-semibold text-ink"><ShieldCheck size={10} className="text-primary" />API Quota, Rate Limit &amp; Budget Policy</h2>
            <span className="rounded-full border border-blue-100 bg-blue-50 px-[6px] py-[2px] text-[7px] font-medium text-primary">150% Headroom Cap</span>
          </header>

          <div className="grid grid-cols-1 gap-x-[10px] gap-y-[7px] sm:grid-cols-2">
            <label className="block min-w-0">
              <span className="mb-[3px] block text-[7px] font-medium text-ink">API Plan Tier</span>
              <select value={planTier} onChange={(event) => setPlanTier(event.target.value)} className={inputClassName}>
                <option>Monthly</option><option>Growth</option><option>Enterprise</option><option>Custom</option>
              </select>
            </label>
            <label className="block min-w-0">
              <span className="mb-[3px] block text-[7px] font-medium text-ink">Monthly Request Quota (Million Calls)</span>
              <input aria-label="Monthly Request Quota (Million Calls)" required min="0" step="0.1" type="number" value={requestQuota} onChange={(event) => setRequestQuota(event.target.value)} className={inputClassName} />
            </label>
            <label className="block min-w-0">
              <span className="mb-[3px] block text-[7px] font-medium text-ink">Burst Rate Limit (Requests / Min)</span>
              <input required min="0" step="1" type="number" value={burstRate} onChange={(event) => setBurstRate(event.target.value)} className={inputClassName} />
            </label>
            <label className="block min-w-0">
              <span className="mb-[3px] block text-[7px] font-medium text-ink">Monthly Spend Cap (₹)</span>
              <input required min="0" step="1" type="number" value={spendCap} onChange={(event) => setSpendCap(event.target.value)} className={inputClassName} />
            </label>
            <label className="block min-w-0">
              <span className="mb-[3px] block text-[7px] font-medium text-ink">Limit Breach Action</span>
              <select value={breachAction} onChange={(event) => setBreachAction(event.target.value)} className={inputClassName}>
                <option>Notify &amp; Alert</option><option>Throttle Requests</option><option>Block Requests</option>
              </select>
            </label>
            <label className="block min-w-0">
              <span className="mb-[3px] block text-[7px] font-medium text-ink">API Notification Email / Webhook</span>
              <input type="email" value={notification} onChange={(event) => setNotification(event.target.value)} className={inputClassName} />
            </label>
            <label className="block min-w-0 sm:col-span-2">
              <span className="mb-[3px] block text-[7px] font-medium text-ink">Monthly Budget Headroom Allowance</span>
              <input aria-label="Monthly Budget Headroom Allowance" type="range" min="0" max="100" value={budgetHeadroom} onChange={(event) => setBudgetHeadroom(event.target.value)} className="h-[14px] w-full accent-primary" />
              <span className="flex justify-between text-[6px] text-muted"><span>{budgetHeadroom}% (Set)</span><span>100% (Default)</span></span>
            </label>
            <label className="block min-w-0 sm:col-span-2">
              <span className="mb-[3px] block text-[7px] font-medium text-ink">Policy Adjustment Notes</span>
              <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={2} className="w-full resize-y rounded-[6px] border border-line bg-white px-[8px] py-[6px] text-[8px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100" />
            </label>
          </div>
        </form>

        <section aria-label="Top consumed API endpoints" className="mt-[7px] rounded-[8px] border border-line p-[8px]">
          <h2 className="mb-[5px] text-[8px] font-semibold text-ink">Top Consumed API Endpoints</h2>
          <div className="space-y-[4px]">
            {[
              ["GET /v2/inventory/stock-levels", "30%"],
              ["POST /v2/orders/bulk-sync", "27%"],
            ].map(([endpoint, share]) => (
              <div key={endpoint} className="flex items-center justify-between gap-[8px] rounded-[5px] bg-slate-50 px-[7px] py-[5px]">
                <code className="truncate text-[7px] text-ink">{endpoint}</code>
                <span className="shrink-0 rounded-full bg-blue-50 px-[6px] py-[2px] text-[7px] font-medium text-primary">{share}</span>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-[7px] flex justify-end gap-[6px] border-t border-line pt-[7px]">
          <button type="button" onClick={onClose} className="h-[27px] rounded-[6px] border border-line bg-white px-[9px] text-[8px] font-medium text-ink hover:bg-slate-50">Cancel</button>
          <button type="submit" form="api-quota-policy-form" className="h-[27px] rounded-[6px] bg-primary px-[10px] text-[8px] font-medium text-white hover:bg-blue-700">Save Policy</button>
        </footer>
      </section>
    </div>
  );
}

export default function APIUsageCost({ onNavigate }) {
  const [range, setRange] = useState("30D");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [policies, setPolicies] = useState({});
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} activePage="API Usage & Cost" onNavigate={onNavigate} />
      <div className="min-h-screen xl:ml-[250px]">
        <Topbar onMenu={() => setMenuOpen(true)} pageName="API Usage & Cost" />
        <main className="mx-auto max-w-[1740px] space-y-[9px] px-[10px] py-[16px] sm:px-[14px] md:px-[16px]">
          <header className="flex flex-col justify-between gap-[8px] xl:flex-row xl:items-center">
            <div className="min-w-0">
              <h1 className="text-[15px] font-semibold leading-[20px] text-ink">API Usage &amp; Cost Management</h1>
              <p className="text-[8px] leading-[12px] text-muted">Monitor, analyze and optimize API consumption, cost and performance across all jewellery clients.</p>
            </div>
            <div className="flex flex-wrap items-center gap-[5px]">
              <button type="button" className="inline-flex h-[26px] items-center gap-[5px] rounded-[6px] border border-line bg-white px-[7px] text-[7px] font-medium text-ink"><CalendarDays size={10} />01 Jan 2025 - 31 Jan 2025<ChevronDown size={9} /></button>
              <div className="flex h-[26px] items-center rounded-[6px] border border-line bg-white p-[2px]">
                {["Today", "7D", "30D", "90D"].map((period) => (
                  <button key={period} type="button" aria-pressed={range === period} onClick={() => setRange(period)} className={`h-[20px] rounded-[4px] px-[7px] text-[7px] ${range === period ? "bg-blue-50 font-semibold text-primary" : "text-muted hover:bg-slate-50"}`}>{period}</button>
                ))}
              </div>
            </div>
          </header>

          <section aria-label="API usage metrics" className="grid grid-cols-2 gap-[6px] sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            <MetricCard title="Total API Requests" value="28,42,76,109" note="+18.4% vs previous period" icon={Activity} />
            <MetricCard title="Successful Requests" value="27,99,49,545" note="98.48% Success Rate" icon={CheckCircle2} tone="green" />
            <MetricCard title="Failed Requests" value="45,87,899" note="1.52% Failure Rate" icon={AlertTriangle} tone="red" trend="down" />
            <MetricCard title="Total API Cost" value="₹16,89,888" note="+18.4% vs previous period" icon={Zap} tone="amber" />
            <MetricCard title="Active APIs" value="42" note="Platform + Client" icon={Activity} tone="red" trend="flat" />
            <MetricCard title="Active Clients" value="100/100" note="+10% Onboarded" icon={ShieldCheck} tone="blue" />
            <MetricCard title="Upcoming Renewals" value="12" note="Next 30 days" icon={CalendarDays} tone="blue" trend="flat" />
          </section>

          <div className="grid min-w-0 grid-cols-1 gap-[7px] xl:grid-cols-[minmax(0,2.1fr)_minmax(205px,0.9fr)]">
            <div className="grid min-w-0 grid-cols-1 gap-[7px] lg:grid-cols-2">
              <TrendChart title="API Request Volume (Client-wide)" badge="98.8M" series={[28, 38, 35, 54, 60, 58, 68, 72, 70, 79, 84]} />
              <TrendChart title="API Cost Trend" badge="₹52.4L" color="#0f9f9a" series={[22, 32, 29, 42, 48, 45, 59, 57, 63, 66, 78]} />
              <div className="lg:col-span-2"><ClientTable onSelectClient={setSelectedClient} /></div>
            </div>
            <aside className="grid min-w-0 grid-cols-1 gap-[7px] sm:grid-cols-2 xl:grid-cols-1">
              <HealthPanel />
              <RateLimitPanel />
              <AlertsPanel />
              <TopApisPanel />
              <CostBreakdownPanel />
            </aside>
          </div>
        </main>
      </div>
      {selectedClient && (
        <APIQuotaPolicyModal
          client={selectedClient}
          policy={policies[selectedClient.name]}
          onClose={() => setSelectedClient(null)}
          onSave={(policy) => {
            setPolicies((current) => ({ ...current, [selectedClient.name]: policy }));
            setSelectedClient(null);
          }}
        />
      )}
    </div>
  );
}
