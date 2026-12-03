import { useState } from "react";
import {
  Activity,
  ArrowDownLeft,
  ArrowLeft,
  Banknote,
  Building2,
  CheckCircle2,
  Code2,
  CreditCard,
  Database,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  HeartPulse,
  Mail,
  MapPin,
  Pencil,
  Phone,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { Sidebar, Topbar } from "./Dashboard.jsx";

const panel = "rounded-[13px] border border-line bg-white shadow-panel";

const defaultOrganization = {
  name: "Shri Darshan Jewellers",
  id: "TNT-0043",
  owner: "Rajesh Sharma",
  city: "Jaipur",
};

const profileInformation = [
  ["Company Name", "Shri Darshan Jewellers Pvt. Ltd."],
  ["GSTIN", "08AABCS1234P1ZS", "copy"],
  ["PAN", "AABCS1234P", "copy"],
  ["Business Type", "Private Limited Company"],
  ["Head Office", "C-45, Johari Bazaar, Jaipur"],
  ["Owner / Contact", "Mr. Rajesh Sharma (Managing Director)"],
  ["Mobile", "+91 98290 44556", "phone"],
  ["Email", "contact@shreejewellers.com", "email"],
  ["Website", "www.shreejewellers.com", "link"],
  ["Custom Domain", "erp.shreejewellers.com", "link"],
  ["Onboarding Date", "12 Jan 2024"],
  ["Industry Type", "Jewellery Retail & Manufacturing"],
  ["Workspace URL", "https://shreejewellers.jewellerycloud.com", "link"],
];

const billingInformation = [
  ["Current Plan", "Business"],
  ["Billing Cycle", "Annual"],
  ["Next Renewal Date", "15 Mar 2026"],
  ["Amount", "₹24,999 / month (excl. taxes)"],
  ["Payment Status", "Paid (Up to 15 Mar 2026)", "green"],
  ["Auto-Renew", "Enabled", "blue"],
  ["Invoice Status", "All Invoices Paid", "green"],
  ["Outstanding Dues", "₹0"],
  ["Contract Period", "12 Jan 2024 – 11 Jan 2027 (36 months)"],
  ["Branch Limit", "25 (18 used)"],
  ["User Limit", "300 (248 used)"],
  ["Storage Limit", "1 TB (428 GB used)"],
];

const modules = [
  "Inventory", "Sales & POS", "Purchase",
  "Manufacturing", "CRM", "Accounts",
  "Reports", "RFID", "E-commerce",
  "Gold Saving", "HR / Admin", "Integrations",
  "Gold Saving", "HR / Admin", "Integrations",
  "Gold Saving", "HR / Admin", "Integrations",
];

const branches = [
  ["Johari Bazaar (Main)", "52"],
  ["Malviya Nagar", "38"],
  ["Vaishali Nagar", "38"],
  ["Vaishali Nagar", "32"],
];

const activities = [
  ["Plan verified on Enterprise", "Annual billing active", "28 Jan, 04:25 PM", "blue"],
  ["Payment received – ₹24,999", "Invoice INV-004389", "28 Jan, 03:10 PM", "green"],
  ["New branch added (#18)", "Jaipur flagship cluster", "27 Jan, 11:48 AM", "indigo"],
  ["Usage spike alert", "API usage up 42% vs prior 7d", "26 Jan, 07:32 PM", "orange"],
  ["Documents verified (KYC)", "GST, Incorporation & Owner KYC", "15 Jan, 05:20 PM", "green"],
];

const metrics = [
  { title: "Branches", value: "18", icon: Building2, tone: "blue" },
  { title: "Users", value: "248", icon: Users, tone: "teal" },
  { title: "Active Modules", value: "12", icon: Database, tone: "indigo" },
  { title: "Subscription Value", value: "₹ 24,999 /m", icon: Wallet, tone: "blue" },
  { title: "API (30 days)", value: "8.24M", icon: Code2, tone: "blue" },
  { title: "Storage Used", value: "428 GB / 1 TB", icon: Database, tone: "orange", progress: 42 },
];

const locationByCity = {
  Jaipur: "Jaipur, Rajasthan",
  Delhi: "Delhi, India",
  Bengaluru: "Bengaluru, Karnataka",
  Mumbai: "Mumbai, Maharashtra",
  Kochi: "Kochi, Kerala",
  Mangalore: "Mangalore, Karnataka",
  Kolkata: "Kolkata, West Bengal",
  Chennai: "Chennai, Tamil Nadu",
  Coimbatore: "Coimbatore, Tamil Nadu",
  Indore: "Indore, Madhya Pradesh",
};

function SectionTitle({ icon: Icon, children, trailing }) {
  return (
    <div className="mb-[14px] flex items-center justify-between gap-2">
      <h2 className="flex min-w-0 items-center gap-[7px] text-[13px] font-semibold text-ink">
        <Icon size={15} className="shrink-0 text-primary" />
        {children}
      </h2>
      {trailing}
    </div>
  );
}

function InfoRows({ rows, className = "space-y-[9px]", rowClassName = "" }) {
  return (
    <dl className={className}>
      {rows.map(([label, value, type]) => (
        <div key={label} className={`grid grid-cols-[minmax(88px,0.72fr)_minmax(0,1.5fr)] items-center gap-x-[8px] text-[10px] leading-[14px] ${rowClassName}`}>
          <dt className="text-muted">{label}</dt>
          <dd className={`flex min-w-0 items-center justify-between gap-1 break-words ${type === "green" ? "font-medium text-emerald-600" : type === "blue" || type === "link" || type === "email" ? "font-medium text-primary" : "font-medium text-ink"}`}>
            <span className="min-w-0">{value}</span>
            {type === "copy" && <FileText size={10} className="shrink-0 text-slate-300" />}
            {type === "phone" && <Phone size={10} className="shrink-0 text-primary" />}
            {type === "email" && <Mail size={10} className="shrink-0 text-primary" />}
            {type === "link" && <ExternalLink size={10} className="shrink-0 text-primary" />}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function MetricCard({ item }) {
  const Icon = item.icon;
  const tones = {
    blue: "bg-blue-50 text-primary",
    teal: "bg-cyan-50 text-cyan-600",
    indigo: "bg-indigo-50 text-indigo-500",
    orange: "bg-orange-50 text-orange-500",
    green: "bg-emerald-50 text-emerald-600",
  };
  return (
    <article className={`${panel} flex min-h-[128px] min-w-0 flex-col px-[12px] py-[11px]`}>
      <div className="flex items-start justify-between gap-1">
        <h2 className="min-h-[28px] text-[11px] leading-[15px] text-muted">{item.title}</h2>
        <span className={`flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-[7px] ${tones[item.tone]}`}><Icon size={13} /></span>
      </div>
      <p className="mt-auto truncate pt-[3px] text-[18px] font-semibold leading-[23px] tracking-[-0.025em] text-ink">{item.value}</p>
      {item.progress && <div className="mt-[6px] flex items-center gap-2"><div className="h-[4px] flex-1 overflow-hidden rounded-full bg-slate-200"><div className="h-full w-[42%] rounded-full bg-primary" /></div><span className="text-[9px] text-muted">42%</span></div>}
    </article>
  );
}

function ProfileCard({ organization }) {
  const rows = organization
    ? profileInformation.map(([label, value, type]) => {
      if (label === "Company Name") return [label, `${organization.name} Pvt. Ltd.`];
      if (label === "Head Office") return [label, locationByCity[organization.city] || organization.city];
      if (label === "Owner / Contact") return [label, organization.owner];
      return [label, value, type];
    })
    : profileInformation;
  return (
    <section className={`${panel} p-[15px] xl:min-h-[459px]`}>
      <SectionTitle icon={Building2}>Business Profile / Clients Information</SectionTitle>
      <InfoRows rows={rows} className="space-y-[13.33px]" rowClassName="text-[11px] leading-[18px]" />
    </section>
  );
}

function SubscriptionCard() {
  return (
    <section className={`${panel} p-[15px] xl:min-h-[459px]`}>
      <SectionTitle
        icon={CreditCard}
        trailing={<span className="rounded-full border border-emerald-200 bg-emerald-50 px-[8px] py-[3px] text-[9px] font-medium text-emerald-600">On Track</span>}
      >
        Subscription &amp; Billing
      </SectionTitle>
      <InfoRows rows={billingInformation} className="space-y-[12px]" rowClassName="text-[11px] leading-[16px]" />
      <div className="mt-[14px] border-t border-line pt-[10px]">
        <div className="mb-[5px] flex items-center justify-between text-[9px]"><span className="text-muted">Renewal Progress</span><b className="text-primary">88%</b></div>
        <div className="h-[5px] overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[88%] rounded-full bg-primary" /></div>
        <p className="mt-[5px] text-[9px] text-muted">12 days to renewal · Subscription is active and in good standing.</p>
      </div>
    </section>
  );
}

function UsageCard() {
  return (
    <section className={`${panel} p-[15px] xl:min-h-[690px]`}>
      <SectionTitle icon={Code2}>Usage &amp; Platform Health</SectionTitle>
      <div className="rounded-[10px] border border-line bg-slate-50/60 p-[10px]">
        <h3 className="mb-[8px] text-[10px] font-semibold text-ink">API Usage &amp; Cost (This Month)</h3>
        <div className="flex items-center gap-[11px]">
          <div className="relative flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full" style={{ background: "conic-gradient(#2563eb 0 82%, #dbeafe 82% 100%)" }}>
            <div className="flex h-[64px] w-[64px] flex-col items-center justify-center rounded-full bg-white"><b className="text-[12px] text-ink">8.24M</b><span className="text-[8px] text-muted">82%</span></div>
          </div>
          <div className="min-w-0 flex-1 space-y-[7px] text-[10px]">
            {[["Used", "8.24M"], ["Remaining", "1.76M"], ["Total Limit", "10.00M"], ["API Cost", "₹22,690"]].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-2"><span className="text-muted">{label}</span><b className={label === "API Cost" ? "text-primary" : "text-ink"}>{value}</b></div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-[9px] rounded-[10px] border border-line p-[10px]">
        <div className="mb-[5px] flex items-center justify-between"><h3 className="text-[10px] font-semibold text-ink">Usage Trend (API Calls)</h3><span className="text-[8px] text-muted">Last 30 Days</span></div>
        <svg viewBox="0 0 250 105" role="img" aria-label="API calls trend rising over the last 30 days" className="h-[110px] w-full">
          <path d="M28 10V74H244M28 26H244M28 43H244M28 59H244" fill="none" stroke="#e2e8f0" strokeWidth="1" />
          <path d="M28 62L70 51L112 43L154 36L196 30L238 19V74H28Z" fill="#dbeafe" opacity=".65" />
          <path d="M28 62L70 51L112 43L154 36L196 30L238 19" fill="none" stroke="#2563eb" strokeWidth="2" />
          {[["28", "5 Jan"], ["70", "10 Jan"], ["112", "15 Jan"], ["154", "20 Jan"], ["196", "25 Jan"], ["238", "30 Jan"]].map(([x, label]) => (
            <g key={label}><circle cx={x} cy={x === "28" ? "62" : x === "70" ? "51" : x === "112" ? "43" : x === "154" ? "36" : x === "196" ? "30" : "19"} r="2.4" fill="#2563eb" /><text x={x} y="88" textAnchor="middle" fill="#94a3b8" fontSize="7">{label}</text></g>
          ))}
          <text x="1" y="13" fill="#94a3b8" fontSize="7">10M</text><text x="1" y="44" fill="#94a3b8" fontSize="7">5M</text><text x="8" y="76" fill="#94a3b8" fontSize="7">0</text>
        </svg>
      </div>
      <div className="mt-[9px] rounded-[10px] border border-line p-[10px]">
        <div className="mb-[8px] flex items-center justify-between">
          <h3 className="flex items-center gap-1 text-[10px] font-semibold text-ink"><HeartPulse size={12} className="text-primary" />Platform (Clients) Health</h3>
          <span className="rounded-full bg-emerald-50 px-[7px] py-[3px] text-[8px] font-medium text-emerald-600">Healthy</span>
        </div>
        <div className="space-y-[9px] text-[10px]">
          {[["Uptime (30 days)", "98%", "green"], ["Login Success Rate", "98.7%", "ink"], ["Sync Jobs", "Healthy (100%)", "green"], ["Backups", "Today, 02:10 AM", "ink"], ["Active Alerts", "1 (Usage spike)", "orange"]].map(([label, value, tone]) => (
            <div key={label} className="flex items-center justify-between gap-2"><span className="text-muted">{label}</span><b className={tone === "green" ? "text-emerald-600" : tone === "orange" ? "text-orange-500" : "text-ink"}>{value}</b></div>
          ))}
        </div>
        <div className="mt-[10px] flex items-center gap-[6px] rounded-[8px] border border-emerald-200 bg-emerald-50 px-[8px] py-[7px] text-[8px] font-medium text-emerald-700"><CheckCircle2 size={12} className="shrink-0" />Platform is healthy and operating normally.</div>
      </div>
    </section>
  );
}

function ModulesCard() {
  return (
    <section className={`${panel} p-[15px] xl:min-h-[324px]`}>
      <SectionTitle
        icon={Database}
        trailing={<span className="rounded-full border border-blue-100 bg-blue-50 px-[8px] py-[3px] text-[9px] font-medium text-primary">Business Plan</span>}
      >
        Modules Enabled (12)
      </SectionTitle>
      <div className="grid grid-cols-2 gap-[6px] sm:grid-cols-3">
        {modules.map((module, index) => (
          <div key={`${module}-${index}`} className="flex min-w-0 items-center justify-between gap-1 rounded-[7px] border border-line bg-slate-50/50 px-[7px] py-[9px] text-[10px] font-medium text-ink">
            <span className="truncate">{module}</span><CheckCircle2 size={11} className="shrink-0 text-emerald-500" />
          </div>
        ))}
      </div>
    </section>
  );
}

function BranchCard() {
  const stats = [["18", "Branches"], ["248", "Total Users"], ["231", "Active"], ["4", "Admins"]];
  return (
    <section className={`${panel} p-[15px] xl:min-h-[324px]`}>
      <SectionTitle icon={Users}>Branch &amp; Team Overview</SectionTitle>
      <div className="mb-[10px] grid grid-cols-2 gap-[6px] sm:grid-cols-4">
        {stats.map(([value, label]) => <div key={label} className="rounded-[8px] border border-line bg-slate-50/60 px-[5px] py-[7px] text-center"><b className="block text-[14px] text-ink">{value}</b><span className="text-[9px] text-muted">{label}</span></div>)}
      </div>
      <p className="mb-[5px] text-[9px] font-medium text-muted">Top Branches (by Users)</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[310px] text-left text-[10px]">
          <thead className="bg-slate-50 text-muted"><tr>{["#", "Branch Name", "Users", "Status"].map((head) => <th key={head} className="px-[6px] py-[6px] font-medium">{head}</th>)}</tr></thead>
          <tbody>{branches.map(([name, count], index) => <tr key={`${name}-${count}`} className="border-t border-slate-100"><td className="px-[6px] py-[6px] text-muted">{index + 1}</td><td className="px-[6px] py-[6px] font-medium text-ink">{name}</td><td className="px-[6px] py-[6px] text-ink">{count}</td><td className="px-[6px] py-[6px]"><span className="rounded-full bg-emerald-50 px-[6px] py-[2px] text-[8px] font-medium text-emerald-600">Active</span></td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}

function RevenueCard() {
  const values = [
    ["MRR (From this Clients)", "₹24,999"],
    ["Payment Collection", "Up to date", "green"],
    ["API Cost (This Month)", "₹22,690"],
    ["Add-on Services", "₹4,500"],
    ["Total Account Value (ACV)", "₹3,53,988 / yr", "blue"],
    ["Estimated Profitability", "↑ 68%", "green"],
  ];
  return (
    <section className={`${panel} flex flex-col p-[15px] xl:min-h-[324px]`}>
      <SectionTitle icon={Banknote}>Revenue / Cost / Value (SaaS Account)</SectionTitle>
      <div className="flex flex-1 flex-col justify-between pt-[8px]">
        {values.map(([label, value, tone]) => <div key={label} className={`flex items-center justify-between gap-2 text-[11px] ${label === "Total Account Value (ACV)" ? "mt-[8px] border-t border-line pt-[12px]" : ""}`}><span className="text-muted">{label}</span><b className={tone === "green" ? "text-emerald-600" : tone === "blue" ? "text-primary" : "text-ink"}>{value}</b></div>)}
      </div>
    </section>
  );
}

function ActivityCard() {
  const tones = { blue: "text-primary", green: "text-emerald-500", indigo: "text-indigo-500", orange: "text-orange-500" };
  const icons = { blue: FileCheck2, green: CheckCircle2, indigo: Building2, orange: Activity };
  return (
    <section className={`${panel} p-[15px] xl:min-h-[324px]`}>
      <SectionTitle icon={Activity} trailing={<button type="button" className="text-[9px] font-medium text-primary">Live Log</button>}>Recent Activity &amp; Alerts</SectionTitle>
      <div className="space-y-[14px]">
        {activities.map(([title, detail, time, tone]) => {
          const Icon = icons[tone];
          return <article key={title} className="flex items-start gap-[7px]">
            <Icon size={12} className={`mt-[2px] shrink-0 ${tones[tone]}`} />
            <div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><b className="text-[10px] font-medium text-ink">{title}</b><time className="shrink-0 text-[9px] text-muted">{time}</time></div><p className="mt-[2px] text-[9px] text-muted">{detail}</p></div>
          </article>;
        })}
      </div>
    </section>
  );
}

function SecurityCard() {
  const rows = [
    ["MFA Status", "Enabled", "green"],
    ["IP Restrictions", "Configured", "ink"],
    ["Backup Status", "Healthy", "green"],
    ["Last Audit", "28 Nov 2026", "ink"],
    ["Data Residency", "India (Mumbai)", "ink"],
    ["Security Score", "98 / 100", "green"],
  ];
  return (
    <section className={`${panel} p-[15px] xl:min-h-[280px]`}>
      <SectionTitle icon={ShieldCheck}>Security &amp; Compliance</SectionTitle>
      <div className="rounded-[9px] border border-line bg-slate-50/50 p-[9px]">
        <div className="space-y-[14px] text-[10px]">
          {rows.map(([label, value, tone]) => <div key={label} className="flex items-center justify-between gap-2"><span className="text-muted">{label}</span><b className={tone === "green" ? "text-emerald-600" : "text-ink"}>{value}</b></div>)}
        </div>
      </div>
    </section>
  );
}

function OrganizationDetails({ organization, onNavigate, onBack }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const client = organization || defaultOrganization;
  const clientName = client.name;
  const clientId = client.id?.split(" · ")[0] || defaultOrganization.id;
  const clientCity = client.city;

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-ink">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} activePage="Organization" onNavigate={onNavigate} />
      <div className="min-h-screen xl:ml-[250px]">
        <Topbar onMenu={() => setMenuOpen(true)} pageName="Organization Analytics / Organization Management / Details" />
        <main className="mx-auto max-w-[1740px] px-[14px] py-[14px] md:px-[16px]">
          <section className="flex flex-col justify-between gap-[12px] xl:min-h-[60px] xl:flex-row xl:items-center">
            <div className="flex min-w-0 items-center gap-[9px]">
              <button type="button" aria-label="Back to organizations" onClick={onBack} className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-muted hover:bg-slate-100"><ArrowLeft size={17} /></button>
              <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-blue-700 to-indigo-900 text-[16px] font-semibold text-white shadow-sm">SDJ</div>
              <div className="ml-[5px] min-w-0">
                <div className="flex flex-wrap items-center gap-[7px]">
                  <h1 className="truncate text-[21px] font-semibold leading-[26px] tracking-[-0.02em] text-ink">{clientName}</h1>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-[8px] py-[4px] text-[10px] font-medium text-emerald-600">Active</span>
                  <span className="rounded-full border border-blue-100 bg-blue-50 px-[8px] py-[4px] text-[10px] font-medium text-primary">Business</span>
                </div>
                <div className="mt-[4px] flex flex-wrap items-center gap-x-[8px] gap-y-[3px] text-[10px] text-muted">
                  <span>Clients ID: {clientId}</span><span className="text-slate-300">•</span><span>Customer since 12 Jan 2024</span><span className="text-slate-300">•</span><span className="inline-flex items-center gap-1"><MapPin size={10} />{locationByCity[clientCity] || clientCity}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-[8px] xl:shrink-0">
              <button type="button" className="inline-flex h-[35px] items-center justify-center gap-[6px] rounded-[8px] bg-primary px-[12px] text-[11px] font-medium text-white hover:bg-blue-700 xl:w-[126px]"><Pencil size={13} />Edit Clients</button>
              <button type="button" className="inline-flex h-[35px] items-center justify-center gap-[6px] rounded-[8px] border border-red-200 bg-red-50 px-[12px] text-[11px] font-medium text-red-500 hover:bg-red-100 xl:w-[108px]"><ArrowDownLeft size={13} />Suspend</button>
              <button type="button" className="inline-flex h-[35px] items-center justify-center gap-[6px] rounded-[8px] border border-line bg-white px-[12px] text-[11px] font-medium text-ink hover:bg-slate-50 xl:w-[164px]"><Download size={13} />Download Report</button>
            </div>
          </section>

          <section className="mt-[12px] grid grid-cols-1 gap-[8px] sm:grid-cols-2 md:grid-cols-4 xl:mt-[22px] xl:grid-cols-6">
            {metrics.map((item) => <MetricCard key={item.title} item={item} />)}
          </section>

          <section className="mt-[12px] grid min-w-0 items-start gap-[10px] lg:grid-cols-2 xl:mt-[51px] xl:grid-cols-[minmax(0,1.28fr)_minmax(0,1.28fr)_minmax(300px,1fr)]">
            <div className="flex min-w-0 flex-col gap-[10px]">
              <ProfileCard organization={organization} />
              <ModulesCard />
              <RevenueCard />
            </div>
            <div className="flex min-w-0 flex-col gap-[10px]">
              <SubscriptionCard />
              <BranchCard />
              <ActivityCard />
            </div>
            <aside className="flex min-w-0 flex-col gap-[10px] md:grid md:grid-cols-2 lg:col-span-2 xl:col-span-1 xl:flex xl:gap-[18px]">
              <UsageCard />
              <SecurityCard />
            </aside>
          </section>
        </main>
      </div>
    </div>
  );
}

export default OrganizationDetails;
