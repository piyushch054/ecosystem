import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Download,
  Globe2,
  Plus,
  Rocket,
  ReceiptText,
  Search,
  Wallet,
  X,
} from "lucide-react";
import { Sidebar, Topbar } from "./Dashboard.jsx";

const panel = "rounded-[10px] border border-line bg-white shadow-panel";

const billingTabs = [
  "Overview",
  "Organizations",
  "Plans & Pricing",
  "Subscriptions",
  "Billing & Invoices",
  "Payments & Collections",
  "Usage & Costs",
  "Finance",
  "Revenue Analytics",
];

const planRevenue = [
  { name: "Starter", accounts: 3, amount: "₹14,997.00", width: "18%" },
  { name: "Growth", accounts: 4, amount: "₹39,996.00", width: "53%" },
  { name: "Enterprise", accounts: 3, amount: "₹76,245.05", width: "100%" },
  { name: "Retail Essentials - 10 modules", accounts: 0, amount: "₹0.00", width: "2%" },
];

function BillingMetric({ title, value, note, tone = "default", icon: Icon }) {
  const tones = {
    default: "text-ink",
    green: "text-emerald-600",
    red: "text-red-500",
  };
  return (
    <article className={`${panel} min-h-[104px] min-w-0 px-[12px] py-[12px]`}>
      <div className="flex items-start justify-between gap-1">
        <h2 className="min-w-0 text-[12px] leading-[15px] text-muted">{title}</h2>
        <Icon size={14} className={`shrink-0 ${tones[tone]}`} />
      </div>
      <p className={`mt-[8px] truncate text-[20px] font-semibold leading-[24px] tracking-[-0.025em] ${tones[tone]}`}>{value}</p>
      <p className={`mt-[5px] truncate text-[10px] leading-[13px] ${tone === "red" ? "text-red-500" : tone === "green" ? "text-emerald-600" : "text-muted"}`}>{note}</p>
    </article>
  );
}

function SubscriptionPlanPanel() {
  return (
    <section className={`${panel} min-h-[250px] min-w-0 p-[14px]`}>
      <div className="mb-[12px] flex items-center justify-between gap-2">
        <h2 className="text-[12px] font-semibold text-ink">MRR Distribution by Plan &amp; Bundle</h2>
        <button type="button" className="shrink-0 rounded-[6px] border border-line px-[9px] py-[5px] text-[9px] font-medium text-ink hover:bg-slate-50">Manage Plans</button>
      </div>
      <div className="space-y-[13px]">
        {planRevenue.map(({ name, accounts, amount, width }) => (
          <div key={name}>
            <div className="mb-[4px] flex items-center justify-between gap-2 text-[10px] leading-[13px]">
              <span className="min-w-0 truncate text-muted">{name} ({accounts} accounts)</span>
              <span className="shrink-0 font-medium text-ink">{amount}</span>
            </div>
            <div className="h-[5px] overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-primary" style={{ width }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PriorityAlertsPanel({ onCollect }) {
  return (
    <section className={`${panel} min-h-[250px] min-w-0 p-[14px]`}>
      <h2 className="mb-[12px] text-[12px] font-semibold text-ink">Action Queue &amp; Priority Alerts</h2>
      <div className="flex items-center justify-between gap-2 rounded-[8px] border border-line bg-slate-50/70 px-[9px] py-[10px]">
        <div className="min-w-0">
          <p className="truncate text-[9px] font-semibold text-ink">JSJ/INV/2026-27/2607 · Joyalukkas</p>
          <p className="mt-[3px] truncate text-[8px] text-red-500">Due Dec 2026 · Outstanding balance</p>
        </div>
        <button type="button" onClick={onCollect} className="shrink-0 rounded-[6px] border border-line bg-white px-[9px] py-[5px] text-[9px] font-medium text-ink hover:bg-slate-50">Collect</button>
      </div>
      <div className="mt-[11px] flex flex-wrap gap-[5px]">
        {["Billing Engine", "Reconciliation", "Ageing & Forecast", "Cost & Budgets"].map((item, index) => (
          <button key={item} type="button" className={`rounded-[6px] border px-[8px] py-[6px] text-[9px] font-medium ${index === 0 ? "border-blue-100 bg-blue-50 text-primary" : "border-line bg-white text-ink hover:bg-slate-50"}`}>{item}</button>
        ))}
      </div>
    </section>
  );
}

function FinancialMetric({ title, value, note, tone = "default" }) {
  const valueTone = tone === "green" ? "text-emerald-600" : tone === "red" ? "text-red-500" : "text-ink";
  return (
    <article className={`${panel} min-h-[104px] min-w-0 px-[12px] py-[12px]`}>
      <h2 className="truncate text-[11px] leading-[14px] text-muted">{title}</h2>
      <p className={`mt-[7px] truncate text-[17px] font-semibold leading-[21px] tracking-[-0.02em] ${valueTone}`}>{value}</p>
      <p className="mt-[4px] truncate text-[9px] leading-[12px] text-muted">{note}</p>
    </article>
  );
}

const contracts = [
  {
    id: "CTR-491329-29",
    organization: "Shree Darshan Jewellers",
    description: "Annual Enterprise MSA with 15-day SLA",
    subscription: "SUB-0043",
    value: "₹2,99,988.00",
    term: "04 Dec 2026 → 04 Dec 2027",
    status: "Active",
  },
  {
    id: "CTR-496163-30",
    organization: "Shree Darshan Jewellers",
    description: "Annual Enterprise MSA with 15-day SLA",
    subscription: "SUB-0043",
    value: "₹2,99,988.00",
    term: "04 Dec 2026 → 04 Dec 2027",
    status: "Active",
  },
  {
    id: "CTR-681",
    organization: "Shree Ganesh Jewellers",
    description: "Annual Enterprise MSA with 15-day SLA",
    subscription: "SUB-0043",
    value: "₹2,99,988.00",
    term: "01 Jan 2026 → 31 Dec 2026",
    status: "Expired",
  },
  {
    id: "CTR-802",
    organization: "Kalyan Jewels Pvt Ltd",
    description: "Multi-branch flagship rollout agreement",
    subscription: "SUB-0044",
    value: "₹2,84,989.00",
    term: "12 Nov 2025 → 11 Nov 2026",
    status: "Expired",
  },
  {
    id: "CTR-803",
    organization: "Surya Bullion & Jewellers",
    description: "Bullion treasury + custom API integration",
    subscription: "SUB-0048",
    value: "₹3,20,000.00",
    term: "04 Dec 2026 → 04 Dec 2027",
    status: "Expired",
  },
];

function QuotationsAndContracts({ contracts, onNewContract }) {
  return (
    <div className="space-y-[10px]">
      <section className="flex flex-col justify-between gap-[8px] sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h2 className="text-[14px] font-semibold leading-[19px] text-ink">Quotations &amp; Enterprise Contracts</h2>
          <p className="text-[10px] leading-[15px] text-muted">Track MSA values, lock-in dates, auto-renewals, and open commercial quotes.</p>
        </div>
        <button type="button" onClick={onNewContract} className="inline-flex h-[31px] shrink-0 items-center justify-center gap-[5px] rounded-[7px] bg-primary px-[12px] text-[10px] font-medium text-white hover:bg-blue-700">
          <Plus size={12} />New Contract
        </button>
      </section>

      <section className={`${panel} min-w-0 overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left text-[10px]">
            <thead className="bg-slate-50 text-muted">
              <tr className="h-[32px] border-b border-line">
                {["Contract ID", "Organization", "Subscription", "Contract Value", "Term", "Auto-Renew", "Status"].map((heading) => (
                  <th key={heading} className="whitespace-nowrap px-[10px] font-medium">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {contracts.map((contract) => (
                <tr key={contract.id} className="h-[48px] border-b border-line last:border-b-0">
                  <td className="whitespace-nowrap px-[10px] font-medium text-ink">{contract.id}</td>
                  <td className="min-w-[220px] px-[10px]">
                    <span className="block whitespace-nowrap font-medium text-ink">{contract.organization}</span>
                    <span className="mt-[2px] block whitespace-nowrap text-[9px] text-muted">{contract.description}</span>
                  </td>
                  <td className="whitespace-nowrap px-[10px] text-ink">{contract.subscription}</td>
                  <td className="whitespace-nowrap px-[10px] font-semibold text-ink">{contract.value}</td>
                  <td className="whitespace-nowrap px-[10px] text-ink">{contract.term}</td>
                  <td className="whitespace-nowrap px-[10px] text-ink">{contract.autoRenew ?? "Enabled"}</td>
                  <td className="whitespace-nowrap px-[10px]">
                    <span className={`inline-flex rounded-full border px-[7px] py-[2px] text-[9px] font-medium ${
                      contract.status === "Active"
                        ? "border-emerald-100 bg-emerald-50 text-emerald-600"
                        : "border-slate-200 bg-slate-50 text-slate-500"
                    }`}>
                      {contract.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function ClientFinancial360({ contracts, onNewContract }) {
  const [activeSection, setActiveSection] = useState("Quotations & Contracts");
  const organizationSections = [
    "Client Financial 360°",
    "Quotations & Contracts",
    "Customer Billing Portal",
  ];
  const invoices = [
    ["JSJ/INV/2026-27/2609", "04 Dec 2026", "11 Dec 2026", "₹22,225.89", "₹0.00", "₹22,225.89"],
    ["JSJ/INV/2026-27/2606", "02 Dec 2026", "09 Dec 2026", "₹32,447.64", "₹32,447.64", "₹0.00"],
  ];

  return (
    <div className="space-y-[10px]">
      <nav aria-label="Organization billing sections" className="flex min-w-0 gap-[6px] overflow-x-auto border-b border-line pb-[7px]">
        {organizationSections.map((section) => (
          <button
            key={section}
            type="button"
            aria-current={activeSection === section ? "page" : undefined}
            onClick={() => setActiveSection(section)}
            className={`shrink-0 rounded-[7px] border px-[11px] py-[6px] text-[10px] font-medium ${activeSection === section ? "border-blue-100 bg-blue-50 text-primary" : "border-transparent text-muted hover:bg-slate-50"}`}
          >
            {section}
          </button>
        ))}
      </nav>

      {activeSection === "Quotations & Contracts" ? (
        <QuotationsAndContracts contracts={contracts} onNewContract={onNewContract} />
      ) : activeSection === "Customer Billing Portal" ? (
        <CustomerBillingPortal />
      ) : (
        <>
      <section className={`${panel} flex min-h-[72px] flex-col justify-between gap-[10px] px-[14px] py-[10px] sm:flex-row sm:items-center`}>
        <div className="flex min-w-0 items-center gap-[10px]">
          <Building2 size={16} className="shrink-0 text-primary" />
          <div className="min-w-0">
            <h2 className="truncate text-[12px] font-semibold leading-[16px] text-ink">Client Financial 360°</h2>
            <p className="truncate text-[9px] leading-[13px] text-muted">GSTIN 08AABCS1234P1ZS · Rajasthan</p>
          </div>
        </div>
        <div className="flex min-w-0 flex-wrap items-center gap-[7px] sm:justify-end">
          <label className="min-w-0 flex-1 sm:w-[375px] sm:flex-none">
            <span className="sr-only">Client</span>
            <InvoiceSelect defaultValue="Shree Darshan Jewellers (SJB-0043)">
              <option>Shree Darshan Jewellers (SJB-0043)</option>
            </InvoiceSelect>
          </label>
          <button type="button" className="inline-flex h-[37px] shrink-0 items-center gap-[5px] rounded-[7px] border border-line bg-white px-[12px] text-[11px] font-medium text-ink hover:bg-slate-50">
            <Plus size={12} />Wallet Top-up
          </button>
        </div>
      </section>

      <section aria-label="Client billing metrics" className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 xl:flex xl:overflow-hidden">
        <div className="xl:min-w-[270px] xl:flex-[0_0_270px]"><FinancialMetric title="Plan & Cycle" value="Enterprise" note="₹27,490.00 / Monthly" /></div>
        <div className="xl:min-w-[270px] xl:flex-[0_0_270px]"><FinancialMetric title="Lifetime Billed" value="₹54,673.53" note="2 invoices" /></div>
        <div className="xl:min-w-[270px] xl:flex-[0_0_270px]"><FinancialMetric title="Total Settled" value="₹32,447.64" note="1 transaction" tone="green" /></div>
        <div className="xl:min-w-[270px] xl:flex-[0_0_270px]"><FinancialMetric title="Open Balance Due" value="₹22,225.89" note="Next renewal 13 Dec 2026" tone="red" /></div>
        <div aria-hidden="true" className={`${panel} hidden min-h-[104px] xl:block xl:min-w-[270px] xl:flex-[0_0_270px]`} />
      </section>

      <section className={`${panel} min-w-0 overflow-hidden`}>
        <div className="flex min-h-[54px] items-center justify-between gap-[10px] border-b border-line px-[14px] py-[9px]">
          <h2 className="text-[12px] font-semibold text-ink">Account Invoices &amp; Payment Status</h2>
          <button type="button" className="shrink-0 rounded-[7px] border border-line bg-white px-[10px] py-[6px] text-[10px] font-medium text-ink hover:bg-slate-50">
            Inspect Entitlements
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left text-[10px]">
            <thead className="bg-slate-50 text-muted">
              <tr className="h-[34px] border-b border-line">
                {["Invoice", "Date", "Due Date", "Total", "Paid + Credit", "Balance"].map((heading) => (
                  <th key={heading} className="px-[12px] font-medium">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice[0]} className="h-[44px] border-b border-line last:border-b-0">
                  {invoice.map((value, index) => (
                    <td key={value + index} className={`whitespace-nowrap px-[12px] ${index === 0 || index === 5 ? "font-semibold text-ink" : "text-ink"}`}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
        </>
      )}
    </div>
  );
}

const portalInvoices = [
  { id: "JS/INV/2026-27/2611", amount: "₹5,376.32", balance: "₹5,376.32" },
  { id: "JS/INV/2026-27/2610", amount: "₹2,239.76", balance: "₹2,239.76" },
  { id: "JS/INV/2026-27/2609", amount: "₹22,225.89", balance: "₹22,225.89" },
];

function CustomerBillingPortal() {
  const [selectedClient, setSelectedClient] = useState("Shree Darshan Jewellery (SUB-0043)");
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);

  return (
    <>
      <div className="space-y-[10px]">
        <section className={`${panel} flex flex-col justify-between gap-[10px] px-[14px] py-[10px] xl:flex-row xl:items-center`}>
          <div className="flex min-w-0 items-center gap-[8px]">
            <Globe2 size={15} className="shrink-0 text-primary" />
            <div className="min-w-0">
              <h2 className="truncate text-[12px] font-semibold leading-[16px] text-ink">Customer Self-Service Billing Portal Preview</h2>
              <p className="truncate text-[9px] leading-[13px] text-muted">Simulate what any jewellery organization admin sees in their own billing portal</p>
            </div>
          </div>
          <div className="flex min-w-0 flex-wrap items-center gap-[7px] xl:justify-end">
            <label className="min-w-0 flex-1 sm:w-[285px] sm:flex-none">
              <span className="sr-only">Organization to preview</span>
              <InvoiceSelect
                value={selectedClient}
                onChange={(event) => {
                  setSelectedClient(event.target.value);
                  setRequestSubmitted(false);
                }}
              >
                <option>Shree Darshan Jewellery (SUB-0043)</option>
                <option>Shree Ganesh Jewellers (SUB-0043)</option>
                <option>Kalyan Jewels Pvt Ltd (SUB-0044)</option>
                <option>Surya Bullion &amp; Jewellers (SUB-0048)</option>
              </InvoiceSelect>
            </label>
            <button
              type="button"
              onClick={() => setRequestOpen(true)}
              className={`h-[37px] shrink-0 rounded-[7px] px-[12px] text-[10px] font-medium text-white ${requestSubmitted ? "bg-emerald-600" : "bg-primary hover:bg-blue-700"}`}
            >
              {requestSubmitted ? "Request Submitted" : "Submit Change Request"}
            </button>
          </div>
        </section>

        <div className="grid min-w-0 grid-cols-1 gap-[10px] xl:grid-cols-[1.05fr_0.95fr]">
          <section aria-label="Active subscription" className={`${panel} min-w-0 p-[14px]`}>
            <h3 className="text-[10px] leading-[14px] text-muted">Active Subscription</h3>
            <p className="mt-[4px] text-[14px] font-semibold leading-[19px] text-ink">Enterprise · Monthly</p>
            <p className="mt-[3px] text-[10px] leading-[14px] text-muted">18 Branches · 248 Users · 55 Modules Active</p>
            <div className="mt-[12px] flex items-center justify-between gap-[10px] rounded-[8px] border border-blue-100 bg-blue-50/70 px-[12px] py-[10px]">
              <span className="text-[10px] leading-[14px] text-muted">Prepaid Wallet Balance</span>
              <span className="shrink-0 text-[12px] font-semibold leading-[16px] text-ink">₹25,000.00</span>
            </div>
          </section>

          <section aria-label="My recent invoices" className={`${panel} min-w-0 overflow-hidden`}>
            <h3 className="border-b border-line px-[14px] py-[11px] text-[12px] font-semibold leading-[16px] text-ink">My Recent Invoices</h3>
            <div className="divide-y divide-line">
              {portalInvoices.map((invoice) => (
                <article key={invoice.id} className="flex min-w-0 items-center justify-between gap-[8px] px-[10px] py-[8px]">
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-semibold leading-[14px] text-ink">
                      {invoice.id} <span className="font-normal text-muted">· {invoice.amount}</span>
                    </p>
                    <p className="mt-[2px] text-[9px] leading-[12px] text-muted">Balance {invoice.balance}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-[5px]">
                    <button type="button" aria-label={`Download PDF for ${invoice.id}`} className="h-[27px] rounded-[6px] border border-line bg-white px-[9px] text-[9px] font-medium text-ink hover:bg-slate-50">PDF</button>
                    <button type="button" className="h-[27px] rounded-[6px] bg-primary px-[10px] text-[9px] font-medium text-white hover:bg-blue-700">Pay Now</button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
      {requestOpen && (
        <SubmitBillingRequestModal
          selectedClient={selectedClient}
          onClose={() => setRequestOpen(false)}
          onSubmit={() => setRequestSubmitted(true)}
        />
      )}
    </>
  );
}

const marketplaceModules = [
  { sku: "MOD-001", name: "Organization & Branch Management", category: "Foundation", price: "₹499.00", cost: "₹124.75", setup: "₹1,500.00", status: "Active" },
  { sku: "MOD-002", name: "Employee Directory & HR", category: "Foundation", price: "₹799.00", cost: "₹199.75", setup: "₹0.00", status: "Active" },
  { sku: "MOD-003", name: "Roles & Permissions", category: "Foundation", price: "₹999.00", cost: "₹249.75", setup: "₹0.00", status: "Active" },
  { sku: "MOD-004", name: "Approvals & Workflow", category: "Foundation", price: "₹1,499.00", cost: "₹374.75", setup: "₹0.00", status: "Active" },
  { sku: "MOD-005", name: "Document Management", category: "Foundation", price: "₹1,999.00", cost: "₹499.75", setup: "₹0.00", status: "Active" },
  { sku: "MOD-006", name: "Audit & Compliance", category: "Foundation", price: "₹2,499.00", cost: "₹624.75", setup: "₹1,500.00", status: "Active" },
];

const moduleSaleQuotes = [
  { id: "QTE-695812-85", organization: "Shri Darshan Jewellers", mode: "Individual modules", cycle: "Monthly", items: 1, netMonthly: "₹2,849.05", firstBill: "₹2,849.05", validTo: "18 Dec 2026", status: "Activated" },
  { id: "QTE-481095-32", organization: "Shri Darshan Jewellers", mode: "Custom subscription", cycle: "Monthly", items: 4, netMonthly: "₹4,556.20", firstBill: "₹4,556.20", validTo: "18 Dec 2026", status: "Activated" },
  { id: "QTE-476097-29", organization: "Shri Darshan Jewellers", mode: "Custom subscription", cycle: "Monthly", items: 2, netMonthly: "₹1,898.10", firstBill: "₹1,898.10", validTo: "18 Dec 2026", status: "Activated" },
  { id: "QTE-058547-49", organization: "Shri Darshan Jewellers", mode: "Custom subscription", cycle: "Monthly", items: 10, netMonthly: "₹14,335.50", firstBill: "₹18,835.50", validTo: "18 Dec 2026", status: "Activated" },
  { id: "QTE-801", organization: "Surya Bullion & Jewellers", mode: "Custom subscription", cycle: "Annual", items: 3, netMonthly: "₹76,747.30", firstBill: "₹89,967.60", validTo: "18 Dec 2026", status: "Sent" },
];

function ModuleSalesView({ onNewSale }) {
  const [quotes, setQuotes] = useState(moduleSaleQuotes);

  return (
    <div className="space-y-[10px]">
      <section className="flex flex-col justify-between gap-[8px] sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h2 className="text-[14px] font-semibold leading-[19px] text-ink">Module Sales, Quotations &amp; Activations</h2>
          <p className="text-[10px] leading-[15px] text-muted">Configure standalone add-on sales, custom subscriptions, and scheduled plan migrations</p>
        </div>
        <button type="button" onClick={onNewSale} className="inline-flex h-[31px] shrink-0 items-center gap-[5px] rounded-[7px] bg-primary px-[11px] text-[10px] font-medium text-white hover:bg-blue-700">
          <Plus size={12} />New Sale / Quote
        </button>
      </section>

      <section className={`${panel} min-w-0 overflow-hidden`}>
        <nav aria-label="Module sales views" className="flex flex-wrap gap-[6px] border-b border-line px-[10px] py-[8px]">
          <button type="button" aria-current="page" className="h-[29px] rounded-[7px] border border-blue-100 bg-primary px-[10px] text-[10px] font-medium text-white">
            Quotations (5)
          </button>
          <button type="button" className="h-[29px] rounded-[7px] border border-line bg-white px-[10px] text-[10px] font-medium text-ink hover:bg-slate-50">
            Scheduled changes (1)
          </button>
          <button type="button" className="h-[29px] rounded-[7px] border border-line bg-white px-[10px] text-[10px] font-medium text-ink hover:bg-slate-50">
            Active contracts (6)
          </button>
        </nav>

        <div className="overflow-x-auto">
          <table aria-label="Module sale quotations" className="w-full min-w-[980px] border-collapse text-left text-[9px]">
            <thead className="bg-slate-50 text-muted">
              <tr className="h-[30px] border-y border-line">
                {["Quote ID", "Organization", "Mode", "Cycle", "Items", "Net Monthly", "First Bill", "Valid To", "Status", "Actions"].map((heading) => (
                  <th key={heading} className="whitespace-nowrap px-[8px] font-medium">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {quotes.map((quote) => (
                <tr key={quote.id} className="h-[34px] border-b border-line last:border-b-0">
                  <td className="whitespace-nowrap px-[8px] text-ink">{quote.id}</td>
                  <td className="whitespace-nowrap px-[8px] font-semibold text-ink">{quote.organization}</td>
                  <td className="whitespace-nowrap px-[8px] text-ink">{quote.mode}</td>
                  <td className="whitespace-nowrap px-[8px] text-ink">{quote.cycle}</td>
                  <td className="whitespace-nowrap px-[8px] text-ink">{quote.items}</td>
                  <td className="whitespace-nowrap px-[8px] text-ink">{quote.netMonthly}</td>
                  <td className="whitespace-nowrap px-[8px] font-semibold text-ink">{quote.firstBill}</td>
                  <td className="whitespace-nowrap px-[8px] text-ink">{quote.validTo}</td>
                  <td className="whitespace-nowrap px-[8px]">
                    <span className={`rounded-full border px-[7px] py-[2px] text-[8px] font-medium ${quote.status === "Activated" ? "border-emerald-100 bg-emerald-50 text-emerald-600" : "border-blue-100 bg-blue-50 text-primary"}`}>
                      {quote.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-[8px]">
                    <div className="flex items-center gap-[5px]">
                      <button type="button" className="h-[25px] rounded-[6px] border border-line bg-white px-[8px] text-[9px] font-medium text-ink hover:bg-slate-50">View</button>
                      {quote.status === "Sent" && (
                        <button
                          type="button"
                          onClick={() => setQuotes((current) => current.map((item) => item.id === quote.id ? { ...item, status: "Activated" } : item))}
                          className="h-[25px] rounded-[6px] bg-primary px-[8px] text-[9px] font-medium text-white hover:bg-blue-700"
                        >
                          Activate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function ModuleMarketplace({ onNewSale }) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [viewModule, setViewModule] = useState(null);
  const [editModule, setEditModule] = useState(null);
  const [marketplaceView, setMarketplaceView] = useState("Catalogue");
  const [pricingSection, setPricingSection] = useState("Module Marketplace");

  const visibleModules = marketplaceModules.filter((module) => {
    const matchesSearch = `${module.sku} ${module.name}`.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "All" || module.category === categoryFilter;
    const matchesStatus = statusFilter === "All" || module.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-[12px]">
      <nav aria-label="Pricing sections" className="flex min-w-0 gap-[6px] overflow-x-auto border-b border-line pb-[7px]">
        {["Module Marketplace", "Plans & Add-ons", "Module Sales", "Coupons & promotions"].map((section) => (
          <button
            key={section}
            type="button"
            aria-current={pricingSection === section ? "page" : undefined}
            onClick={() => setPricingSection(section)}
            className={`shrink-0 rounded-[7px] border px-[11px] py-[6px] text-[10px] font-medium ${pricingSection === section ? "border-blue-100 bg-blue-50 text-primary" : "border-transparent text-muted hover:bg-slate-50"}`}
          >
            {section}
          </button>
        ))}
      </nav>

      {pricingSection === "Plans & Add-ons" ? (
        <PlansAndAddOnsView onNewSale={onNewSale} />
      ) : pricingSection === "Module Sales" ? (
        <ModuleSalesView onNewSale={onNewSale} />
      ) : (
        <>
      <section className="flex flex-col justify-between gap-[8px] sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h2 className="text-[14px] font-semibold leading-[19px] text-ink">ERP Module Marketplace (55 SKUs)</h2>
          <p className="text-[10px] leading-[15px] text-muted">Standalone &amp; bundle module catalogue, versioned pricing, and unit margins</p>
        </div>
        <div className="flex shrink-0 items-center gap-[7px]">
          <button type="button" className="inline-flex h-[31px] items-center gap-[5px] rounded-[7px] border border-line bg-white px-[10px] text-[10px] font-medium text-ink hover:bg-slate-50">
            <Download size={12} />Export Prices CSV
          </button>
          <button type="button" onClick={onNewSale} className="inline-flex h-[31px] items-center gap-[5px] rounded-[7px] bg-primary px-[11px] text-[10px] font-medium text-white hover:bg-blue-700">
            <Plus size={12} />New Module Sale
          </button>
        </div>
      </section>

      <section className={`${panel} min-w-0 overflow-hidden`}>
        <nav aria-label="Module marketplace views" className="flex gap-[6px] border-b border-line px-[12px] py-[8px]">
          {["Catalogue", "Price History", "Commercial Rule"].map((view) => (
            <button
              key={view}
              type="button"
              aria-current={marketplaceView === view ? "page" : undefined}
              onClick={() => setMarketplaceView(view)}
              className={`h-[29px] rounded-[7px] border px-[10px] text-[10px] font-medium ${marketplaceView === view ? "border-blue-100 bg-primary text-white" : "border-line bg-white text-ink hover:bg-slate-50"}`}
            >
              {view}
            </button>
          ))}
        </nav>

        {marketplaceView === "Price History" ? (
          <div className="overflow-x-auto">
            <table aria-label="Module price history" className="w-full min-w-[900px] border-collapse text-left text-[10px]">
              <thead className="bg-slate-50 text-muted">
                <tr className="h-[32px] border-y border-line">
                  {["Timestamp", "Action", "Target", "Details", "Actor"].map((heading) => (
                    <th key={heading} className="whitespace-nowrap px-[9px] font-medium">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="h-[40px] border-b border-line">
                  <td className="whitespace-nowrap px-[9px] text-ink">4/12/2026, 12:54:19 pm</td>
                  <td className="whitespace-nowrap px-[9px] font-semibold text-ink">Initial catalogue published</td>
                  <td className="whitespace-nowrap px-[9px] text-ink">55 SKUs</td>
                  <td className="whitespace-nowrap px-[9px] text-ink">Published V6 module marketplace price list</td>
                  <td className="whitespace-nowrap px-[9px] text-ink">Super Admin</td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : marketplaceView === "Commercial Rule" ? (
          <div aria-label="Commercial rules" className="grid grid-cols-1 gap-[16px] px-[16px] py-[12px] sm:grid-cols-3">
            <article className="min-h-[72px] rounded-[9px] border border-blue-100 bg-blue-50/70 p-[14px]">
              <h3 className="text-[10px] font-semibold leading-[14px] text-ink">Bundle Pricing Policy</h3>
              <p className="mt-[3px] text-[9px] leading-[13px] text-muted">Published commercial bundles automatically apply 10%-25% suite discount over standalone SKU sum.</p>
            </article>
            <article className="min-h-[72px] rounded-[9px] border border-line bg-slate-50/70 p-[14px]">
              <h3 className="text-[10px] font-semibold leading-[14px] text-ink">Standalone Eligibility</h3>
              <p className="mt-[3px] text-[9px] leading-[13px] text-muted">55 SKUs can be sold a-la-carte onto any active subscription.</p>
            </article>
            <article className="min-h-[72px] rounded-[9px] border border-line bg-slate-50/70 p-[14px]">
              <h3 className="text-[10px] font-semibold leading-[14px] text-ink">Implementation Setup Fees</h3>
              <p className="mt-[3px] text-[9px] leading-[13px] text-muted">One-time setup charges for RFID, E-commerce, Manufacturing &amp; Custom APIs are billed on Quote Activation.</p>
            </article>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-[7px] px-[12px] py-[9px] sm:flex-row sm:items-center">
              <label className="relative min-w-0 flex-1">
                <span className="sr-only">Search module or SKU</span>
                <Search size={13} className="pointer-events-none absolute left-[9px] top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search module, sku"
                  className="h-[31px] w-full rounded-[7px] border border-line bg-white pl-[28px] pr-[9px] text-[10px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100"
                />
              </label>
              <label>
                <span className="sr-only">Filter by category</span>
                <select
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value)}
                  className="h-[31px] min-w-[82px] rounded-[7px] border border-line bg-white px-[9px] text-[10px] text-ink outline-none focus:border-primary"
                >
                  <option>All</option>
                  <option>Foundation</option>
                </select>
              </label>
              <label>
                <span className="sr-only">Filter by status</span>
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="h-[31px] min-w-[82px] rounded-[7px] border border-line bg-white px-[9px] text-[10px] text-ink outline-none focus:border-primary"
                >
                  <option>All</option>
                  <option>Active</option>
                </select>
              </label>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1060px] border-collapse text-left text-[10px]">
                <thead className="bg-slate-50 text-muted">
                  <tr className="h-[32px] border-y border-line">
                    {["SKU", "Module Name", "Category", "List Price", "Cost", "Setup", "Sale Rule", "Ver", "Status", "Actions"].map((heading) => (
                      <th key={heading} className="whitespace-nowrap px-[9px] font-medium">{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visibleModules.map((module) => (
                    <tr key={module.sku} className="h-[40px] border-b border-line last:border-b-0">
                      <td className="whitespace-nowrap px-[9px] text-ink">{module.sku}</td>
                      <td className="whitespace-nowrap px-[9px] font-semibold text-ink">{module.name}</td>
                      <td className="whitespace-nowrap px-[9px] text-ink">{module.category}</td>
                      <td className="whitespace-nowrap px-[9px] font-semibold text-ink">{module.price}</td>
                      <td className="whitespace-nowrap px-[9px] text-ink">{module.cost}</td>
                      <td className="whitespace-nowrap px-[9px] text-ink">{module.setup}</td>
                      <td className="whitespace-nowrap px-[9px]">
                        <span className="rounded-full border border-blue-100 bg-blue-50 px-[7px] py-[2px] text-[9px] font-medium text-primary">Both</span>
                      </td>
                      <td className="whitespace-nowrap px-[9px] text-ink">v1</td>
                      <td className="whitespace-nowrap px-[9px]">
                        <span className="rounded-full border border-emerald-100 bg-emerald-50 px-[7px] py-[2px] text-[9px] font-medium text-emerald-600">{module.status}</span>
                      </td>
                      <td className="whitespace-nowrap px-[9px]">
                        <div className="flex items-center gap-[5px]">
                          <button type="button" onClick={() => setViewModule(module)} className="h-[27px] rounded-[6px] border border-line bg-white px-[8px] text-[9px] font-medium text-ink hover:bg-slate-50">View</button>
                          <button type="button" onClick={() => setEditModule(module)} className="h-[27px] rounded-[6px] border border-line bg-white px-[8px] text-[9px] font-medium text-ink hover:bg-slate-50">Edit Price</button>
                          <button type="button" onClick={onNewSale} className="h-[27px] rounded-[6px] bg-primary px-[9px] text-[9px] font-medium text-white hover:bg-blue-700">Sell</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {visibleModules.length === 0 && (
                    <tr>
                      <td colSpan={10} className="px-[12px] py-[20px] text-center text-[11px] text-muted">No modules match your search.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
        </>
      )}
      {viewModule && (
        <ModuleDetailsModal
          module={viewModule}
          onClose={() => setViewModule(null)}
          onEditPrice={() => {
            setViewModule(null);
            setEditModule(viewModule);
          }}
          onSell={() => {
            setViewModule(null);
            onNewSale();
          }}
        />
      )}
      {editModule && <ModulePriceModal module={editModule} onClose={() => setEditModule(null)} />}
    </div>
  );
}

function PlansAndAddOnsView({ onNewSale }) {
  const [bundleOpen, setBundleOpen] = useState(false);
  const [addonModal, setAddonModal] = useState(null);
  const [addons, setAddons] = useState([
    { name: "Additional Branch", unit: "Per Branch / month", rate: "₹799.00", description: "Extra showroom, warehouse or factory", status: "Active" },
    { name: "Extra User Seat", unit: "Per user / month", rate: "₹149.00", description: "Additional employee login", status: "Active" },
    { name: "Advanced API Pack", unit: "Monthly", rate: "₹2,499.00", description: "Higher API quota and webhook volume", status: "Active" },
    { name: "Premium Support", unit: "Monthly", rate: "₹4,999.00", description: "Priority support and SLA", status: "Active" },
  ]);
  const plans = [
    {
      name: "Starter",
      price: "₹4,999.00",
      limits: "2 branches · 10 users · 10 ERP modules",
      summary: "Core ERP, Inventory, Sales, Accounts",
    },
    {
      name: "Growth",
      price: "₹9,999.00",
      limits: "5 branches · 30 users · 34 ERP modules",
      summary: "Starter + Manufacturing, CRM, Reports",
    },
    {
      name: "Enterprise",
      price: "₹24,999.00",
      limits: "25 branches · 300 users · 55 ERP modules",
      summary: "All ERP modules, API access, priority support",
    },
    {
      name: "Retail Essentials",
      price: "₹11,992.00",
      limits: "5 branches · 30 users · 10 ERP modules",
      summary: "20% bundle discount on 10 core retail modules",
    },
  ];
  return (
    <>
      <section className="flex flex-col justify-between gap-[8px] sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h2 className="text-[14px] font-semibold leading-[19px] text-ink">Plans, Commercial Bundles &amp; Add-Ons</h2>
          <p className="text-[10px] leading-[15px] text-muted">Published tiers, module bundles, and usage add-ons</p>
        </div>
        <div className="flex shrink-0 items-center gap-[7px]">
          <button type="button" className="inline-flex h-[31px] items-center gap-[5px] rounded-[7px] border border-line bg-white px-[10px] text-[10px] font-medium text-ink hover:bg-slate-50">
            <Plus size={12} />Legacy Fixed Plan
          </button>
          <button type="button" onClick={() => setBundleOpen(true)} className="inline-flex h-[31px] items-center gap-[5px] rounded-[7px] bg-primary px-[11px] text-[10px] font-medium text-white hover:bg-blue-700">
            <Plus size={12} />Create Bundle
          </button>
        </div>
      </section>

      <section aria-label="Published plans and bundles" className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => (
          <article key={plan.name} className="flex min-w-0 flex-col rounded-[9px] border border-line bg-white p-[12px] shadow-[0_1px_2px_rgba(15,23,42,0.04)] xl:min-h-[200px]">
            <div className="flex items-start justify-between gap-[6px]">
              <h3 className="truncate text-[11px] font-semibold leading-[15px] text-ink">{plan.name}</h3>
              <span className="shrink-0 rounded-full border border-emerald-100 bg-emerald-50 px-[7px] py-[2px] text-[8px] font-medium leading-[11px] text-emerald-600">Active · v1</span>
            </div>
            <p className="mt-[7px] flex items-baseline gap-[4px]">
              <span className="text-[16px] font-semibold leading-[20px] text-primary">{plan.price}</span>
              <span className="text-[9px] leading-[12px] text-muted">/ mo</span>
            </p>
            <p className="mt-[6px] text-[9px] leading-[13px] text-muted">{plan.limits}</p>
            <p className="mt-[3px] text-[9px] leading-[13px] text-muted">{plan.summary}</p>
            <div className="mt-auto flex flex-wrap gap-[5px] pt-[10px]">
              <button type="button" className="h-[27px] rounded-[6px] border border-line bg-white px-[8px] text-[9px] font-medium text-ink hover:bg-slate-50">Edit / Modules</button>
              <button type="button" onClick={onNewSale} className="h-[27px] rounded-[6px] border border-line bg-white px-[8px] text-[9px] font-medium text-ink hover:bg-slate-50">Sell</button>
              <button type="button" className="h-[27px] rounded-[6px] border border-line bg-white px-[8px] text-[9px] font-medium text-ink hover:bg-slate-50">Archive</button>
            </div>
          </article>
        ))}
      </section>

      <section className={`${panel} min-w-0 overflow-hidden`}>
        <header className="flex items-center justify-between gap-[8px] px-[12px] py-[9px]">
          <h3 className="text-[11px] font-semibold leading-[15px] text-ink">Recurring &amp; One-Time Add-ons ({addons.length})</h3>
          <button type="button" onClick={() => setAddonModal({ addon: null, index: null })} className="inline-flex h-[29px] shrink-0 items-center gap-[4px] rounded-[7px] bg-primary px-[9px] text-[9px] font-medium text-white hover:bg-blue-700">
            <Plus size={11} />Add Add-on
          </button>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left text-[9px]">
            <thead className="bg-slate-50 text-muted">
              <tr className="h-[30px] border-y border-line">
                {["Add-on", "Billing Unit", "Rate", "Description", "Status"].map((heading) => (
                  <th key={heading} className="whitespace-nowrap px-[9px] font-medium">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {addons.map((addon, index) => (
                <tr key={addon.name} className="h-[38px] border-b border-line last:border-b-0">
                  <td className="whitespace-nowrap px-[9px] font-semibold text-ink">
                    <button type="button" aria-label={`Edit add-on ${addon.name}`} onClick={() => setAddonModal({ addon, index })} className="text-left hover:text-primary">
                      {addon.name}
                    </button>
                  </td>
                  <td className="whitespace-nowrap px-[9px] text-ink">{addon.unit}</td>
                  <td className="whitespace-nowrap px-[9px] font-semibold text-ink">{addon.rate}</td>
                  <td className="whitespace-nowrap px-[9px] text-ink">{addon.description}</td>
                  <td className="whitespace-nowrap px-[9px]">
                    <span className={`rounded-full border px-[7px] py-[2px] text-[8px] font-medium ${addon.status === "Active" ? "border-emerald-100 bg-emerald-50 text-emerald-600" : "border-slate-200 bg-slate-50 text-muted"}`}>{addon.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {bundleOpen && <CreateCommercialBundleModal onClose={() => setBundleOpen(false)} />}
      {addonModal && (
        <AddOnModal
          addon={addonModal.addon}
          onClose={() => setAddonModal(null)}
          onSave={(updatedAddon) => {
            if (addonModal.index === null) {
              setAddons((current) => [...current, updatedAddon]);
            } else {
              setAddons((current) => current.map((item, index) => index === addonModal.index ? updatedAddon : item));
            }
            setAddonModal(null);
          }}
        />
      )}
    </>
  );
}

function AddOnModal({ addon, onClose, onSave }) {
  const [name, setName] = useState(addon?.name ?? "");
  const [unit, setUnit] = useState(addon?.unit ?? "Per Branch / month");
  const [rate, setRate] = useState(addon?.rate?.replace(/[₹,]/g, "").replace(/\.00$/, "") ?? "");
  const [status, setStatus] = useState(addon?.status ?? "Active");
  const [description, setDescription] = useState(addon?.description ?? "");
  const inputClassName = "h-[32px] w-full min-w-0 rounded-[7px] border border-line bg-white px-[9px] text-[10px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100";

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 px-4 py-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="addon-modal-title"
        className="flex max-h-[calc(100vh-32px)] w-full max-w-[540px] flex-col overflow-y-auto rounded-[11px] border border-line bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
      >
        <header className="flex items-center justify-between gap-4 border-b border-line px-[16px] py-[12px]">
          <h2 id="addon-modal-title" className="text-[13px] font-semibold leading-[18px] text-ink">
            {addon ? `Edit Add-on - ${addon.name}` : "Add Add-on"}
          </h2>
          <button type="button" aria-label="Close add-on form" onClick={onClose} className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[7px] border border-line text-muted hover:bg-slate-50">
            <X size={13} />
          </button>
        </header>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            const formattedRate = Number(rate).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            onSave({ name: name.trim(), unit, rate: `₹${formattedRate}`, description: description.trim(), status });
          }}
          className="grid grid-cols-1 gap-x-[12px] gap-y-[9px] px-[16px] py-[12px] sm:grid-cols-2"
        >
          <label className="block min-w-0 sm:col-span-2">
            <span className="mb-[4px] block text-[9px] leading-[12px] text-ink">Add-on Name *</span>
            <input required value={name} onChange={(event) => setName(event.target.value)} className={inputClassName} />
          </label>
          <label className="block min-w-0">
            <span className="mb-[4px] block text-[9px] leading-[12px] text-ink">Billing Unit</span>
            <select value={unit} onChange={(event) => setUnit(event.target.value)} className={inputClassName}>
              <option>Per Branch / month</option>
              <option>Per branch / month</option>
              <option>Per user / month</option>
              <option>Monthly</option>
              <option>One-time</option>
            </select>
          </label>
          <label className="block min-w-0">
            <span className="mb-[4px] block text-[9px] leading-[12px] text-ink">Rate (₹)</span>
            <input required min="0" step="0.01" type="number" value={rate} onChange={(event) => setRate(event.target.value)} className={inputClassName} />
          </label>
          <label className="block min-w-0">
            <span className="mb-[4px] block text-[9px] leading-[12px] text-ink">Status</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className={inputClassName}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </label>
          <label className="block min-w-0 sm:col-span-2">
            <span className="mb-[4px] block text-[9px] leading-[12px] text-ink">Description</span>
            <input value={description} onChange={(event) => setDescription(event.target.value)} className={inputClassName} />
          </label>
          <div className="flex justify-end gap-[7px] border-t border-line pt-[10px] sm:col-span-2">
            <button type="button" onClick={onClose} className="h-[30px] rounded-[7px] border border-line bg-white px-[11px] text-[9px] font-medium text-ink hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" className="h-[30px] rounded-[7px] bg-primary px-[11px] text-[9px] font-medium text-white hover:bg-blue-700">
              Save Add-on
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function CreateCommercialBundleModal({ onClose }) {
  const [bundleName, setBundleName] = useState("");
  const [offerType, setOfferType] = useState("Commercial Module bundle");
  const [monthlyPrice, setMonthlyPrice] = useState("849.15");
  const [bundleDiscount, setBundleDiscount] = useState("15");
  const [includedBranches, setIncludedBranches] = useState("5");
  const [includedUsers, setIncludedUsers] = useState("50");
  const [apiQuota, setApiQuota] = useState("250,000 / mo");
  const [storageQuota, setStorageQuota] = useState("50 GB");
  const [summary, setSummary] = useState("Custom ERP bundle");
  const [search, setSearch] = useState("");
  const [selectedModules, setSelectedModules] = useState(
    () => new Set(saleModules.slice(0, 3).map((module) => module.name)),
  );
  const [catalogListValue, setCatalogListValue] = useState(999);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const categories = [
    ["Foundation", saleModules.slice(0, 6)],
    ["Inventory & merchandising", saleModules.slice(6, 16)],
    ["Retail & customer", saleModules.slice(16)],
  ];
  const filteredCategories = categories.map(([category, modules]) => [
    category,
    modules.filter((module) => module.name.toLowerCase().includes(search.toLowerCase())),
  ]).filter(([, modules]) => modules.length > 0);
  const formatCurrency = (amount) => new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  const suggestedPrice = catalogListValue * (1 - (Number(bundleDiscount) || 0) / 100);
  const modulePrice = (name) => {
    const module = saleModules.find((item) => item.name === name);
    return module ? Number(module.price.replace(/[₹,]/g, "")) : 0;
  };
  const updateSelection = (next) => {
    setSelectedModules(next);
    setCatalogListValue([...next].reduce((total, name) => total + modulePrice(name), 0));
  };
  const toggleModule = (name) => {
    const next = new Set(selectedModules);
    if (next.has(name)) next.delete(name);
    else next.add(name);
    updateSelection(next);
  };
  const inputClassName = "h-[32px] w-full min-w-0 rounded-[7px] border border-line bg-white px-[9px] text-[10px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 px-4 py-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-bundle-title"
        className="flex max-h-[calc(100vh-32px)] w-full max-w-[880px] flex-col overflow-y-auto rounded-[11px] border border-line bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
      >
        <header className="flex items-start justify-between gap-4 border-b border-line px-[18px] py-[14px]">
          <div className="min-w-0">
            <h2 id="create-bundle-title" className="text-[14px] font-semibold leading-[19px] text-ink">Create Commercial Bundle</h2>
            <p className="mt-[2px] text-[10px] leading-[14px] text-muted">Configure pricing, entitlements, and included ERP modules from the 55-SKU catalogue</p>
          </div>
          <button type="button" aria-label="Close bundle form" onClick={onClose} className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[7px] border border-line text-muted hover:bg-slate-50">
            <X size={14} />
          </button>
        </header>

        <form
          id="create-bundle-form"
          onSubmit={(event) => {
            event.preventDefault();
            onClose();
          }}
          className="grid grid-cols-1 gap-x-[14px] gap-y-[10px] px-[18px] py-[13px] sm:grid-cols-2"
        >
          <label className="block min-w-0">
            <span className="mb-[4px] block text-[10px] leading-[13px] text-ink">Plan / Bundle Name *</span>
            <input required value={bundleName} onChange={(event) => setBundleName(event.target.value)} placeholder="e.g. Omnichannel Gold Suite" className={inputClassName} />
          </label>
          <label className="block min-w-0">
            <span className="mb-[4px] block text-[10px] leading-[13px] text-ink">Offer Type</span>
            <select value={offerType} onChange={(event) => setOfferType(event.target.value)} className={inputClassName}>
              <option>Commercial Module bundle</option>
              <option>Industry-specific bundle</option>
              <option>Retail bundle</option>
            </select>
          </label>
          <div className="block min-w-0">
            <span id="bundle-monthly-price-label" className="mb-[4px] block text-[10px] leading-[13px] text-ink">Monthly Price (₹)</span>
            <span className="flex gap-[5px]">
              <input aria-labelledby="bundle-monthly-price-label" required min="0" step="0.01" type="number" value={monthlyPrice} onChange={(event) => setMonthlyPrice(event.target.value)} className={inputClassName} />
              <button type="button" onClick={() => setMonthlyPrice(suggestedPrice.toFixed(2))} className="h-[32px] shrink-0 rounded-[7px] border border-line bg-white px-[8px] text-[9px] font-medium text-ink hover:bg-slate-50">Use Suggested</button>
            </span>
          </div>
          <label className="block min-w-0">
            <span className="mb-[4px] block text-[10px] leading-[13px] text-ink">Bundle Discount (%)</span>
            <input required min="0" max="100" step="1" type="number" value={bundleDiscount} onChange={(event) => setBundleDiscount(event.target.value)} className={inputClassName} />
          </label>
          <label className="block min-w-0">
            <span className="mb-[4px] block text-[10px] leading-[13px] text-ink">Included Branches</span>
            <input required min="0" type="number" value={includedBranches} onChange={(event) => setIncludedBranches(event.target.value)} className={inputClassName} />
          </label>
          <label className="block min-w-0">
            <span className="mb-[4px] block text-[10px] leading-[13px] text-ink">Included Users</span>
            <input required min="0" type="number" value={includedUsers} onChange={(event) => setIncludedUsers(event.target.value)} className={inputClassName} />
          </label>
          <label className="block min-w-0">
            <span className="mb-[4px] block text-[10px] leading-[13px] text-ink">API Quota</span>
            <input value={apiQuota} onChange={(event) => setApiQuota(event.target.value)} className={inputClassName} />
          </label>
          <label className="block min-w-0">
            <span className="mb-[4px] block text-[10px] leading-[13px] text-ink">Storage Quota</span>
            <input value={storageQuota} onChange={(event) => setStorageQuota(event.target.value)} className={inputClassName} />
          </label>
          <label className="block min-w-0 sm:col-span-2">
            <span className="mb-[4px] block text-[10px] leading-[13px] text-ink">Commercial Summary / Tagline</span>
            <input value={summary} onChange={(event) => setSummary(event.target.value)} className={inputClassName} />
          </label>
        </form>

        <section aria-label="Bundle module selection" className="mx-[18px] mb-[12px] rounded-[9px] border border-line p-[10px]">
          <div className="mb-[8px] flex flex-wrap items-center justify-between gap-[6px] rounded-[6px] bg-slate-50 px-[9px] py-[7px] text-[9px] leading-[12px]">
            <span className="text-muted">Selected Modules: <strong className="text-ink">{selectedModules.size} / 55</strong></span>
            <span className="text-muted">Catalog List Value: <strong className="text-ink">₹{formatCurrency(catalogListValue)}</strong></span>
            <span className="text-muted">Suggested After {bundleDiscount || 0}%: <strong className="text-primary">₹{formatCurrency(suggestedPrice)}</strong></span>
          </div>

          <div className="mb-[8px] flex flex-col gap-[6px] sm:flex-row">
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">Filter ERP modules</span>
              <Search size={12} className="pointer-events-none absolute left-[9px] top-1/2 -translate-y-1/2 text-muted" />
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Filter ERP modules..." className="h-[30px] w-full rounded-[6px] border border-line bg-white pl-[27px] pr-[8px] text-[9px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100" />
            </label>
            <div className="flex shrink-0 gap-[5px]">
              <button type="button" onClick={() => updateSelection(new Set(saleModules.map((module) => module.name)))} className="h-[30px] rounded-[6px] border border-line bg-white px-[8px] text-[9px] font-medium text-ink hover:bg-slate-50">Select All 55</button>
              <button type="button" onClick={() => updateSelection(new Set())} className="h-[30px] rounded-[6px] border border-line bg-white px-[8px] text-[9px] font-medium text-ink hover:bg-slate-50">Clear</button>
            </div>
          </div>

          <div className="max-h-[205px] space-y-[8px] overflow-y-auto pr-[3px]">
            {filteredCategories.map(([category, modules]) => (
              <div key={category}>
                <h3 className="mb-[4px] text-[9px] font-medium leading-[12px] text-muted">{category}</h3>
                <div className="flex flex-wrap gap-[5px]">
                  {modules.map((module) => {
                    const selected = selectedModules.has(module.name);
                    return (
                      <button
                        key={module.name}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleModule(module.name)}
                        className={`rounded-full border px-[8px] py-[4px] text-[8px] leading-[11px] ${selected ? "border-blue-200 bg-blue-50 text-primary" : "border-line bg-white text-ink hover:border-slate-300"}`}
                      >
                        {module.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            {filteredCategories.length === 0 && <p className="py-[8px] text-[10px] text-muted">No matching modules.</p>}
          </div>
        </section>

        <footer className="flex justify-end gap-[7px] border-t border-line px-[18px] py-[11px]">
          <button type="button" onClick={onClose} className="h-[32px] rounded-[7px] border border-line bg-white px-[12px] text-[10px] font-medium text-ink hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" form="create-bundle-form" className="h-[32px] rounded-[7px] bg-primary px-[12px] text-[10px] font-medium text-white hover:bg-blue-700">
            Publish Offer
          </button>
        </footer>
      </section>
    </div>
  );
}

function ModuleDetailsModal({ module, onClose, onEditPrice, onSell }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const listPrice = Number(module.price.replace(/[₹,]/g, ""));
  const internalCost = Number(module.cost.replace(/[₹,]/g, ""));
  const grossMargin = listPrice > 0 ? Math.round(((listPrice - internalCost) / listPrice) * 100) : 0;
  const bundles = [
    "Starter (₹4,999.00/mo)",
    "Growth (₹9,999.00/mo)",
    "Enterprise (₹24,999.00/mo)",
    "Retail Essentials - 10 modules (₹11,992.00/mo)",
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 px-4 py-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="module-details-title"
        className="flex max-h-[calc(100vh-32px)] w-full max-w-[620px] flex-col overflow-y-auto rounded-[12px] border border-line bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
      >
        <header className="flex items-center justify-between gap-[12px] border-b border-line px-[18px] py-[13px]">
          <div className="min-w-0">
            <h2 id="module-details-title" className="truncate text-[15px] font-semibold leading-[20px] text-ink">{module.name}</h2>
            <p className="mt-[2px] text-[10px] leading-[14px] text-muted">{module.sku} · {module.category} · v1</p>
          </div>
          <button type="button" aria-label="Close module details" onClick={onClose} className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[7px] border border-line text-muted hover:bg-slate-50">
            <X size={14} />
          </button>
        </header>

        <div className="space-y-[10px] px-[14px] py-[12px]">
          <section aria-label="Module pricing metrics" className="grid grid-cols-2 gap-[7px] sm:grid-cols-4">
            {[
              ["Monthly List", module.price],
              ["Internal Cost", module.cost],
              ["Gross Margin", `${grossMargin}%`],
              ["Setup Fee", module.setup],
            ].map(([label, value]) => (
              <article key={label} className="rounded-[8px] border border-line bg-slate-50/70 px-[9px] py-[8px]">
                <p className="text-[9px] leading-[12px] text-muted">{label}</p>
                <p className={`mt-[2px] text-[11px] font-semibold leading-[14px] ${label === "Gross Margin" ? "text-primary" : "text-ink"}`}>{value}</p>
              </article>
            ))}
          </section>

          <section className="rounded-[8px] border border-line bg-slate-50/60 px-[10px] py-[8px]">
            <h3 className="text-[9px] leading-[12px] text-muted">Commercial Rule &amp; Eligibility</h3>
            <p className="mt-[3px] text-[10px] font-semibold leading-[14px] text-ink">Sale mode: Both · Effective: 01 Jan 2026 · Status: Active</p>
            <p className="mt-[2px] text-[9px] leading-[12px] text-muted">Organization-wide monthly licence</p>
          </section>

          <section aria-label="Included in plans and bundles">
            <h3 className="mb-[6px] text-[10px] font-semibold leading-[14px] text-ink">Included in Plans / Bundles (4)</h3>
            <div className="flex flex-wrap gap-[5px]">
              {bundles.map((bundle) => (
                <span key={bundle} className="rounded-full border border-blue-100 bg-blue-50 px-[8px] py-[4px] text-[9px] leading-[12px] text-primary">{bundle}</span>
              ))}
            </div>
          </section>
        </div>

        <footer className="flex justify-end gap-[7px] border-t border-line px-[14px] py-[10px]">
          <button type="button" onClick={onEditPrice} className="h-[30px] rounded-[7px] border border-line bg-white px-[11px] text-[10px] font-medium text-ink hover:bg-slate-50">
            Edit Price
          </button>
          <button type="button" onClick={onSell} className="h-[30px] rounded-[7px] bg-primary px-[11px] text-[10px] font-medium text-white hover:bg-blue-700">
            Sell Module
          </button>
        </footer>
      </section>
    </div>
  );
}

function ModulePriceModal({ module, onClose }) {
  const [monthlyListPrice, setMonthlyListPrice] = useState(() => String(Number(module.price.replace(/[₹,]/g, ""))));
  const [internalCost, setInternalCost] = useState(() => String(Number(module.cost.replace(/[₹,]/g, ""))));
  const [setupFee, setSetupFee] = useState(() => String(Number(module.setup.replace(/[₹,]/g, ""))));
  const [saleMode, setSaleMode] = useState("Both (Standalone & Bundle)");
  const [effectiveDate, setEffectiveDate] = useState("2026-03-11");
  const [catalogueStatus, setCatalogueStatus] = useState(module.status);
  const [description, setDescription] = useState("Organization-wide monthly licence");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const price = Number(monthlyListPrice);
  const cost = Number(internalCost);
  const grossProfit = price - cost;
  const grossMargin = price > 0 ? Math.round((grossProfit / price) * 100) : 0;
  const formatCurrency = (amount) => new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

  const fieldClassName = "h-[36px] w-full rounded-[6px] border border-line bg-white px-[8px] text-[10px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100";
  const fields = [
    {
      label: "Monthly List Price (₹)",
      control: (
        <input
          required
          min="0"
          step="0.01"
          type="number"
          value={monthlyListPrice}
          onChange={(event) => setMonthlyListPrice(event.target.value)}
          className={fieldClassName}
        />
      ),
    },
    {
      label: "Internal Delivery Cost (₹)",
      control: (
        <input
          required
          min="0"
          step="0.01"
          type="number"
          value={internalCost}
          onChange={(event) => setInternalCost(event.target.value)}
          className={fieldClassName}
        />
      ),
    },
    {
      label: "One-time Setup Fee (₹)",
      control: (
        <input
          required
          min="0"
          step="0.01"
          type="number"
          value={setupFee}
          onChange={(event) => setSetupFee(event.target.value)}
          className={fieldClassName}
        />
      ),
    },
    {
      label: "Sale Mode",
      control: (
        <select value={saleMode} onChange={(event) => setSaleMode(event.target.value)} className={fieldClassName}>
          <option>Standalone only</option>
          <option>Bundle only</option>
          <option>Both (Standalone &amp; Bundle)</option>
        </select>
      ),
    },
    {
      label: "Effective Date",
      control: (
        <input
          required
          type="date"
          value={effectiveDate}
          onChange={(event) => setEffectiveDate(event.target.value)}
          className={fieldClassName}
        />
      ),
    },
    {
      label: "Catalogue Status",
      control: (
        <select value={catalogueStatus} onChange={(event) => setCatalogueStatus(event.target.value)} className={fieldClassName}>
          <option>Active</option>
          <option>Inactive</option>
          <option>Draft</option>
        </select>
      ),
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 px-4 py-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="module-price-title"
        className="flex max-h-[calc(100vh-32px)] w-full max-w-[620px] flex-col overflow-y-auto rounded-[10px] border border-line bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
      >
        <header className="flex items-start justify-between gap-[10px] border-b border-line px-[16px] py-[15px]">
          <div className="min-w-0">
            <h2 id="module-price-title" className="text-[13px] font-semibold leading-[18px] text-ink">Update SKU Price · {module.name}</h2>
            <p className="mt-[2px] text-[9px] leading-[12px] text-muted">{module.sku} · Creates Version 2</p>
          </div>
          <button type="button" aria-label="Close price editor" onClick={onClose} className="flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-[6px] border border-line text-muted hover:bg-slate-50">
            <X size={13} />
          </button>
        </header>

        <form
          id="module-price-form"
          onSubmit={(event) => {
            event.preventDefault();
            onClose();
          }}
          className="grid grid-cols-1 gap-x-[9px] gap-y-[24px] px-[16px] py-[14px] sm:grid-cols-2"
        >
          {fields.map(({ label, control }) => (
            <label key={label} className="block min-w-0">
              <span className="mb-[4px] block text-[9px] leading-[12px] text-ink">{label}</span>
              {control}
            </label>
          ))}
          <label className="block min-w-0 sm:col-span-2">
            <span className="mb-[4px] block text-[9px] leading-[12px] text-ink">Commercial Description</span>
            <input
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className={fieldClassName}
            />
          </label>
          <div aria-label="Projected Gross Margin" className="flex items-center justify-between rounded-[6px] border border-line bg-slate-50 px-[8px] py-[8px] sm:col-span-2">
            <span className="text-[9px] leading-[12px] text-muted">Projected Gross Margin</span>
            <span className="text-[9px] font-semibold leading-[12px] text-primary">{grossMargin}% (₹{formatCurrency(grossProfit)} / mo)</span>
          </div>
        </form>

        <footer className="flex justify-end gap-[7px] border-t border-line px-[16px] py-[12px]">
          <button type="button" onClick={onClose} className="h-[32px] rounded-[6px] border border-line bg-white px-[10px] text-[9px] font-medium text-ink hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" form="module-price-form" className="h-[32px] rounded-[6px] bg-primary px-[10px] text-[9px] font-medium text-white hover:bg-blue-700">
            Publish Price v2
          </button>
        </footer>
      </section>
    </div>
  );
}

function SubmitBillingRequestModal({ selectedClient, onClose, onSubmit }) {
  const [customerAccount, setCustomerAccount] = useState(selectedClient.replace(/\s+\(SUB-\d+\)$/, ""));
  const [requestType, setRequestType] = useState("Upgrade Request");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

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
        aria-labelledby="billing-request-title"
        className="flex max-h-[calc(100vh-32px)] w-full max-w-[620px] flex-col overflow-y-auto rounded-[12px] border border-line bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
      >
        <header className="flex items-center justify-between border-b border-line px-[20px] py-[13px]">
          <h2 id="billing-request-title" className="text-[13px] font-semibold leading-[18px] text-ink">Submit Customer Portal Billing Request</h2>
          <button type="button" aria-label="Close billing request form" onClick={onClose} className="flex h-[28px] w-[28px] items-center justify-center rounded-[7px] border border-line text-muted hover:bg-slate-50">
            <X size={14} />
          </button>
        </header>

        <form
          id="billing-request-form"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
            onClose();
          }}
          className="grid grid-cols-1 gap-y-[10px] px-[20px] py-[12px]"
        >
          <InvoiceField label="Customer Account">
            <InvoiceSelect value={customerAccount} onChange={(event) => setCustomerAccount(event.target.value)}>
              <option>Shree Darshan Jewellery</option>
              <option>Shree Ganesh Jewellers</option>
              <option>Kalyan Jewels Pvt Ltd</option>
              <option>Surya Bullion &amp; Jewellers</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Request Type">
            <InvoiceSelect value={requestType} onChange={(event) => setRequestType(event.target.value)}>
              <option>Upgrade Request</option>
              <option>Switch to annual Cycle</option>
              <option>Update GSTIN / Billing entity</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Details *">
            <InvoiceInput required />
          </InvoiceField>
        </form>

        <footer className="flex justify-end gap-[8px] border-t border-line px-[20px] py-[12px]">
          <button type="button" onClick={onClose} className="h-[34px] rounded-[7px] border border-line bg-white px-[13px] text-[11px] font-medium text-ink hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" form="billing-request-form" className="h-[34px] rounded-[7px] bg-primary px-[13px] text-[11px] font-medium text-white hover:bg-blue-700">
            Send Request
          </button>
        </footer>
      </section>
    </div>
  );
}

function InvoiceField({ label, children, className = "" }) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="mb-[5px] block text-[12px] leading-[15px] text-ink">{label}</span>
      {children}
    </label>
  );
}

function InvoiceInput({ className = "", ...props }) {
  return (
    <input
      {...props}
      className={`h-[37px] w-full min-w-0 rounded-[7px] border border-line bg-white px-[10px] text-[12px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100 ${className}`}
    />
  );
}

function InvoiceSelect({ children, ...props }) {
  return (
    <span className="relative block">
      <select
        {...props}
        className="h-[37px] w-full appearance-none rounded-[7px] border border-line bg-white px-[10px] pr-[30px] text-[12px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100"
      >
        {children}
      </select>
      <ChevronDown size={14} className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2 text-muted" />
    </span>
  );
}

function OrganizationContractModal({ onClose, onCreate }) {
  const [startDate, setStartDate] = useState("2026-03-11");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subscription = String(formData.get("subscription"));
    const organization = {
      "SUB-0043": "Shree Darshan Jewellers",
      "SUB-0044": "Kalyan Jewels Pvt Ltd",
      "SUB-0048": "Surya Bullion & Jewellers",
    }[subscription];
    const value = Number(formData.get("value"));
    const start = String(formData.get("startDate"));
    const end = String(formData.get("endDate"));
    const signatureStatus = String(formData.get("signatureStatus"));
    const formatDate = (date) => new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(`${date}T00:00:00`));

    onCreate({
      id: `CTR-${Date.now().toString().slice(-6)}`,
      organization,
      description: String(formData.get("description")).trim(),
      subscription,
      value: new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
      }).format(value),
      term: `${formatDate(start)} → ${formatDate(end)}`,
      autoRenew: formData.get("autoRenew") ? "Enabled" : "Disabled",
      status: signatureStatus,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 px-4 py-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="organization-contract-title"
        className="flex max-h-[calc(100vh-32px)] w-full max-w-[620px] flex-col overflow-y-auto rounded-[12px] border border-line bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
      >
        <header className="flex items-center justify-between border-b border-line px-[20px] py-[14px]">
          <h2 id="organization-contract-title" className="text-[16px] font-semibold leading-[22px] text-ink">
            New Organization Contract / MSA
          </h2>
          <button type="button" aria-label="Close contract form" onClick={onClose} className="flex h-[32px] w-[32px] items-center justify-center rounded-[7px] border border-line text-muted hover:bg-slate-50">
            <X size={15} />
          </button>
        </header>

        <form id="organization-contract-form" onSubmit={handleSubmit} className="grid grid-cols-1 gap-x-[12px] gap-y-[20px] px-[20px] py-[14px] sm:grid-cols-2">
          <InvoiceField label="Subscription" className="sm:col-span-2">
            <InvoiceSelect name="subscription" defaultValue="SUB-0043">
              <option value="SUB-0043">Shree Darshan Jewellery</option>
              <option value="SUB-0044">Kalyan Jewels Pvt Ltd (SUB-0044)</option>
              <option value="SUB-0048">Surya Bullion &amp; Jewellers (SUB-0048)</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Total Contract Value (₹)">
            <InvoiceInput name="value" type="number" min="0" step="0.01" defaultValue="299888" required />
          </InvoiceField>
          <InvoiceField label="Signature Status">
            <InvoiceSelect name="signatureStatus" defaultValue="Pending Signature">
              <option>Pending Signature</option>
              <option>Signed</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Start Date">
            <InvoiceInput name="startDate" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} required />
          </InvoiceField>
          <InvoiceField label="End Date">
            <InvoiceInput name="endDate" type="date" min={startDate} defaultValue="2026-03-12" required />
          </InvoiceField>
          <InvoiceField label="Commercial Terms" className="sm:col-span-2">
            <InvoiceInput name="description" defaultValue="Annual Enterprise MSA with 15-day SLA" required />
          </InvoiceField>
          <label className="flex items-center gap-[5px] text-[10px] leading-[14px] text-muted sm:col-span-2">
            <input name="autoRenew" type="checkbox" defaultChecked className="h-[13px] w-[13px] accent-primary" />
            Auto-renew contract upon expiration
          </label>
        </form>

        <footer className="flex justify-end gap-[6px] border-t border-line px-[20px] py-[10px]">
          <button type="button" onClick={onClose} className="h-[32px] rounded-[7px] border border-line bg-white px-[12px] text-[10px] font-medium text-ink hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" form="organization-contract-form" className="h-[32px] rounded-[7px] bg-primary px-[12px] text-[10px] font-medium text-white hover:bg-blue-700">
            Save Contract
          </button>
        </footer>
      </section>
    </div>
  );
}

const subscriptionAddOns = [
  { name: "Additional Branch", price: 799, description: "Per branch / month" },
  { name: "Extra User Seat", price: 149, description: "Per user / month" },
  { name: "Advanced API Pack", price: 2499, description: "Monthly" },
  { name: "Premium Support", price: 4999, description: "Monthly" },
];

function CreateTenantSubscriptionModal({ onClose }) {
  const [monthlyPrice, setMonthlyPrice] = useState("4999");
  const [discount, setDiscount] = useState("0");
  const [startDate, setStartDate] = useState("2026-03-11");
  const [selectedAddOns, setSelectedAddOns] = useState(() => new Set());

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const toggleAddOn = (name) => {
    setSelectedAddOns((current) => {
      const next = new Set(current);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };
  const addOnTotal = subscriptionAddOns.reduce(
    (total, addOn) => total + (selectedAddOns.has(addOn.name) ? addOn.price : 0),
    0,
  );
  const subtotal = Math.max(0, Number(monthlyPrice) || 0) + addOnTotal;
  const discountRate = Math.min(100, Math.max(0, Number(discount) || 0)) / 100;
  const discountedSubtotal = subtotal * (1 - discountRate);
  const totalWithTax = discountedSubtotal * 1.18;
  const formatCurrency = (value) => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(value);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 px-4 py-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-tenant-subscription-title"
        className="flex max-h-[calc(100vh-32px)] w-full max-w-[960px] flex-col overflow-y-auto rounded-[12px] border border-line bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
      >
        <header className="flex items-center justify-between border-b border-line px-[20px] py-[14px]">
          <h2 id="create-tenant-subscription-title" className="text-[16px] font-semibold leading-[22px] text-ink">
            Create Tenant Subscription
          </h2>
          <button type="button" aria-label="Close subscription form" onClick={onClose} className="flex h-[32px] w-[32px] items-center justify-center rounded-[7px] border border-line text-muted hover:bg-slate-50">
            <X size={15} />
          </button>
        </header>

        <form
          id="create-tenant-subscription-form"
          onSubmit={(event) => {
            event.preventDefault();
            onClose();
          }}
          className="grid grid-cols-1 gap-x-[14px] gap-y-[10px] px-[20px] py-[14px] sm:grid-cols-2"
        >
          <InvoiceField label="Client">
            <InvoiceSelect name="client" defaultValue="Shree Darshan Jewellery">
              <option>Shree Darshan Jewellery</option>
              <option>Shree Ganesh Jewellers</option>
              <option>Kalyan Jewels Pvt Ltd</option>
              <option>Surya Bullion &amp; Jewellers</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Plan">
            <InvoiceSelect name="plan" defaultValue="Starter">
              <option>Starter</option>
              <option>Growth</option>
              <option>Enterprise</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Billing Cycle">
            <InvoiceSelect name="billingCycle" defaultValue="Monthly">
              <option>Monthly</option>
              <option>Quarterly</option>
              <option>Annually</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Monthly Price (₹)">
            <InvoiceInput name="monthlyPrice" type="number" min="0" step="0.01" value={monthlyPrice} onChange={(event) => setMonthlyPrice(event.target.value)} required />
          </InvoiceField>
          <InvoiceField label="Branches">
            <InvoiceInput name="branches" type="number" min="1" step="1" defaultValue="2" required />
          </InvoiceField>
          <InvoiceField label="Users">
            <InvoiceInput name="users" type="number" min="1" step="1" defaultValue="10" required />
          </InvoiceField>
          <InvoiceField label="Start Date">
            <InvoiceInput name="startDate" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} required />
          </InvoiceField>
          <InvoiceField label="Next Billing Date">
            <InvoiceInput name="nextBillingDate" type="date" min={startDate} defaultValue="2026-03-12" required />
          </InvoiceField>
          <InvoiceField label="Discount (%)">
            <InvoiceInput name="discount" type="number" min="0" max="100" step="0.01" value={discount} onChange={(event) => setDiscount(event.target.value)} />
          </InvoiceField>
          <InvoiceField label="Coupon">
            <InvoiceSelect name="coupon" defaultValue="No Coupon">
              <option>No Coupon</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Status">
            <InvoiceSelect name="status" defaultValue="Active">
              <option>Active</option>
              <option>Trial</option>
              <option>Paused</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Auto-Renew">
            <InvoiceSelect name="autoRenew" defaultValue="Enable">
              <option>Enable</option>
              <option>Disable</option>
            </InvoiceSelect>
          </InvoiceField>
        </form>

        <section aria-label="Optional add-ons" className="mx-[20px] mt-[2px]">
          <h3 className="mb-[8px] text-[12px] leading-[15px] text-ink">Optional Add-ons</h3>
          <div className="grid grid-cols-1 gap-[8px] sm:grid-cols-2">
            {subscriptionAddOns.map((addOn) => {
              const selected = selectedAddOns.has(addOn.name);
              return (
                <label
                  key={addOn.name}
                  className={`flex min-h-[54px] cursor-pointer items-center gap-[9px] rounded-[8px] border px-[10px] py-[8px] ${selected ? "border-blue-300 bg-blue-50/40" : "border-line bg-white"}`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => toggleAddOn(addOn.name)}
                    className="h-[14px] w-[14px] shrink-0 accent-primary"
                  />
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold leading-[14px] text-ink">{addOn.name}</span>
                    <span className="mt-[2px] block text-[9px] leading-[12px] text-muted">{formatCurrency(addOn.price)} · {addOn.description}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </section>

        <section aria-label="Estimated cycle invoice preview" className="mx-[20px] mt-[10px] rounded-[8px] border border-blue-100 bg-slate-50 px-[12px] py-[9px]">
          <h3 className="text-[9px] font-semibold leading-[12px] text-primary">ESTIMATED CYCLE INVOICE PREVIEW</h3>
          <p className="mt-[2px] text-[12px] font-semibold leading-[16px] text-ink">
            {formatCurrency(discountedSubtotal)}
            {" "}<span className="text-[9px] font-normal text-muted">({formatCurrency(totalWithTax)} incl. 18% GST)</span>
          </p>
        </section>

        <footer className="mt-[10px] flex justify-end gap-[7px] border-t border-line px-[20px] py-[10px]">
          <button type="button" onClick={onClose} className="h-[34px] rounded-[7px] border border-line bg-white px-[13px] text-[11px] font-medium text-ink hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" form="create-tenant-subscription-form" className="h-[34px] rounded-[7px] bg-primary px-[13px] text-[11px] font-medium text-white hover:bg-blue-700">
            Create Subscription
          </button>
        </footer>
      </section>
    </div>
  );
}

function ManualInvoiceModal({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 px-4 py-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="manual-invoice-title"
        className="flex max-h-[calc(100vh-32px)] w-full max-w-[640px] flex-col overflow-y-auto rounded-[12px] border border-line bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
      >
        <header className="flex items-center justify-between border-b border-line px-[20px] py-[17px]">
          <h2 id="manual-invoice-title" className="text-[16px] font-semibold leading-[22px] text-ink">Generate Manual Invoice</h2>
          <button type="button" aria-label="Close invoice form" onClick={onClose} className="flex h-[32px] w-[32px] items-center justify-center rounded-[7px] border border-line text-muted hover:bg-slate-50">
            <X size={15} />
          </button>
        </header>

        <form
          id="manual-invoice-form"
          onSubmit={(event) => {
            event.preventDefault();
            onClose();
          }}
          className="grid grid-cols-1 gap-x-[16px] gap-y-[16px] px-[20px] py-[17px] sm:grid-cols-2"
        >
          <InvoiceField label="Client">
            <InvoiceSelect defaultValue="Shree Darshan Jewellers">
              <option>Shree Darshan Jewellers</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Linked Subscription">
            <InvoiceSelect defaultValue="Standard Invoice">
              <option>Standard Invoice</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Line Item Description" className="sm:col-span-2">
            <InvoiceInput defaultValue="Jewelry ERP SaaS subscription" />
          </InvoiceField>
          <InvoiceField label="Quantity">
            <InvoiceInput type="number" min="1" defaultValue="1" />
          </InvoiceField>
          <InvoiceField label="Unit Price (₹)">
            <InvoiceInput type="number" min="0" defaultValue="9999" />
          </InvoiceField>
          <InvoiceField label="Discount (%)">
            <InvoiceInput type="number" min="0" max="100" defaultValue="0" />
          </InvoiceField>
          <InvoiceField label="GST Rate (%)">
            <InvoiceSelect defaultValue="Notify & Bill burst">
              <option>Notify &amp; Bill burst</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Place of Supply State">
            <InvoiceSelect defaultValue="Rajasthan">
              <option>Rajasthan</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Status">
            <InvoiceSelect defaultValue="Sent">
              <option>Sent</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Invoice Date">
            <InvoiceInput type="date" />
          </InvoiceField>
          <InvoiceField label="Due Date">
            <InvoiceInput type="date" defaultValue="2026-03-11" />
          </InvoiceField>
          <InvoiceField label="Notes" className="sm:col-span-2">
            <InvoiceInput placeholder="Optional invoice memo..." />
          </InvoiceField>
        </form>

        <footer className="flex justify-end gap-[8px] border-t border-line px-[20px] py-[15px]">
          <button type="button" onClick={onClose} className="h-[34px] rounded-[7px] border border-line bg-white px-[14px] text-[12px] font-medium text-ink hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" form="manual-invoice-form" className="h-[34px] rounded-[7px] bg-primary px-[14px] text-[12px] font-medium text-white hover:bg-blue-700">
            Generate &amp; View Invoice
          </button>
        </footer>
      </section>
    </div>
  );
}

function RecordPaymentModal({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 px-4 py-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="record-payment-title"
        className="flex max-h-[calc(100vh-32px)] w-full max-w-[640px] flex-col overflow-y-auto rounded-[12px] border border-line bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
      >
        <header className="flex items-center justify-between border-b border-line px-[20px] py-[17px]">
          <h2 id="record-payment-title" className="text-[16px] font-semibold leading-[22px] text-ink">Record Payment Against Invoice</h2>
          <button type="button" aria-label="Close payment form" onClick={onClose} className="flex h-[32px] w-[32px] items-center justify-center rounded-[7px] border border-line text-muted hover:bg-slate-50">
            <X size={15} />
          </button>
        </header>

        <form
          id="record-payment-form"
          onSubmit={(event) => {
            event.preventDefault();
            onClose();
          }}
          className="grid grid-cols-1 gap-x-[16px] gap-y-[16px] px-[20px] py-[17px] sm:grid-cols-2"
        >
          <InvoiceField label="Invoice">
            <InvoiceSelect defaultValue="Monthly">
              <option>Monthly</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Amount (₹)">
            <InvoiceInput type="number" min="0" step="0.01" defaultValue="11798.82" />
          </InvoiceField>
          <InvoiceField label="Payment Method">
            <InvoiceSelect defaultValue="UPI">
              <option>UPI</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Date">
            <InvoiceInput type="date" defaultValue="2026-03-11" />
          </InvoiceField>
          <InvoiceField label="Status">
            <InvoiceSelect defaultValue="Success">
              <option>Success</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Gateway / Bank Reference" className="sm:col-span-2">
            <InvoiceInput placeholder="e.g. UTR / Razorpay Ref" />
          </InvoiceField>
          <InvoiceField label="Notes" className="sm:col-span-2">
            <InvoiceInput />
          </InvoiceField>
        </form>

        <footer className="flex justify-end gap-[8px] border-t border-line px-[20px] py-[15px]">
          <button type="button" onClick={onClose} className="h-[34px] rounded-[7px] border border-line bg-white px-[14px] text-[12px] font-medium text-ink hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" form="record-payment-form" className="inline-flex h-[34px] items-center gap-[5px] rounded-[7px] bg-primary px-[14px] text-[12px] font-medium text-white hover:bg-blue-700">
            <CheckCircle2 size={13} />Save Payment
          </button>
        </footer>
      </section>
    </div>
  );
}

const saleModules = [
  { name: "Organization & Branch Management", price: "₹499.00", selected: true },
  { name: "Employee Directory & HR", price: "₹799.00", selected: true },
  { name: "Roles & Permissions", price: "₹999.00", selected: true },
  { name: "Approvals & Workflow", price: "₹1,499.00" },
  { name: "Document Management", price: "₹1,999.00" },
  { name: "Audit & Compliance", price: "₹2,499.00", selected: true },
  { name: "Jewellery Inventory", price: "₹2,999.00", selected: true },
  { name: "Product & SKU Master", price: "₹1,499.00" },
  { name: "Metal & Purity Master", price: "₹799.00", selected: true },
  { name: "Barcode & RFID", price: "₹999.00" },
  { name: "Stock Audit", price: "₹1,499.00", selected: true },
  { name: "Branch Transfers", price: "₹1,999.00" },
  { name: "Vault & Locker Management", price: "₹2,499.00" },
  { name: "Old Gold & Exchange", price: "₹2,999.00", selected: true },
  { name: "Diamond & Gemstone Management", price: "₹4,999.00" },
  { name: "Bullion Management", price: "₹799.00" },
  { name: "Sales & POS", price: "₹2,999.00", selected: true },
  { name: "Customer CRM & Loyalty", price: "₹1,499.00" },
];

function NewModuleSaleModal({ onClose }) {
  const [search, setSearch] = useState("");
  const [selectedModules, setSelectedModules] = useState(
    () => new Set(saleModules.filter((module) => module.selected).map((module) => module.name)),
  );

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const filteredModules = saleModules.filter((module) =>
    `${module.name} ${module.price}`.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleModule = (name) => {
    setSelectedModules((current) => {
      const next = new Set(current);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 px-4 py-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="module-sale-title"
        className="flex max-h-[calc(100vh-32px)] w-full max-w-[880px] flex-col overflow-y-auto rounded-[12px] border border-line bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
      >
        <header className="flex items-start justify-between gap-4 border-b border-line px-[20px] py-[20px]">
          <div className="min-w-0">
            <h2 id="module-sale-title" className="text-[16px] font-semibold leading-[22px] text-ink">New Module Sale / Quotation Configurator</h2>
            <p className="mt-[2px] text-[12px] leading-[17px] text-muted">Sell standalone modules, custom subscriptions, or published ERP bundles</p>
          </div>
          <button type="button" aria-label="Close module sale form" onClick={onClose} className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[7px] border border-line text-muted hover:bg-slate-50">
            <X size={14} />
          </button>
        </header>

        <form
          id="module-sale-form"
          onSubmit={(event) => {
            event.preventDefault();
            onClose();
          }}
          className="grid grid-cols-1 gap-x-[16px] gap-y-[10px] px-[20px] py-[14px] sm:grid-cols-2"
        >
          <InvoiceField label="Sale Mode">
            <InvoiceSelect defaultValue="Custom Subscription (Multi Module)">
              <option>Custom Subscription (Multi Module)</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Client / Subscription">
            <InvoiceSelect defaultValue="Shree Darshan Jewellers (SJB - 0043)">
              <option>Shree Darshan Jewellers (SJB - 0043)</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Billing Cycle">
            <InvoiceSelect defaultValue="Monthly">
              <option>Monthly</option>
            </InvoiceSelect>
          </InvoiceField>
          <InvoiceField label="Commercial Discount (%)">
            <InvoiceInput type="number" min="0" max="100" defaultValue="5" />
          </InvoiceField>
          <InvoiceField label="Quote Valid Until">
            <InvoiceInput type="date" defaultValue="2026-03-11" />
          </InvoiceField>
          <InvoiceField label="Proposal Notes">
            <InvoiceInput defaultValue="Configured commercial module proposal" />
          </InvoiceField>
        </form>

        <section aria-label="Select modules" className="mx-[20px] mt-[10px] rounded-[10px] border border-line p-[12px]">
          <div className="mb-[10px] flex flex-wrap items-center justify-between gap-[8px]">
            <h3 className="text-[12px] font-semibold text-ink">Select Modules (10)</h3>
            <label className="relative block w-full sm:w-[290px]">
              <span className="sr-only">Search SKU or module</span>
              <Search size={13} className="pointer-events-none absolute left-[9px] top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search SKU or module..."
                className="h-[32px] w-full rounded-[7px] border border-line bg-white pl-[28px] pr-[9px] text-[11px] text-ink outline-none focus:border-primary focus:ring-2 focus:ring-blue-100"
              />
            </label>
          </div>
          <div className="flex flex-wrap gap-[6px]">
            {filteredModules.map(({ name, price }) => {
              const selected = selectedModules.has(name);
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleModule(name)}
                  className={`rounded-full border px-[10px] py-[7px] text-[10px] leading-[14px] transition-colors ${selected ? "border-blue-300 bg-blue-50/40 text-primary" : "border-line bg-white text-ink hover:border-slate-300"}`}
                >
                  {name} - {price}
                </button>
              );
            })}
            {filteredModules.length === 0 && <p className="py-[8px] text-[11px] text-muted">No matching modules.</p>}
          </div>
        </section>

        <section aria-label="Quote totals" className="mx-[20px] mt-[10px] grid grid-cols-2 gap-[8px] rounded-[10px] bg-slate-50 px-[14px] py-[20px] sm:grid-cols-4">
          <div>
            <p className="text-[10px] text-muted">Monthly List</p>
            <p className="mt-[3px] text-[12px] font-semibold text-ink">₹15,090.00</p>
          </div>
          <div>
            <p className="text-[10px] text-muted">Net Monthly (5% off)</p>
            <p className="mt-[3px] text-[12px] font-semibold text-ink">₹14,335.50</p>
          </div>
          <div>
            <p className="text-[10px] text-muted">One-Time Setup</p>
            <p className="mt-[3px] text-[12px] font-semibold text-ink">₹4,500.00</p>
          </div>
          <div>
            <p className="text-[10px] text-muted">First Bill (Monthly)</p>
            <p className="mt-[3px] text-[12px] font-semibold text-primary">₹18,835.50</p>
          </div>
        </section>

        <footer className="mt-[10px] flex flex-wrap justify-end gap-[7px] border-t border-line px-[20px] py-[12px]">
          <button type="button" onClick={onClose} className="h-[34px] rounded-[7px] border border-line bg-white px-[13px] text-[11px] font-medium text-ink hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" form="module-sale-form" className="h-[34px] rounded-[7px] border border-line bg-white px-[13px] text-[11px] font-medium text-ink hover:bg-slate-50">
            Save Draft Quote
          </button>
          <button type="submit" form="module-sale-form" className="h-[34px] rounded-[7px] border border-line bg-white px-[13px] text-[11px] font-medium text-ink hover:bg-slate-50">
            Save &amp; Send Quote
          </button>
          <button type="submit" form="module-sale-form" className="inline-flex h-[34px] items-center gap-[5px] rounded-[7px] bg-primary px-[13px] text-[11px] font-medium text-white hover:bg-blue-700">
            <Rocket size={12} />Activate &amp; Create Invoice
          </button>
        </footer>
      </section>
    </div>
  );
}

export default function SubscriptionsBilling({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Plans & Pricing");
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [saleOpen, setSaleOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);
  const [contractOpen, setContractOpen] = useState(false);
  const [contractRecords, setContractRecords] = useState(contracts);
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} activePage="Subscriptions & Billing" onNavigate={onNavigate} />
      <div className="min-h-screen xl:ml-[250px]">
        <Topbar onMenu={() => setMenuOpen(true)} pageName="Subscriptions & Billing" />
        <main className="mx-auto max-w-[1740px] space-y-[14px] px-[14px] py-[30px] md:px-[16px]">
          <section className="flex flex-col justify-between gap-[10px] xl:flex-row xl:items-center">
            <div className="min-w-0">
              <h1 className="text-[24px] font-semibold leading-[32px] tracking-[-0.025em] text-ink">Subscriptions &amp; Billing Operations</h1>
              <p className="text-[12px] leading-[18px] text-muted">Multi-Client SaaS plans, 5S-SUPP marketplace, GST invoicing, receivables ledger &amp; cost guardrails.</p>
            </div>
            <div className="flex flex-wrap items-center gap-[7px]">
              <button type="button" onClick={() => setSaleOpen(true)} className="inline-flex h-[31px] items-center gap-[5px] rounded-[7px] border border-blue-100 bg-white px-[14px] text-[11px] font-medium text-primary hover:bg-blue-50"><Plus size={12} />New Sale</button>
              <button type="button" onClick={() => setInvoiceOpen(true)} className="inline-flex h-[31px] items-center gap-[5px] rounded-[7px] border border-line bg-white px-[14px] text-[11px] font-medium text-ink hover:bg-slate-50"><Plus size={12} />Create Invoice</button>
              <button type="button" onClick={() => setSubscriptionOpen(true)} className="inline-flex h-[31px] items-center gap-[5px] rounded-[7px] bg-primary px-[14px] text-[11px] font-medium text-white hover:bg-blue-700"><Plus size={12} />Add Subscription</button>
            </div>
          </section>

          <nav aria-label="Subscription billing sections" className="flex min-w-0 gap-[5px] overflow-x-auto border-b border-line pb-[7px] xl:justify-between">
            {billingTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                aria-current={activeTab === tab ? "page" : undefined}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 rounded-[7px] border px-[12px] py-[7px] text-[10px] font-medium ${activeTab === tab ? "border-primary bg-primary text-white" : "border-line bg-white text-ink hover:bg-slate-50"}`}
              >
                {tab}
              </button>
            ))}
          </nav>

          {activeTab === "Organizations" ? (
            <ClientFinancial360 contracts={contractRecords} onNewContract={() => setContractOpen(true)} />
          ) : activeTab === "Plans & Pricing" ? (
            <ModuleMarketplace onNewSale={() => setSaleOpen(true)} />
          ) : (
            <>
              <section aria-label="Billing overview metrics" className="grid min-w-0 grid-cols-1 gap-[8px] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
                <BillingMetric title="Monthly Recurring (MRR)" value="₹1,11,24,205" note="ARR ₹13,34,90,460" tone="green" icon={ArrowUpRight} />
                <BillingMetric title="Active / Trial Accounts" value="8" note="of 10 subscriptions" icon={CheckCircle2} />
                <BillingMetric title="Gross Invoiced" value="₹3,80,533.01" note="3 documents" icon={ReceiptText} />
                <BillingMetric title="Collected Cash" value="₹1,32,42,764" note="Settled receipts" tone="green" icon={Wallet} />
                <BillingMetric title="Open Receivables" value="₹2,48,085.37" note="1 overdue invoice" tone="red" icon={ArrowDownRight} />
              </section>

              <section className="grid min-w-0 grid-cols-1 gap-[10px] xl:grid-cols-[1.05fr_0.95fr]">
                <SubscriptionPlanPanel />
                <PriorityAlertsPanel onCollect={() => setPaymentOpen(true)} />
              </section>
            </>
          )}
        </main>
      </div>
      {saleOpen && <NewModuleSaleModal onClose={() => setSaleOpen(false)} />}
      {invoiceOpen && <ManualInvoiceModal onClose={() => setInvoiceOpen(false)} />}
      {paymentOpen && <RecordPaymentModal onClose={() => setPaymentOpen(false)} />}
      {subscriptionOpen && <CreateTenantSubscriptionModal onClose={() => setSubscriptionOpen(false)} />}
      {contractOpen && (
        <OrganizationContractModal
          onClose={() => setContractOpen(false)}
          onCreate={(contract) => {
            setContractRecords((current) => [contract, ...current]);
            setContractOpen(false);
          }}
        />
      )}
    </div>
  );
}
