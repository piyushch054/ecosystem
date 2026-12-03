import { useState } from "react";
import {
  Activity,
  ArrowLeft,
  Building2,
  CirclePause,
  FlaskConical,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { Sidebar, Topbar } from "./Dashboard.jsx";
import { OrganizationDirectory } from "./OrganizationAnalytics.jsx";

const organizationMetrics = [
  { title: "Total Clients", value: "92 / 100", note: "92% capacity used", icon: Building2, tone: "blue" },
  { title: "Active Clients", value: "74", note: "+4.2%", icon: Users, tone: "green" },
  { title: "Onboarding", value: "9", note: "In setup/configuration", icon: UserPlus, tone: "orange" },
  { title: "Trial Clients", value: "6", note: "7 days avg. remaining", icon: FlaskConical, tone: "indigo" },
  { title: "Suspended", value: "3", note: "3.3% of total", icon: CirclePause, tone: "red" },
  { title: "Monthly Recurring Revenue", value: "₹7.99L", note: "+12.4%", icon: Wallet, tone: "blue" },
  { title: "Platform Uptime (Last 30 Days)", value: "99.982%", note: "+0.012 pp", icon: Activity, tone: "green" },
];

const metricTones = {
  blue: "bg-blue-50 text-primary",
  green: "bg-emerald-50 text-emerald-600",
  orange: "bg-orange-50 text-orange-500",
  indigo: "bg-indigo-50 text-indigo-500",
  red: "bg-red-50 text-red-500",
};

function OrganizationMetricCard({ item }) {
  const Icon = item.icon;
  const noteTone = item.tone === "green" ? "text-emerald-600" : "text-muted";

  return (
    <article className="flex min-h-[122px] min-w-0 flex-col rounded-[13px] border border-line bg-white px-[12px] py-[10px] shadow-panel">
      <div className="flex items-start justify-between gap-2">
        <h2 className="min-h-[30px] text-[12px] leading-[15px] text-muted">{item.title}</h2>
        <span className={`flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-[7px] ${metricTones[item.tone]}`}><Icon size={14} /></span>
      </div>
      <p className="mt-[2px] text-[20px] font-semibold leading-[25px] tracking-[-0.03em] text-ink">{item.value}</p>
      {item.title === "Total Clients" ? (
        <div className="mt-auto">
          <div className="mb-[5px] h-[6px] overflow-hidden rounded-full bg-slate-200"><div className="h-full w-[92%] rounded-full bg-primary" /></div>
          <p className="text-[11px] text-muted">{item.note}</p>
        </div>
      ) : (
        <p className={`mt-auto pt-[5px] text-[11px] ${noteTone}`}>{item.note}</p>
      )}
    </article>
  );
}

function OrganizationManagement({ onNavigate, onBack, onViewDetails }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-ink">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} activePage="Organization" onNavigate={onNavigate} />
      <div className="min-h-screen xl:ml-[250px]">
        <Topbar onMenu={() => setMenuOpen(true)} pageName="Organization Analytics / Organization Management" />
        <main className="mx-auto max-w-[1740px] space-y-[14px] px-[14px] py-[16px] md:px-[16px]">
          <section className="flex items-start gap-[10px]">
            <button type="button" aria-label="Back to Organization Analytics" onClick={onBack} className="mt-[3px] flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-muted hover:bg-slate-100 hover:text-ink">
                <ArrowLeft size={15} />
              </button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-[10px]">
                <h1 className="text-[24px] font-semibold leading-[32px] tracking-[-0.025em] text-ink">Organization Management</h1>
                <span className="rounded-full border border-blue-100 bg-blue-50 px-[11px] py-[5px] text-[12px] font-medium text-primary">92 Active Organizations</span>
              </div>
              <p className="text-[13px] leading-[20px] text-muted">All Client Data , Status, Plan</p>
            </div>
          </section>
          <section className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7">
            {organizationMetrics.map((item) => <OrganizationMetricCard key={item.title} item={item} />)}
          </section>
          <OrganizationDirectory onViewDetails={onViewDetails} showViewAll={false} />
        </main>
      </div>
    </div>
  );
}

export default OrganizationManagement;
