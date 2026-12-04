import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Banknote,
  Bell,
  Boxes,
  Building,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  CircleHelp,
  Code2,
  CreditCard,
  Database,
  Eye,
  FileBarChart,
  FileText,
  Gauge,
  Gem,
  Globe,
  HeartPulse,
  LayoutDashboard,
  Menu,
  Pencil,
  Plug,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  UserPlus,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

const panel =
  "rounded-[13px] border border-line bg-white shadow-panel";

const navigation = [
  {
    label: "CORE OPERATIONS",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, active: true },
      { label: "Organization", icon: Building2, badge: "100" },
      { label: "Onboarding", icon: UserPlus },
      { label: "Subscriptions & Billing", icon: CreditCard },
      { label: "Invoice", icon: FileText },
      { label: "TopUp", icon: Banknote },
    ],
  },
  {
    label: "API & PLATFORM",
    items: [
      { label: "API Usage & Cost", icon: Activity },
      { label: "API Management", icon: Code2 },
      { label: "Rate Limits & Policies", icon: Gauge },
      { label: "Modules & Features", icon: Boxes },
      { label: "Integrations", icon: Plug },
      { label: "White-Label & Domains", icon: Globe },
    ],
  },
  {
    label: "GOVERNANCE",
    items: [
      { label: "Usage Analytics", icon: FileBarChart },
      { label: "Cost & Budget Rules", icon: Banknote },
      { label: "Alerts & Incidents", icon: Bell, badge: "12", danger: true },
      { label: "Reports & Exports", icon: FileText },
      { label: "System Health", icon: HeartPulse },
      { label: "Administration", icon: Settings },
    ],
  },
];

const metrics = [
  {
    title: "Total Clients",
    value: "92 / 100",
    delta: "92% Capacity · +3 (30d)",
    icon: Users,
    tone: "blue",
    trend: "up",
  },
  {
    title: "Active Clients",
    value: "86",
    delta: "+4.9%",
    icon: Building,
    tone: "green",
    trend: "up",
  },
  {
    title: "Trial Clients",
    value: "8",
    delta: "-11.1%",
    icon: Activity,
    tone: "red",
    trend: "down",
  },
  {
    title: "Monthly Recurring Revenue (MRR)",
    value: "₹7.99L",
    delta: "+6.4%",
    icon: Zap,
    tone: "blue",
    trend: "up",
  },
  {
    title: "Net Revenue (Last 30 Days)",
    value: "₹26.47L",
    delta: "+6.2%",
    icon: ArrowUpRight,
    tone: "green",
    trend: "up",
  },
  {
    title: "Support SLA (Resolution ≤ 8h)",
    value: "96.8%",
    delta: "+1.9 pp",
    icon: CircleHelp,
    tone: "indigo",
    trend: "up",
  },
];

const alerts = [
  { title: "Predicted Churn Risk", value: "5 Clients (5.4%)", flag: "High", icon: AlertTriangle, color: "red" },
  { title: "Cross-Sell Opportunities", value: "28 Clients", flag: "Est. +₹3.4L MRR", icon: Gem, color: "blue" },
  { title: "High-Value Clients", value: "12 Clients", flag: "72% of MRR", icon: Sparkles, color: "green" },
  { title: "Low Stock Alerts", value: "37 SKUs", flag: "11 Clients", icon: ShoppingBag, color: "orange" },
  { title: "Billing Anomalies", value: "3 Clients", flag: "₹1.26L", icon: Banknote, color: "red" },
  { title: "Onboarding Bottlenecks", value: "4 Clients", flag: "Avg. delay 2.8 days", icon: Workflow, color: "indigo" },
];

const clients = [
  ["SN", "Shree Nitha Jewellers", "Chennai", "Enterprise", "12", "4 active +4", "96%", "₹1.42L", "Active"],
  ["RG", "Rajlaxmi Gold House", "Bengaluru", "Enterprise", "6", "4 active +3", "93%", "₹0.98L", "Active"],
  ["HG", "Heritage Gems", "Mumbai", "Enterprise", "9", "4 active +4", "95%", "₹1.36L", "Active"],
  ["KS", "Kundan Studio", "Delhi", "Growth", "4", "3 active +3", "78%", "₹0.64L", "Trial (12 days)"],
  ["SA", "Silver Aura", "Hyderabad", "Starter", "2", "3 active +2", "88%", "₹0.42L", "Active"],
  ["MJ", "Mangalam Jewels", "Kolkata", "Growth", "5", "3 active +3", "91%", "₹0.86L", "Active"],
  ["JJ", "Joyalukkas Jewellers", "Kochi", "Enterprise", "11", "4 active +4", "97%", "₹1.68L", "Active"],
  ["LJ", "Lalitha Jewellery", "Coimbatore", "Enterprise", "7", "4 active +3", "89%", "₹0.92L", "Setup in Progress"],
];

const adoption = [
  ["Inventory", 96], ["POS", 93], ["CRM", 81], ["Manufacturing", 72], ["Gold Savings", 88], ["RFID", 76],
  ["E-commerce", 69], ["Accounts", 90], ["B2B Orders", 67], ["Repair & Service", 62], ["Loyalty", 58], ["HR / Admin", 75],
];

function Logo() {
  return (
    <div className="flex h-[60px] items-center justify-center border-b border-line">
      <div className="flex flex-col items-center leading-none text-primary">
        <div className="relative flex h-[23px] w-[23px] items-center justify-center rounded-full border border-primary/80">
          <Gem size={13} strokeWidth={1.2} />
          <span className="absolute -left-[2px] top-[10px] h-px w-[25px] bg-primary/60" />
        </div>
        <span className="mt-[2px] text-[8px] font-semibold tracking-[0.07em]">JEWELSPIRE</span>
        <span className="mt-[1px] text-[5px] tracking-wide">by Disha</span>
      </div>
    </div>
  );
}

export function Sidebar({ open, onClose, activePage = "Dashboard", onNavigate }) {
  return (
    <>
      {open && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-30 bg-slate-900/30 xl:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 w-[250px] border-r border-line bg-white transition-transform duration-200 xl:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <Logo />
        <nav className="h-[calc(100vh-60px)] overflow-y-auto px-[16px] pb-6 pt-[31px]">
          {navigation.map((group) => (
            <section key={group.label} className="mb-[15px]">
              <h2 className="mb-[6px] px-[9px] text-[10px] font-semibold tracking-[0.035em] text-muted">{group.label}</h2>
              <ul className="space-y-[2px]">
                {group.items.map(({ label, icon: Icon, badge, danger }) => {
                  const active = label === activePage;
                  return (
                  <li key={label}>
                    <button onClick={() => { onNavigate?.(label); onClose?.(); }} className={`flex h-[34px] w-full items-center gap-[10px] rounded-[8px] px-[10px] text-left text-[13px] font-medium transition-colors ${active ? "bg-[#EFF6FF] text-primary" : "text-ink hover:bg-slate-50"}`}>
                      <Icon size={15} strokeWidth={1.8} className={active ? "text-primary" : "text-muted"} />
                      <span className="min-w-0 flex-1 truncate">{label}</span>
                      {badge && <span className={`rounded-full border px-[7px] py-[1px] text-[10px] ${danger ? "border-red-200 bg-red-50 text-red-500" : "border-line bg-slate-50 text-muted"}`}>{badge}</span>}
                    </button>
                  </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </nav>
      </aside>
    </>
  );
}

export function Topbar({ onMenu, pageName = "Dashboard" }) {
  const [query, setQuery] = useState("");
  return (
    <header className="sticky top-0 z-20 flex h-[60px] items-center justify-between border-b border-line bg-white/95 px-4 backdrop-blur md:px-5 xl:px-[16px]">
      <div className="flex min-w-0 items-center gap-3">
        <button aria-label="Open navigation" onClick={onMenu} className="rounded-md p-2 text-muted hover:bg-slate-100 xl:hidden"><Menu size={19} /></button>
        <span className="hidden items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-[12px] py-[6px] text-[12px] font-medium text-primary sm:inline-flex">
          <ShieldCheck size={14} /> Enterprise Control Centre
        </span>
        <span className="hidden text-slate-300 sm:inline">/</span>
        <span className="truncate text-[12px] font-medium text-ink">{pageName}</span>
      </div>
      <div className="flex min-w-0 items-center gap-[9px]">
        <label className="hidden h-[38px] w-[340px] items-center gap-2 rounded-[9px] border border-line bg-slate-50 px-[12px] text-muted lg:flex">
          <Search size={15} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Clients, API, request ID, or cost..." className="w-full bg-transparent text-[12px] text-ink outline-none placeholder:text-muted" />
        </label>
        <button aria-label="Notifications" className="relative flex h-[38px] w-[38px] items-center justify-center rounded-[9px] border border-line text-muted hover:bg-slate-50"><Bell size={16} /><span className="absolute right-[9px] top-[8px] h-[6px] w-[6px] rounded-full bg-red-500 ring-2 ring-white" /></button>
        <button aria-label="Help" className="hidden h-[38px] w-[38px] items-center justify-center rounded-[9px] border border-line text-muted hover:bg-slate-50 sm:flex"><CircleHelp size={16} /></button>
        <button className="flex items-center gap-[8px] rounded-full border border-line py-[4px] pl-[5px] pr-[8px] text-left hover:bg-slate-50">
          <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-white">SA</span>
          <span className="hidden leading-tight sm:block"><span className="block text-[12px] font-semibold text-ink">Super Admin</span><span className="block text-[10px] text-muted">Platform Owner</span></span>
          <ChevronDown size={13} className="hidden text-muted sm:block" />
        </button>
      </div>
    </header>
  );
}

function MetricCard({ item }) {
  const Icon = item.icon;
  const toneStyles = {
    blue: "bg-blue-50 text-primary",
    green: "bg-emerald-50 text-emerald-600",
    red: "bg-red-50 text-red-500",
    indigo: "bg-indigo-50 text-indigo-500",
  };
  return (
    <article className={`${panel} relative flex min-h-[128px] flex-col overflow-hidden px-[13px] py-[11px]`}>
      <div className="flex items-start justify-between gap-1">
        <h3 className="max-w-[calc(100%-32px)] text-[12px] leading-[15px] text-muted">{item.title}</h3>
        <span className={`flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-[7px] ${toneStyles[item.tone]}`}><Icon size={14} strokeWidth={1.9} /></span>
      </div>
      <p className="mt-[5px] text-[20px] font-semibold leading-[25px] tracking-[-0.03em] text-ink">{item.value}</p>
      <div className="mt-auto flex items-end justify-between gap-1 pt-1">
        <span className={`text-[11px] font-medium ${item.trend === "down" ? "text-red-500" : "text-emerald-600"}`}>{item.delta}</span>
        <svg viewBox="0 0 64 24" className="h-[21px] w-[64px] shrink-0" aria-hidden="true">
          {item.trend === "down" ? <polyline points="2,6 15,12 24,9 37,17 47,15 62,22" fill="none" stroke="#ef4444" strokeWidth="1.5" /> : <polyline points="2,21 14,18 25,15 37,12 50,7 62,4" fill="none" stroke="#00a76f" strokeWidth="1.5" />}
        </svg>
      </div>
    </article>
  );
}

function AlertStrip() {
  const colors = {
    red: { icon: "text-red-500", pill: "border-red-200 bg-red-50 text-red-500" },
    blue: { icon: "text-primary", pill: "border-blue-200 bg-blue-50 text-primary" },
    green: { icon: "text-emerald-600", pill: "border-emerald-200 bg-emerald-50 text-emerald-600" },
    orange: { icon: "text-orange-500", pill: "border-orange-200 bg-orange-50 text-orange-600" },
    indigo: { icon: "text-indigo-500", pill: "border-indigo-200 bg-indigo-50 text-indigo-500" },
  };
  return (
    <section className={`${panel} grid grid-cols-1 gap-[7px] p-[9px] sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6`}>
      {alerts.map(({ title, value, flag, icon: Icon, color }) => (
        <article key={title} className="min-w-0 rounded-[10px] border border-line bg-slate-50/80 px-[11px] py-[10px]">
          <h3 className="flex items-center gap-[6px] truncate text-[11px] font-medium text-muted"><Icon size={13} className={colors[color].icon} />{title}</h3>
          <div className="mt-[8px] flex flex-wrap items-center justify-between gap-1">
            <span className="text-[11px] font-semibold text-ink">{value}</span>
            <span className={`whitespace-nowrap rounded-full border px-[7px] py-[3px] text-[10px] font-medium ${colors[color].pill}`}>{flag}</span>
          </div>
        </article>
      ))}
    </section>
  );
}

function ChartPanel({ title, badge, children, className = "" }) {
  return (
    <section className={`${panel} min-w-0 overflow-hidden p-[13px] ${className}`}>
      <div className="mb-[10px] flex min-h-[19px] items-center justify-between gap-2">
        <h2 className="truncate text-[12px] font-semibold text-ink">{title}</h2>
        {badge && <span className="whitespace-nowrap rounded-full border border-blue-100 bg-blue-50 px-[8px] py-[3px] text-[10px] font-medium text-primary">{badge}</span>}
      </div>
      {children}
    </section>
  );
}

function RevenueChart() {
  return (
    <div className="relative h-[118px] pl-[27px]">
      <div className="absolute inset-y-0 left-0 flex flex-col justify-between pb-[17px] text-[9px] text-muted"><span>₹9L</span><span>₹8L</span><span>₹7L</span><span>₹6L</span></div>
      <div className="absolute inset-x-0 top-[4px] bottom-[20px] flex flex-col justify-between">
        {[0, 1, 2, 3].map((line) => <div key={line} className="border-t border-slate-100" />)}
      </div>
      <svg viewBox="0 0 300 108" preserveAspectRatio="none" className="relative h-[96px] w-full">
        <defs><linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity=".18" /><stop offset="100%" stopColor="#2563eb" stopOpacity="0" /></linearGradient></defs>
        <path d="M8 81 L57 69 L106 57 L155 46 L204 35 L253 23 L292 12 L292 103 L8 103 Z" fill="url(#revenueFill)" />
        <polyline points="8,81 57,69 106,57 155,46 204,35 253,23 292,12" fill="none" stroke="#2563eb" strokeWidth="2.5" />
        {[8, 57, 106, 155, 204, 253, 292].map((x, i) => <circle key={x} cx={x} cy={[81, 69, 57, 46, 35, 23, 12][i]} r="3.3" fill="#2563eb" />)}
      </svg>
      <div className="absolute bottom-0 left-[27px] right-0 flex justify-between text-[9px] text-muted"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
    </div>
  );
}

function GrowthChart() {
  const values = [76, 78, 80, 83, 87, 92];
  return (
    <div className="relative h-[118px] pl-[25px]">
      <div className="absolute inset-y-0 left-0 flex flex-col justify-between pb-[18px] text-[9px] text-muted"><span>100</span><span>90</span><span>80</span><span>70</span></div>
      <div className="absolute inset-x-0 top-[3px] bottom-[20px] flex flex-col justify-between">{[0, 1, 2, 3].map((line) => <div key={line} className="border-t border-slate-100" />)}</div>
      <div className="relative flex h-[98px] items-end justify-around px-1">
        {values.map((value, index) => <div key={value} className="flex h-full flex-col items-center justify-end">
          <span className="mb-[3px] text-[9px] font-semibold text-ink">{value}</span>
          <div className={`w-[21px] rounded-t-[4px] ${index === 5 ? "bg-primary" : "bg-blue-300"}`} style={{ height: `${(value - 68) * 2.05}px` }} />
        </div>)}
      </div>
      <div className="absolute bottom-0 left-[25px] right-0 flex justify-around text-[9px] text-muted"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
    </div>
  );
}

function Donut({ percent, label, colors = ["#2563eb", "#0ea5e9", "#10b981", "#f59e0b", "#94a3b8"] }) {
  const stops = colors.map((color, index) => `${color} ${index * 19}% ${(index + 1) * 19 - 1}%`).join(", ");
  return (
    <div className="relative flex h-[92px] w-[92px] shrink-0 items-center justify-center rounded-full" style={{ background: `conic-gradient(${stops})` }}>
      <div className="absolute inset-[10px] flex flex-col items-center justify-center rounded-full bg-white text-center">
        <span className="text-[18px] font-semibold leading-5 text-ink">{percent}</span>
        <span className="mt-[2px] text-[9px] text-muted">{label}</span>
      </div>
    </div>
  );
}

function PlanPanel() {
  return (
    <ChartPanel title="Plan Distribution (by Clients)" className="min-h-[178px]">
      <div className="flex h-[119px] items-center gap-[10px]">
        <Donut percent="86" label="Active Clients" colors={["#2563eb", "#0ea5e9", "#f59e0b", "#ef4444", "#94a3b8"]} />
        <div className="min-w-0 flex-1 space-y-[7px] text-[10px]">
          {[["Enterprise", "38 (44.2%)", "#2563eb"], ["Growth", "22 (25.6%)", "#0ea5e9"], ["Starter", "14 (16.3%)", "#f59e0b"], ["Trial", "8 (9.3%)", "#ef4444"], ["Other", "4 (4.6%)", "#94a3b8"]].map(([name, count, color]) => (
            <div key={name} className="flex items-center justify-between gap-1"><span className="flex items-center gap-[5px] text-muted"><i className="h-[6px] w-[6px] rounded-full" style={{ backgroundColor: color }} />{name}</span><b className="whitespace-nowrap font-medium text-ink">{count}</b></div>
          ))}
        </div>
      </div>
    </ChartPanel>
  );
}

function AdoptionDonutPanel() {
  return (
    <ChartPanel title="Module Adoption (Across Clients)" className="min-h-[178px]">
      <div className="flex h-[119px] items-center gap-[10px]">
        <Donut percent="88%" label="Avg. Adoption" colors={["#10b981", "#2563eb", "#0ea5e9", "#f59e0b", "#ef4444"]} />
        <div className="min-w-0 flex-1 space-y-[9px] text-[10px]">
          {[["≥ 90%", "52 Clients", "#10b981"], ["70 – 89%", "24 Clients", "#2563eb"], ["50 – 69%", "7 Clients", "#f59e0b"], ["< 50%", "3 Clients", "#ef4444"]].map(([name, count, color]) => (
            <div key={name} className="flex items-center justify-between gap-1"><span className="flex items-center gap-[5px] text-muted"><i className="h-[6px] w-[6px] rounded-full" style={{ backgroundColor: color }} />{name}</span><b className="whitespace-nowrap font-medium text-ink">{count}</b></div>
          ))}
        </div>
      </div>
    </ChartPanel>
  );
}

function SupportPanel() {
  return (
    <ChartPanel title="Support Resolution Performance" className="min-h-[178px]">
      <div className="flex h-[120px] items-center gap-[13px]">
        <div className="flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-full border-[4px] border-emerald-600 text-[11px] font-semibold text-ink">96.8%</div>
        <div className="min-w-0 flex-1 space-y-[9px] text-[10px]">
          {["Avg. First Response", "Avg. Resolution", "Escalations"].map((item, index) => (
            <div key={item} className="flex items-center justify-between gap-1 text-muted"><span className="truncate">{item}</span><span className="whitespace-nowrap font-medium text-ink">{["14 min", "4.6 h", "3"][index]} <b className="text-emerald-600">{["-22%", "-18%", "-40%"][index]}</b></span></div>
          ))}
        </div>
      </div>
    </ChartPanel>
  );
}

function FunnelPanel() {
  const funnel = [["Leads", 24, 100], ["KYC in Progress", 18, 75], ["Plan Selected", 12, 57], ["Setup in Progress", 10, 48], ["Go-Live", 8, 36]];
  return (
    <ChartPanel title="Onboarding Funnel" badge="Last 30 Days" className="min-h-[178px]">
      <div className="space-y-[10px] pt-[3px]">
        {funnel.map(([label, count, width], index) => (
          <div key={label} className="flex items-center gap-[8px] text-[10px]">
            <span className="w-[91px] shrink-0 truncate text-muted">{label}</span>
            <div className="h-[6px] flex-1 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${index === 4 ? "bg-emerald-600" : index === 2 ? "bg-cyan-600" : "bg-primary"}`} style={{ width: `${width}%` }} /></div>
            <b className="w-[20px] text-right font-medium text-ink">{count}</b>
          </div>
        ))}
      </div>
    </ChartPanel>
  );
}

function PaymentPanel() {
  return (
    <ChartPanel title="Payment Collection Fund" className="min-h-[178px]">
      <div className="flex h-[120px] items-center gap-[12px]">
        <Donut percent="₹28.17L" label="Invoiced" colors={["#00a76f", "#10b981", "#059669", "#f59e0b", "#ef4444"]} />
        <div className="min-w-0 flex-1 space-y-[10px] text-[10px]">
          {[["Collected", "₹26.47L (94%)", "#10b981"], ["Pending", "₹1.26L (4.5%)", "#f59e0b"], ["Overdue", "₹0.44L (1.6%)", "#ef4444"]].map(([name, value, color]) => (
            <div key={name} className="flex items-center justify-between gap-1"><span className="flex items-center gap-[5px] text-muted"><i className="h-[6px] w-[6px] rounded-full" style={{ backgroundColor: color }} />{name}</span><b className="whitespace-nowrap font-medium text-ink">{value}</b></div>
          ))}
        </div>
      </div>
    </ChartPanel>
  );
}

function HeatmapPanel() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const rows = ["Inventory", "POS", "CRM", "Manufacture", "E-commerce", "Gold Savings"];
  return (
    <ChartPanel title="FEATURE USAGE HEATMAP" className="min-h-[178px]">
      <div className="grid grid-cols-[68px_repeat(7,minmax(0,1fr))] items-center gap-x-[4px] gap-y-[7px] text-[9px]">
        <span />
        {days.map((day) => <span key={day} className="text-center text-muted">{day}</span>)}
        {rows.map((row, rowIndex) => <div key={row} className="contents">
          <span className="truncate text-ink">{row}</span>
          {days.map((day, columnIndex) => <span key={day} className={`h-[9px] rounded-[2px] ${((rowIndex + columnIndex) % 4 === 0) ? "bg-blue-200" : ((rowIndex * 3 + columnIndex) % 5 === 0) ? "bg-blue-400" : "bg-primary"}`} />)}
        </div>)}
      </div>
    </ChartPanel>
  );
}

function HealthBar({ value }) {
  const numeric = parseInt(value, 10);
  const color = numeric < 80 ? "bg-orange-500" : "bg-emerald-600";
  return <div className="flex items-center gap-[7px]"><span className={`font-semibold ${numeric < 80 ? "text-orange-600" : "text-emerald-600"}`}>{value}</span><span className="h-[4px] w-[42px] rounded-full bg-slate-100"><i className={`block h-full rounded-full ${color}`} style={{ width: `${numeric}%` }} /></span></div>;
}

function ClientTable({ onNavigate }) {
  return (
    <section className={`${panel} overflow-hidden`}>
      <div className="flex items-center justify-between gap-2 border-b border-line px-[16px] py-[12px]">
        <h2 className="text-[13px] font-semibold text-ink">Clients Directory (8 of 92 Clients)</h2>
        <button type="button" onClick={() => onNavigate?.("Organization")} className="flex items-center gap-1 whitespace-nowrap text-[11px] font-medium text-primary hover:text-blue-700">View All Clients <ArrowUpRight size={13} /></button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] border-collapse text-left text-[11px]">
          <thead className="bg-slate-50 text-muted">
            <tr>{["#", "Business Name", "City", "Plan", "Branches", "Modules Active", "Health Score", "MRR (₹)", "Onboarding Status", "Actions"].map((heading) => <th key={heading} className="whitespace-nowrap border-b border-line px-[12px] py-[9px] font-semibold">{heading}</th>)}</tr>
          </thead>
          <tbody>
            {clients.map(([initials, name, city, plan, branches, modules, health, mrr, status], index) => (
              <tr key={name} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70">
                <td className="px-[12px] py-[9px] text-muted">{index + 1}</td>
                <td className="whitespace-nowrap px-[12px] py-[9px]"><span className="mr-[8px] inline-flex h-[25px] w-[25px] items-center justify-center rounded-[7px] bg-blue-50 text-[9px] font-semibold text-primary">{initials}</span><span className="font-semibold text-ink">{name}</span></td>
                <td className="px-[12px] py-[9px] text-muted">{city}</td>
                <td className="px-[12px] py-[9px]"><span className="rounded-full border border-blue-100 bg-blue-50 px-[9px] py-[4px] text-primary">{plan}</span></td>
                <td className="px-[12px] py-[9px] font-medium text-ink">{branches}</td>
                <td className="px-[12px] py-[9px]"><span className="rounded-[6px] bg-slate-50 px-[8px] py-[5px] font-medium text-ink">{modules}</span></td>
                <td className="px-[12px] py-[9px]"><HealthBar value={health} /></td>
                <td className="whitespace-nowrap px-[12px] py-[9px] font-semibold text-ink">{mrr}</td>
                <td className="px-[12px] py-[9px]"><span className={`whitespace-nowrap rounded-full border px-[9px] py-[4px] ${status === "Active" ? "border-emerald-200 bg-emerald-50 text-emerald-600" : status.startsWith("Trial") ? "border-orange-200 bg-orange-50 text-orange-600" : "border-blue-100 bg-blue-50 text-primary"}`}>{status}</span></td>
                <td className="px-[12px] py-[9px]"><div className="flex items-center gap-[8px] text-muted"><button aria-label={`View ${name}`}><Eye size={14} /></button><button aria-label={`Edit ${name}`}><Pencil size={13} /></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function IndiaMap() {
  return (
    <svg viewBox="0 0 330 320" className="h-full w-full" role="img" aria-label="Map of India with client locations">
      <path d="M119 22 145 22 159 42 152 67 175 85 194 92 213 114 238 121 263 111 282 126 279 150 258 166 232 170 216 190 204 222 190 247 179 276 163 298 149 291 142 267 127 251 119 229 102 218 96 197 79 181 69 159 80 143 96 132 89 112 108 98 111 75 119 58Z" fill="#eff6ff" stroke="#7ab5ff" strokeWidth="2" />
      <path d="M116 80 150 105 121 137 98 178 148 197 181 225 158 275" fill="none" stroke="#93c5fd" strokeDasharray="4 5" strokeWidth="1.5" />
      {[[144, 99], [122, 137], [98, 178], [153, 198], [178, 226], [158, 275], [168, 256], [185, 218]].map(([x, y]) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="7" fill="#2563eb" fillOpacity=".15" /><circle cx={x} cy={y} r="3.5" fill="#2563eb" /></g>)}
    </svg>
  );
}

function NetworkSection() {
  const statistics = [
    [Building2, "92 Active Clients", "of 100", "blue"],
    [Store, "148 Branches", "↑ +9 this month", "green"],
    [Building, "18 Warehouses", "", "cyan"],
    [Boxes, "18 Manufacturing Units", "", "indigo"],
    [Globe, "92 Live Websites", "↑ +6 this month", "green"],
  ];
  const locations = [["Tamil Nadu", "28"], ["Maharashtra", "24"], ["Karnataka", "18"], ["Telangana", "14"], ["Delhi", "12"], ["Others", "52"]];
  const iconTones = { blue: "bg-blue-50 text-primary", green: "bg-emerald-50 text-emerald-600", cyan: "bg-cyan-50 text-cyan-600", indigo: "bg-indigo-50 text-indigo-500" };
  return (
    <section className={`${panel} p-[15px]`}>
      <div className="mb-[11px] flex items-center justify-between">
        <h2 className="flex items-center gap-1 text-[13px] font-semibold text-ink">Client Network – India <CircleHelp size={12} className="text-muted" /></h2>
        <button className="flex items-center gap-1 text-[11px] font-medium text-primary">View Details <ArrowUpRight size={13} /></button>
      </div>
      <div className="grid gap-[14px] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex h-[220px] items-center justify-center rounded-[11px] border border-line bg-slate-50/80 p-2"><IndiaMap /></div>
        <div className="space-y-[8px]">
          {statistics.map(([Icon, title, hint, tone]) => <div key={title} className="flex h-[42px] items-center gap-[9px] rounded-[9px] border border-line bg-slate-50/70 px-[10px]">
            <span className={`flex h-[25px] w-[25px] items-center justify-center rounded-[6px] ${iconTones[tone]}`}><Icon size={14} /></span>
            <b className="min-w-0 flex-1 truncate text-[11px] font-semibold text-ink">{title}</b><span className={`whitespace-nowrap text-[10px] ${hint.startsWith("↑") ? "font-medium text-emerald-600" : "text-muted"}`}>{hint}</span>
          </div>)}
        </div>
      </div>
      <div className="mt-[14px] border-t border-slate-100 pt-[11px]">
        <h3 className="mb-[8px] text-[10px] font-semibold text-muted">Top States (by Branches)</h3>
        <div className="grid grid-cols-2 gap-[7px] sm:grid-cols-3 lg:grid-cols-6">
          {locations.map(([state, count]) => <div key={state} className="flex items-center justify-between gap-2 rounded-[7px] border border-line bg-slate-50 px-[9px] py-[8px] text-[10px]"><span className="truncate text-muted">{state}</span><b className="font-semibold text-ink">{count}</b></div>)}
        </div>
      </div>
    </section>
  );
}

function AdoptionSection() {
  return (
    <section className={`${panel} p-[15px]`}>
      <div className="mb-[11px] flex items-center justify-between gap-2">
        <h2 className="text-[13px] font-semibold text-ink">Module Adoption (Across Active Clients)</h2>
        <span className="rounded-full border border-blue-100 bg-blue-50 px-[9px] py-[4px] text-[10px] font-medium text-primary">Overall Adoption: 88%</span>
      </div>
      <div className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {adoption.map(([name, value]) => <div key={name} className="rounded-[9px] border border-line bg-slate-50/80 px-[10px] py-[9px]">
          <div className="mb-[7px] flex items-center justify-between gap-1 text-[10px]"><b className="truncate font-medium text-ink">{name}</b><span className="font-semibold text-primary">{value}%</span></div>
          <div className="h-[5px] overflow-hidden rounded-full bg-slate-200"><div className={`h-full rounded-full ${value < 70 ? "bg-cyan-600" : "bg-primary"}`} style={{ width: `${value}%` }} /></div>
        </div>)}
      </div>
    </section>
  );
}

function PlatformSection() {
  const platforms = [
    [CalendarDays, "Scheduled Backups", "Daily (2:00 AM)", "Last: Today, 02:00 AM", "green"],
    [Workflow, "Workflows Automation", "24 Active", "2 Running", "blue"],
    [Activity, "API Health", "Healthy", "99.95%", "green"],
    [CreditCard, "Payment Gateway", "Online", "Razorpay, CC Avenue", "green"],
    [FileText, "WhatsApp/SMS Engine", "Active", "12,482 msgs (30d)", "green"],
    [Check, "GST Sync", "Synced", "Last: 10 min ago", "blue"],
    [Globe, "Website Sync", "Healthy", "92 sites · 5 min ago", "green"],
  ];
  return (
    <section className={`${panel} p-[15px]`}>
      <div className="mb-[11px] flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-ink">Platform Intelligence & Automation Engine</h2>
        <button className="flex items-center gap-1 text-[11px] font-medium text-primary">View All <ArrowUpRight size={13} /></button>
      </div>
      <div className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-7">
        {platforms.map(([Icon, name, state, detail, tone]) => <article key={name} className="min-h-[104px] rounded-[9px] border border-line bg-slate-50/80 p-[10px]">
          <h3 className="flex items-center gap-[6px] text-[10px] font-medium text-ink"><Icon size={13} className={tone === "green" ? "text-emerald-600" : "text-primary"} /><span className="truncate">{name}</span></h3>
          <p className={`mt-[10px] text-[11px] font-semibold ${tone === "green" ? "text-emerald-600" : "text-primary"}`}>{state}</p>
          <p className="mt-[5px] break-words text-[9px] leading-[14px] text-muted">{detail}</p>
        </article>)}
      </div>
    </section>
  );
}

function InfrastructureSection() {
  const items = [
    { title: "White-Label Theme", icon: Globe, value: "86 / 92 Clients", detail: "Custom branding enabled", tone: "blue", gauge: "94%" },
    { title: "Storage Utilization", icon: ShoppingBag, value: "18.4 TB / 25 TB", detail: "73.6% used", tone: "orange", bar: 74 },
    { title: "DB Isolation (Multi-Clients)", icon: Database, value: "92 Isolated Databases", detail: "100% Clients isolated", tone: "green" },
    { title: "Backup Success", icon: Check, value: "Last Backup: Today, 02:00 AM", detail: "Success Rate (30d): 100%", tone: "green" },
    { title: "Security Shield Score", icon: Shield, value: "98 / 100", detail: "Enterprise Grade", tone: "blue", segments: true },
  ];
  const tones = { blue: "text-primary", orange: "text-orange-500", green: "text-emerald-600" };
  return (
    <section className="grid grid-cols-1 gap-[9px] sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
      {items.map(({ title, icon: Icon, value, detail, tone, gauge, bar, segments }) => <article key={title} className={`${panel} min-h-[112px] p-[12px]`}>
        <h2 className="flex items-center gap-[6px] truncate text-[11px] font-semibold text-ink"><Icon size={14} className={tones[tone]} />{title}</h2>
        <div className="mt-[13px] flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold text-ink">{value}</p>
            <p className="mt-[4px] truncate text-[10px] text-muted">{detail}</p>
          </div>
          {gauge && <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full border-[4px] border-primary text-[10px] font-semibold text-ink">{gauge}</span>}
        </div>
        {bar && <div className="mt-[7px] h-[5px] overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-orange-500" style={{ width: `${bar}%` }} /></div>}
        {segments && <div className="mt-[8px] flex gap-[4px]">{Array.from({ length: 5 }, (_, index) => <span key={index} className="h-[5px] flex-1 rounded-full bg-emerald-600" />)}</div>}
      </article>)}
    </section>
  );
}

export default function Dashboard({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={onNavigate} />
      <div className="min-h-screen xl:ml-[250px]">
        <Topbar onMenu={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-[1740px] space-y-[14px] px-[14px] py-[16px] md:px-[16px]">
          <section className="flex flex-col justify-between gap-[12px] xl:flex-row xl:items-center">
            <div>
              <h1 className="text-[24px] font-semibold leading-[32px] tracking-[-0.025em] text-ink">Executive Dashboard</h1>
              <p className="text-[13px] leading-[20px] text-muted">Multi-Clients SaaS command centre across 92 jewellery businesses, 148 branches &amp; 4,892 active users.</p>
            </div>
            <div className="flex flex-wrap items-center gap-[9px]">
              <span className="inline-flex items-center gap-[6px] rounded-full border border-emerald-200 bg-emerald-50 px-[12px] py-[7px] text-[11px] font-medium text-emerald-600"><span className="h-[6px] w-[6px] rounded-full bg-emerald-500" />Uptime: 99.982% (30 days)</span>
              <button className="inline-flex items-center gap-[6px] rounded-full border border-blue-100 bg-blue-50 px-[12px] py-[7px] text-[11px] font-medium text-primary">API Usage &amp; Cost <ArrowUpRight size={13} /></button>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-[9px] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {metrics.map((item) => <MetricCard key={item.title} item={item} />)}
          </section>

          <AlertStrip />

          <section className="grid grid-cols-1 gap-[9px] sm:grid-cols-2 xl:grid-cols-4">
            <ChartPanel title="Revenue Trend (MRR)" badge="₹7.99L · +6.4%" className="min-h-[178px]"><RevenueChart /></ChartPanel>
            <ChartPanel title="Clients Growth" badge="+211% (6m)" className="min-h-[178px]"><GrowthChart /></ChartPanel>
            <PlanPanel />
            <AdoptionDonutPanel />
          </section>

          <section className="grid grid-cols-1 gap-[9px] sm:grid-cols-2 xl:grid-cols-4">
            <SupportPanel />
            <FunnelPanel />
            <PaymentPanel />
            <HeatmapPanel />
          </section>

          <ClientTable onNavigate={onNavigate} />
          <NetworkSection />
          <AdoptionSection />
          <PlatformSection />
          <InfrastructureSection />
        </main>
      </div>
    </div>
  );
}
