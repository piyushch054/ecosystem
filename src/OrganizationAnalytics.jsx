import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Bell,
  Building,
  Building2,
  CalendarDays,
  ChevronDown,
  CirclePause,
  CreditCard,
  Download,
  FileBarChart,
  FlaskConical,
  Gauge,
  MapPin,
  Plus,
  Search,
  Sparkles,
  UserPlus,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { Sidebar, Topbar } from "./Dashboard.jsx";

const panel = "rounded-[13px] border border-line bg-white shadow-panel";

const organizations = [
  { initials: "SJ", name: "Shree Jewellers", id: "SJ-001 · 428 GB · 2 min ago", owner: "Aarav Sharma", city: "Jaipur", region: "North", status: "Active", plan: "Business", billing: "Annual", branches: "2 of 5 Branches", users: "3 of 30 Users", mrr: "₹24,999", renewal: "Renews on 15 May" },
  { initials: "KJ", name: "Kalyan Jewels", id: "KJ-002 · 1.92 TB · 5 min ago", owner: "Neeraj Kalyan", city: "Delhi", region: "North", status: "Active", plan: "Enterprise", billing: "Annual", branches: "6 of 10 Branches", users: "18 of 100 Users", mrr: "₹49,999", renewal: "Renews on 12 May" },
  { initials: "MG", name: "Malabar Gold & Diamonds", id: "MG-003 · 1.12 TB · 8 min ago", owner: "Rahul Menon", city: "Bengaluru", region: "South", status: "Active", plan: "Enterprise", billing: "Annual", branches: "4 of 8 Branches", users: "12 of 50 Users", mrr: "₹24,999", renewal: "Renews on 28 Feb" },
  { initials: "TJ", name: "Tanishq Jewellery", id: "TJ-004 · 2.34 TB · 9 min ago", owner: "Vikram Joshi", city: "Mumbai", region: "West", status: "Active", plan: "Enterprise", billing: "Annual", branches: "8 of 12 Branches", users: "34 of 150 Users", mrr: "₹49,999", renewal: "Renews on 05 May" },
  { initials: "JK", name: "Joyalukkas", id: "JK-005 · 676 GB · 16 min ago", owner: "Sajid Ali", city: "Kochi", region: "South", status: "Active", plan: "Business", billing: "Monthly", branches: "3 of 6 Branches", users: "10 of 40 Users", mrr: "₹9,999", renewal: "Overdue by 2 days", overdue: true },
  { initials: "BJ", name: "Bhima Jewellers", id: "BJ-006 · 1.08 TB · 6 min ago", owner: "Ramesh Bhat", city: "Mangalore", region: "South", status: "Active", plan: "Business", billing: "Annual", branches: "5 of 8 Branches", users: "16 of 60 Users", mrr: "₹24,999", renewal: "Renews on 20 May" },
  { initials: "PC", name: "PC Chandra Jewellers", id: "PC-007 · 342 GB · 12 min ago", owner: "Subho Chandra", city: "Kolkata", region: "East", status: "Trial", plan: "Starter", billing: "Annual", branches: "1 of 3 Branches", users: "4 of 15 Users", mrr: "₹4,999", renewal: "Renews on 30 May" },
  { initials: "LJ", name: "Lalithaa Jewellers", id: "LJ-008 · 264 GB · 14 min ago", owner: "S. Ravikumar", city: "Chennai", region: "South", status: "Active", plan: "Starter", billing: "Annual", branches: "2 of 4 Branches", users: "6 of 20 Users", mrr: "₹4,999", renewal: "Renews on 18 May" },
  { initials: "SK", name: "Sree Kumaran Thangamaligai", id: "SK-009 · 688 GB · 9 min ago", owner: "Kumaravel S.", city: "Coimbatore", region: "South", status: "Onboarding", plan: "Business", billing: "Annual", branches: "4 of 6 Branches", users: "14 of 50 Users", mrr: "₹24,999", renewal: "Renews on 02 Apr" },
  { initials: "RB", name: "Ridhisiddhi Jewellers", id: "RB-010 · 154 GB · 25 min ago", owner: "Pankaj Jain", city: "Indore", region: "West", status: "Active", plan: "Starter", billing: "Monthly", branches: "1 of 2 Branches", users: "3 of 10 Users", mrr: "₹4,999", renewal: "Renews on 08 Oct" },
];

const directoryFilters = [
  { key: "plan", label: "Plans", options: [{ label: "All", value: "All" }, { label: "Enterprises", value: "Enterprise" }, { label: "Business", value: "Business" }, { label: "Starter", value: "Starter" }] },
  { key: "status", label: "Status", options: ["All", "Active", "Onboarding", "Trial"].map((value) => ({ label: value, value })) },
  { key: "billing", label: "Billing", options: ["All", "Annual", "Monthly"].map((value) => ({ label: value, value })) },
  { key: "region", label: "Region", options: ["All", "North", "South", "East", "West"].map((value) => ({ label: value, value })) },
  { key: "renewal", label: "Renewal", options: ["All", "Upcoming", "Overdue"].map((value) => ({ label: value, value })) },
];

const metricCards = [
  { title: "Total Clients", value: "92 / 100", note: "92% capacity used", icon: Building2, type: "capacity" },
  { title: "Active Clients", value: "74", note: "↑ +4.2%", icon: Users, tone: "green" },
  { title: "Onboarding", value: "9", note: "In setup/configuration", icon: UserPlus, tone: "orange" },
  { title: "Trial Clients", value: "6", note: "7 days avg. remaining", icon: FlaskConical, tone: "indigo" },
  { title: "Suspended", value: "3", note: "3.3% of total", icon: CirclePause, tone: "red" },
  { title: "Monthly Recurring Revenue", value: "₹7.99L", note: "↑ +12.4%", icon: Wallet, tone: "blue" },
  { title: "Platform Uptime (Last 30 Days)", value: "99.982%", note: "↑ +0.012 pp", icon: Activity, tone: "green" },
];

function MetricCard({ item }) {
  const Icon = item.icon;
  const iconTone = {
    blue: "bg-blue-50 text-primary",
    green: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-500",
    indigo: "bg-indigo-50 text-indigo-500",
    red: "bg-red-50 text-red-500",
  };
  return (
    <article className={`${panel} flex min-h-[122px] min-w-0 flex-col px-[12px] py-[10px]`}>
      <div className="flex items-start justify-between gap-1">
        <h2 className="min-h-[30px] text-[12px] leading-[15px] text-muted">{item.title}</h2>
        <span className={`flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-[7px] ${iconTone[item.tone || "blue"]}`}><Icon size={14} /></span>
      </div>
      <p className="mt-[2px] text-[20px] font-semibold leading-[25px] tracking-[-0.03em] text-ink">{item.value}</p>
      {item.type === "capacity" ? (
        <div className="mt-auto">
          <div className="mb-[5px] h-[6px] overflow-hidden rounded-full bg-slate-200"><div className="h-full w-[92%] rounded-full bg-primary" /></div>
          <p className="text-[11px] text-muted">{item.note}</p>
        </div>
      ) : <p className={`mt-auto pt-[5px] text-[11px] ${item.tone === "green" ? "font-medium text-emerald-600" : item.tone === "red" ? "text-red-500" : "text-muted"}`}>{item.note}</p>}
    </article>
  );
}

function SubscriptionCard() {
  const segments = [
    ["Enterprise", "20 (21.7%)", "bg-blue-600"],
    ["Business", "50 (54.3%)", "bg-emerald-500"],
    ["Starter", "22 (23.9%)", "bg-slate-400"],
  ];
  return (
    <section className={`${panel} min-w-0 p-[13px]`}>
      <h2 className="mb-[10px] text-[12px] font-semibold text-ink">Subscription Distribution</h2>
      <div className="flex items-center gap-[12px]">
        <div className="relative flex h-[82px] w-[82px] shrink-0 items-center justify-center rounded-full" style={{ background: "conic-gradient(#2563eb 0 22%, #10b981 22% 76%, #94a3b8 76% 100%)" }}>
          <div className="flex h-[56px] w-[56px] flex-col items-center justify-center rounded-full bg-white"><b className="text-[16px] leading-[18px] text-ink">92</b><span className="text-[9px] text-muted">Clients</span></div>
        </div>
        <div className="min-w-0 flex-1 space-y-[9px]">
          {segments.map(([label, amount, color]) => <div key={label} className="flex items-center justify-between gap-2 text-[10px]">
            <span className="flex items-center gap-[5px] text-muted"><i className={`h-[6px] w-[6px] rounded-full ${color}`} />{label}</span><b className="whitespace-nowrap font-medium text-ink">{amount}</b>
          </div>)}
        </div>
      </div>
    </section>
  );
}

function RevenueCard() {
  return (
    <section className={`${panel} p-[13px]`}>
      <h2 className="mb-[10px] text-[12px] font-semibold text-ink">Revenue Overview</h2>
      <div className="grid grid-cols-2 divide-x divide-line">
        {[["₹7.99L", "Current MRR"], ["₹95.99L", "Annual Recurring (ARR)"]].map(([value, label]) => <div key={label} className="px-[9px] first:pl-0 last:pr-0">
          <p className="text-[17px] font-semibold text-emerald-600">{value}</p>
          <p className="mt-[3px] text-[10px] text-muted">{label}</p>
          <span className="mt-[7px] inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-[7px] py-[3px] text-[10px] font-medium text-emerald-600"><ArrowUp size={11} /> +12.4%</span>
        </div>)}
      </div>
    </section>
  );
}

function BillingCard() {
  return (
    <section className={`${panel} p-[13px]`}>
      <h2 className="mb-[10px] text-[12px] font-semibold text-ink">Billing &amp; Outstanding</h2>
      <div className="grid grid-cols-2 divide-x divide-line">
        <div className="pr-[10px]">
          <p className="text-[17px] font-semibold text-red-500">₹2.34L</p>
          <p className="mt-[3px] text-[10px] text-muted">Outstanding Amount</p>
          <span className="mt-[7px] inline-flex whitespace-nowrap rounded-full border border-red-200 bg-red-50 px-[7px] py-[3px] text-[9px] font-medium text-red-500">2 Overdue Invoices</span>
        </div>
        <div className="pl-[10px]">
          <p className="text-[17px] font-semibold text-emerald-600">99.1%</p>
          <p className="mt-[3px] text-[10px] text-muted">Collection Rate</p>
          <span className="mt-[7px] inline-flex rounded-full border border-blue-100 bg-blue-50 px-[7px] py-[3px] text-[9px] font-medium text-primary">Auto-debit</span>
        </div>
      </div>
    </section>
  );
}

function ApiCard() {
  return (
    <section className={`${panel} p-[13px]`}>
      <div className="mb-[10px] flex items-center justify-between gap-2">
        <h2 className="text-[12px] font-semibold text-ink">API Usage</h2>
        <button className="flex items-center gap-1 whitespace-nowrap text-[10px] font-medium text-primary">Details <ArrowRight size={12} /></button>
      </div>
      <div className="grid grid-cols-2 divide-x divide-line">
        {[["28.42M", "API Calls (This Month)", "+14.6%", "text-cyan-600"], ["₹1.43L", "Total API Cost", "+8.1%", "text-primary"]].map(([value, label, trend, color]) => <div key={label} className="px-[9px] first:pl-0 last:pr-0">
          <p className={`text-[16px] font-semibold ${color}`}>{value}</p>
          <p className="mt-[3px] text-[10px] text-muted">{label}</p>
          <span className="mt-[7px] inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-[7px] py-[3px] text-[10px] font-medium text-emerald-600"><ArrowUp size={10} />{trend}</span>
        </div>)}
      </div>
    </section>
  );
}

function SelectFilter({ label, value, options, open, onToggle, onChange }) {
  const triggerRef = useRef(null);
  const [alignRight, setAlignRight] = useState(false);
  const selected = options.find((option) => option.value === value)?.label || options[0].label;

  useEffect(() => {
    if (!open) {
      setAlignRight(false);
      return undefined;
    }
    const updateAlignment = () => {
      const bounds = triggerRef.current?.getBoundingClientRect();
      if (bounds) setAlignRight(bounds.left + 140 > window.innerWidth);
    };
    updateAlignment();
    window.addEventListener("resize", updateAlignment);
    return () => window.removeEventListener("resize", updateAlignment);
  }, [open]);

  return (
    <div className={`relative ${open ? "z-20" : "z-0"}`}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={onToggle}
        className="flex h-[32px] items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-line bg-white px-[8px] text-[10px] text-muted hover:bg-slate-50"
      >
        <span>{label} :</span>
        <span className="text-ink">{selected}</span>
        <ChevronDown size={12} className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div role="listbox" aria-label={`${label} filter options`} className={`absolute ${alignRight ? "right-0" : "left-0"} top-[calc(100%+4px)] z-30 w-[140px] rounded-[7px] border border-line bg-white py-[4px] shadow-lg`}>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={value === option.value}
              onClick={() => onChange(option.value)}
              className="block w-full px-[10px] py-[6px] text-left text-[10px] leading-[15px] text-ink hover:bg-slate-50"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function OrganizationDirectory({ onViewDetails, onViewAll, showViewAll = true }) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({ plan: "All", status: "All", billing: "All", region: "All", renewal: "All" });
  const [openFilter, setOpenFilter] = useState(null);
  const filterContainerRef = useRef(null);

  useEffect(() => {
    if (!openFilter) return undefined;
    const handlePointerDown = (event) => {
      if (!filterContainerRef.current?.contains(event.target)) setOpenFilter(null);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpenFilter(null);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openFilter]);

  const filteredOrganizations = useMemo(() => organizations.filter((organization) => {
    const text = `${organization.name} ${organization.id} ${organization.owner} ${organization.city}`.toLowerCase();
    return text.includes(query.toLowerCase())
      && (filters.plan === "All" || organization.plan === filters.plan)
      && (filters.status === "All" || organization.status === filters.status)
      && (filters.billing === "All" || organization.billing === filters.billing)
      && (filters.region === "All" || organization.region === filters.region)
      && (filters.renewal === "All" || (filters.renewal === "Overdue" ? organization.overdue : !organization.overdue));
  }), [filters, query]);

  return (
    <section id="organization-directory" className={`${panel} min-w-0`}>
      <div className="flex items-center justify-between gap-2 border-b border-line px-[13px] py-[10px]">
        <h2 className="text-[12px] font-semibold text-ink">Organization / Clients Directory</h2>
        {showViewAll && <button type="button" onClick={onViewAll} className="rounded-[6px] bg-primary px-[10px] py-[5px] text-[10px] font-medium text-white hover:bg-blue-700">View All</button>}
      </div>
      <div className="flex flex-wrap items-center gap-[6px] border-b border-line px-[10px] py-[8px]">
        <label className="flex h-[32px] min-w-[190px] flex-1 items-center gap-[6px] rounded-[7px] border border-line bg-slate-50 px-[8px] text-muted">
          <Search size={13} />
          <input value={query} onFocus={() => setOpenFilter(null)} onChange={(event) => setQuery(event.target.value)} placeholder="Search Clients (name, ID, owner, city, domain)..." className="w-full min-w-0 bg-transparent text-[10px] text-ink outline-none placeholder:text-muted" />
          {query && <button aria-label="Clear search" onClick={() => setQuery("")}><X size={12} /></button>}
        </label>
        <div ref={filterContainerRef} className="flex flex-wrap items-center gap-[6px]">
          {directoryFilters.map((filter) => (
            <SelectFilter
              key={filter.key}
              label={filter.label}
              value={filters[filter.key]}
              options={filter.options}
              open={openFilter === filter.key}
              onToggle={() => setOpenFilter((current) => current === filter.key ? null : filter.key)}
              onChange={(value) => {
                setFilters((current) => ({ ...current, [filter.key]: value }));
                setOpenFilter(null);
              }}
            />
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] border-collapse text-left text-[10px]">
          <thead className="bg-slate-50 text-muted">
            <tr>{["#", "Organization / Clients ID", "Owner & City", "Plan / Billing", "Branches / Users", "MRR (₹)", "Due / Renewal", "Details"].map((heading) => <th key={heading} className="whitespace-nowrap border-b border-line px-[9px] py-[8px] font-semibold">{heading}</th>)}</tr>
          </thead>
          <tbody>
            {filteredOrganizations.map((organization, index) => (
              <tr key={organization.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70">
                <td className="px-[9px] py-[8px] text-muted">{index + 1}</td>
                <td className="min-w-[170px] px-[9px] py-[8px]">
                  <div className="flex items-center gap-[7px]">
                    <span className="flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-[6px] bg-blue-50 text-[9px] font-semibold text-primary">{organization.initials}</span>
                    <span className="min-w-0"><b className="block truncate text-[10px] font-medium text-ink">{organization.name}</b><span className="block truncate text-[8px] text-muted">{organization.id}</span></span>
                  </div>
                </td>
                <td className="min-w-[105px] px-[9px] py-[8px]"><b className="block truncate font-medium text-ink">{organization.owner}</b><span className="flex items-center gap-[3px] text-[9px] text-muted"><MapPin size={9} />{organization.city}</span></td>
                <td className="px-[9px] py-[8px]"><span className={`rounded-full px-[7px] py-[3px] ${organization.plan === "Enterprise" ? "bg-blue-50 text-primary" : organization.plan === "Business" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{organization.plan}</span><span className="mt-[4px] block text-[9px] text-muted">{organization.billing}</span></td>
                <td className="min-w-[120px] px-[9px] py-[8px]"><span className="flex items-center gap-1 text-[9px] text-ink"><Building size={10} className="text-muted" />{organization.branches}</span><span className="mt-[4px] flex items-center gap-1 text-[9px] text-muted"><Users size={10} />{organization.users}</span></td>
                <td className="whitespace-nowrap px-[9px] py-[8px] font-medium text-ink">{organization.mrr}</td>
                <td className={`whitespace-nowrap px-[9px] py-[8px] ${organization.overdue ? "font-medium text-red-500" : "text-muted"}`}>{organization.overdue && <ArrowDown size={10} className="mr-1 inline" />}{organization.renewal}</td>
                <td className="whitespace-nowrap px-[9px] py-[8px]">
                  <button type="button" onClick={() => onViewDetails?.(organization)} className="inline-flex items-center gap-1 font-medium text-primary hover:text-blue-700">
                    View Details <ArrowRight size={10} />
                  </button>
                </td>
              </tr>
            ))}
            {filteredOrganizations.length === 0 && <tr><td colSpan="8" className="px-4 py-8 text-center text-[11px] text-muted">No organizations match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-[10px] py-[8px] text-[9px] text-muted">
        <span>Showing 1–{filteredOrganizations.length} of 92 Clients</span>
        <div className="flex items-center gap-[4px]">
          <button aria-label="Previous page" className="rounded border border-line px-[6px] py-[3px]">‹</button>
          {[1, 2, 3, 4, 5].map((page) => <button key={page} className={`h-[23px] min-w-[23px] rounded-[5px] border px-[5px] ${page === 1 ? "border-primary bg-primary text-white" : "border-line bg-white text-muted"}`}>{page}</button>)}
          <span className="px-1">… 10</span>
          <button aria-label="Next page" className="rounded border border-line px-[6px] py-[3px]">›</button>
        </div>
        <label className="flex items-center gap-1">Rows per page: <select className="rounded border border-line bg-white px-1 py-[3px] text-ink"><option>10</option><option>25</option><option>50</option></select></label>
      </div>
    </section>
  );
}

function AttentionPanel() {
  const alerts = [
    ["Renewal Due (4)", "Clients renewing in next 7 days", CalendarDays, "orange"],
    ["Failed Payment (2)", "Payment method expired / invoice failed", CreditCard, "red"],
    ["Quota Threshold (3)", "API / Storage / Users > 90%", Gauge, "orange"],
    ["Pending Onboarding (3)", "KYC / configuration pending", UserPlus, "blue"],
  ];
  const tone = { orange: "border-orange-200 bg-orange-50 text-orange-500", red: "border-red-200 bg-red-50 text-red-500", blue: "border-blue-200 bg-blue-50 text-primary" };
  return (
    <section className={`${panel} p-[12px]`}>
      <div className="mb-[9px] flex items-center justify-between">
        <h2 className="flex items-center gap-[6px] text-[12px] font-semibold text-ink"><Bell size={13} className="text-red-500" />Attention Required</h2>
        <span className="rounded-full border border-red-200 bg-red-50 px-[7px] py-[2px] text-[9px] font-medium text-red-500">12</span>
      </div>
      <div className="space-y-[6px]">
        {alerts.map(([title, detail, Icon, color]) => <article key={title} className="flex items-center gap-[7px] rounded-[8px] border border-line bg-slate-50/60 px-[7px] py-[7px]">
          <span className={`flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-[6px] border ${tone[color]}`}><Icon size={13} /></span>
          <span className="min-w-0 flex-1"><b className="block text-[10px] font-semibold text-ink">{title}</b><span className="block truncate text-[8px] text-muted">{detail}</span></span>
          <ArrowRight size={12} className="shrink-0 text-muted" />
        </article>)}
      </div>
    </section>
  );
}

function QuickActions() {
  const actions = [
    ["Add Client", UserPlus],
    ["Manage Plans", CreditCard],
    ["Rate Limits", Gauge],
    ["Usage Reports", FileBarChart],
  ];
  return (
    <section className={`${panel} p-[12px]`}>
      <h2 className="mb-[9px] flex items-center gap-[6px] text-[12px] font-semibold text-ink"><Sparkles size={13} className="text-primary" />Quick Actions</h2>
      <div className="grid grid-cols-2 gap-[6px]">
        {actions.map(([label, Icon]) => <button key={label} className="flex h-[52px] flex-col items-center justify-center gap-[4px] rounded-[8px] border border-line bg-slate-50/60 text-[9px] font-medium text-ink hover:border-blue-200 hover:bg-blue-50"><Icon size={14} className="text-primary" />{label}</button>)}
      </div>
    </section>
  );
}

function PlatformUsage() {
  return (
    <section className={`${panel} p-[12px]`}>
      <h2 className="flex items-center gap-[6px] text-[12px] font-semibold text-ink"><Building2 size={13} className="text-primary" />Platform Usage</h2>
      <p className="mt-[3px] text-[9px] text-muted">Storage (All Clients)</p>
      <div className="mt-[8px] flex items-center justify-between text-[10px]"><b className="font-semibold text-ink">21.4 TB / 50 TB</b><span className="text-primary">42.8%</span></div>
      <div className="mt-[6px] h-[5px] overflow-hidden rounded-full bg-slate-200"><div className="h-full w-[43%] rounded-full bg-primary" /></div>
      <button className="mt-[10px] flex h-[30px] w-full items-center justify-center gap-1 rounded-[7px] border border-blue-100 bg-blue-50 text-[9px] font-medium text-primary"><Plus size={12} />Upgrade Capacity</button>
    </section>
  );
}

function OrganizationAnalytics({ onNavigate, onViewDetails }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#FAFAFB] text-ink">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} activePage="Organization" onNavigate={onNavigate} />
      <div className="min-h-screen xl:ml-[250px]">
        <Topbar onMenu={() => setMenuOpen(true)} pageName="Organization Analytics" />
        <main className="mx-auto max-w-[1740px] space-y-[12px] px-[14px] py-[16px] md:px-[16px]">
          <section className="flex flex-col justify-between gap-[10px] xl:flex-row xl:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-[10px]">
                <h1 className="text-[24px] font-semibold leading-[32px] tracking-[-0.025em] text-ink">Organization Analytics</h1>
                <span className="rounded-full border border-blue-100 bg-blue-50 px-[11px] py-[5px] text-[12px] font-medium text-primary">92 Active Organizations</span>
              </div>
              <p className="text-[13px] leading-[20px] text-muted">Manage organizations, subscriptions, revenue and operational health.</p>
            </div>
            <div className="flex flex-wrap items-center gap-[8px]">
              <button className="inline-flex h-[38px] items-center gap-[7px] rounded-[8px] bg-primary px-[13px] text-[11px] font-medium text-white hover:bg-blue-700"><Plus size={14} />Add Organization</button>
              <button className="inline-flex h-[38px] items-center gap-[7px] rounded-[8px] border border-line bg-white px-[12px] text-[11px] font-medium text-ink hover:bg-slate-50"><Download size={13} />Export</button>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7">
            {metricCards.map((item) => <MetricCard key={item.title} item={item} />)}
          </section>

          <section className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 xl:grid-cols-4">
            <SubscriptionCard />
            <RevenueCard />
            <BillingCard />
            <ApiCard />
          </section>

          <section className="grid items-start gap-[10px] lg:grid-cols-[minmax(0,1fr)_300px]">
            <OrganizationDirectory onViewDetails={onViewDetails} onViewAll={() => onNavigate?.("OrganizationManagement")} />
            <aside className="space-y-[10px]">
              <AttentionPanel />
              <QuickActions />
              <PlatformUsage />
            </aside>
          </section>
        </main>
      </div>
    </div>
  );
}

export default OrganizationAnalytics;
