import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Clock3,
  Download,
  Gem,
  LogIn,
  MapPin,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Sidebar, Topbar } from "./Dashboard.jsx";

const panel = "rounded-[13px] border border-line bg-white shadow-panel";

const stages = [
  { label: "All", count: 12, value: "All" },
  { label: "Active", count: 4, value: "Active" },
  { label: "Completed", count: 2, value: "Completed" },
  { label: "In Progress", count: 3, value: "In Progress" },
  { label: "Not Completed", count: 3, value: "Not Completed" },
];

const organizations = [
  {
    initials: "SD",
    name: "Shree Darshan Jewellers",
    id: "SDJ-001",
    workspace: "Shree Darshan Jewels Pvt Ltd · shridarshan.jewellerycloud.com",
    owner: "Darshan Mehta",
    city: "Mumbai, MH",
    scale: "18 branches · 248 users",
    adminSetup: 100,
    ownerSetup: 100,
    lastUpdated: "Live in Production · 28 Jan, 04:25 PM",
    plan: "Enterprise",
    status: "Active",
  },
  {
    initials: "SN",
    name: "Shree Nitha Jewellers",
    id: "SNJ-001",
    workspace: "Shree Nitha Jewellers · shreenitha.jewellerycloud.com",
    owner: "Nitha Krishnan",
    city: "Chennai, TN",
    scale: "12 branches · 160 users",
    adminSetup: 100,
    ownerSetup: 100,
    lastUpdated: "Live in Production · 28 Jan, 03:10 PM",
    plan: "Enterprise",
    status: "Active",
  },
  {
    initials: "RG",
    name: "Rajlaxmi Gold House",
    id: "RGH-003",
    workspace: "Rajlaxmi Gold House · rajlaxmigold.jewellerycloud.com",
    owner: "Vikramaditya Rao",
    city: "Bengaluru, KA",
    scale: "8 branches · 120 users",
    adminSetup: 100,
    ownerSetup: 100,
    lastUpdated: "Setup Verified · 27 Jan, 11:48 AM",
    plan: "Enterprise",
    status: "Completed",
  },
  {
    initials: "HG",
    name: "Heritage Gems",
    id: "HG-004",
    workspace: "Heritage Gems · heritagegems.jewellerycloud.com",
    owner: "Kabir Zaveri",
    city: "Mumbai, MH",
    scale: "6 branches · 90 users",
    adminSetup: 100,
    ownerSetup: 100,
    lastUpdated: "Live in Production · 27 Jan, 10:15 AM",
    plan: "Enterprise",
    status: "Active",
  },
  {
    initials: "SJ",
    name: "Shree Jewellers",
    id: "SJ-005",
    workspace: "Shree Jewellers · shreejewellers.jewellerycloud.com",
    owner: "Aarav Sharma",
    city: "Jaipur, RJ",
    scale: "5 branches · 60 users",
    adminSetup: 100,
    ownerSetup: 44,
    lastUpdated: "Owner Setup · Step 4 of 6",
    plan: "Business",
    status: "In Progress",
  },
  {
    initials: "KS",
    name: "Kundan Studio",
    id: "KS-006",
    workspace: "Kundan Studio · kundanstudio.jewellerycloud.com",
    owner: "Meena Kapoor",
    city: "Delhi, Delhi NCR",
    scale: "4 branches · 50 users",
    adminSetup: 100,
    ownerSetup: 34,
    lastUpdated: "Documents Pending · 26 Jan, 07:12 PM",
    plan: "Business",
    status: "In Progress",
  },
  {
    initials: "LJ",
    name: "Lalitha Jewellery",
    id: "LJ-007",
    workspace: "Lalitha Jewellery · lalithajewellery.jewellerycloud.com",
    owner: "Kiran Kumar",
    city: "Coimbatore, TN",
    scale: "3 branches · 40 users",
    adminSetup: 64,
    ownerSetup: 64,
    lastUpdated: "Admin Setup · Step 5 of 8",
    plan: "Enterprise",
    status: "In Progress",
  },
  {
    initials: "MJ",
    name: "Mangalam Jewels",
    id: "MJ-008",
    workspace: "Mangalam Jewels · mangalamjewels.jewellerycloud.com",
    owner: "Soumya Chatterjee",
    city: "Kolkata, WB",
    scale: "5 branches · 70 users",
    adminSetup: 100,
    ownerSetup: 100,
    lastUpdated: "Ready for Billing Activation",
    plan: "Business",
    status: "Completed",
  },
  {
    initials: "AD",
    name: "Aurelia Diamond Exports",
    id: "ADE-009",
    workspace: "Aurelia Diamond Exports · aureliadiamonds.jewellerycloud.com",
    owner: "Rohan Parekh",
    city: "Surat, GJ",
    scale: "3 branches · 40 users",
    adminSetup: 40,
    ownerSetup: 60,
    lastUpdated: "Pending Branch & KYC Details",
    plan: "Enterprise",
    status: "Not Completed",
  },
  {
    initials: "SA",
    name: "Silver Aura",
    id: "SA-010",
    workspace: "Silver Aura · silveraura.jewellerycloud.com",
    owner: "Ananya Reddy",
    city: "Hyderabad, TG",
    scale: "2 branches · 30 users",
    adminSetup: 100,
    ownerSetup: 100,
    lastUpdated: "Live in Production · 25 Jan, 09:20 AM",
    plan: "Starter",
    status: "Active",
  },
  {
    initials: "ZS",
    name: "Zaveri & Sons Boutique",
    id: "ZSB-011",
    workspace: "Zaveri & Sons Boutique · zaverisons.jewellerycloud.com",
    owner: "Prakash Zaveri",
    city: "Ahmedabad, GJ",
    scale: "2 branches · 25 users",
    adminSetup: 25,
    ownerSetup: 60,
    lastUpdated: "Admin Setup · Step 2 of 8",
    plan: "Starter",
    status: "Not Completed",
  },
  {
    initials: "NP",
    name: "Navratna Pearls & Jewels",
    id: "NPJ-012",
    workspace: "Navratna Pearls & Jewels · navratnapearls.jewellerycloud.com",
    owner: "Sandeep Kulkarni",
    city: "Pune, MH",
    scale: "3 branches · 40 users",
    adminSetup: 40,
    ownerSetup: 60,
    lastUpdated: "Pending Owner & KYC Documents",
    plan: "Business",
    status: "Not Completed",
  },
];

const summary = [
  { title: "Total Onboarded Orgs", value: "12", note: "Across Enterprise, Business & Starter plans", icon: Building2, tone: "blue" },
  { title: "Active & Completed", value: "4 Active · 2 Completed", note: "Organizations active or ready to go live", icon: Check, tone: "green" },
  { title: "In Progress", value: "3", note: "Setup and configuration underway", icon: Clock3, tone: "orange" },
  { title: "Not Completed", value: "3", note: "Organizations requiring follow-up", icon: CircleAlert, tone: "red" },
];

const organizationSetupSteps = [
  ["Business identity", "Register the legal and trading identity of this business."],
  ["Owner account", "Create the primary organization owner profile and login invitation."],
  ["Workspace & instance", "Set up the organization code, workspace address and tenant provisioning preferences."],
  ["Branding", "Personalize the organization workspace with its identity and brand assets."],
  ["Branch setup", "Add the physical jewellery stores that belong to this organization."],
  ["Departments & designations", "Set up the organization structure before adding staff."],
  ["Employee directory", "Add initial employees or import them later."],
  ["Roles & permissions", "Define who can access data and perform actions."],
  ["Modules & subscription", "Select the applications and license limits for this organization."],
  ["Review & create", "Review all details before creating the organization."],
];

const ownerSetupSteps = [
  ["Welcome & business profile", "Confirm the organization identity and business contact details."],
  ["Jewellery configuration", "Set metal types, purity standards and product categories."],
  ["Tax & invoice settings", "Configure GST, invoice numbering and document preferences."],
  ["Store operations", "Set payment modes, stock defaults and branch operating settings."],
  ["Opening inventory", "Choose how opening jewellery stock will be brought into the system."],
  ["Launch readiness", "Review operational setup and launch the organization workspace."],
];

const emptyOrganizationForm = {
  tradingName: "",
  legalName: "",
  entityType: "",
  businessCategory: "",
  website: "",
  email: "",
  phone: "",
  pan: "",
  gstin: "",
  address: "",
  pinCode: "",
  city: "",
  state: "",
  country: "",
};

const initialOwnerForm = {
  firstName: "Aarav",
  lastName: "Sharma",
  email: "aarav@shreejewellers.example",
  mobile: "+91 98765 43210",
  designation: "Business Owner",
  invitationMethod: "",
  preferredLanguage: "",
  requirePassword: false,
};

const initialWorkspaceForm = {
  organizationCode: "SHJ-001",
  workspaceSlug: "shree-jewellers",
  workspaceUrl: "shree-jewellers.jewellerycloud.com",
  hostingRegion: "India Mumbai",
  environment: "Sandbox / UAT",
  storageStrategy: "Shared - Database",
  storageAllocation: "5 GB",
  timezone: "Asia/Kolkata",
};

const initialBrandingForm = {
  logoReference: "shree-jewellers-mark.svg",
  brandTheme: "Navy Blue / White",
  primaryBrandColor: "",
  accentColor: "",
  welcomeMessage: "Welcome to Shree Jewellers",
};

const initialBranches = [
  {
    id: 1,
    name: "MI Road Flagship",
    code: "JPR-01",
    type: "Retail Store",
    phone: "+91 141 400 1000",
    manager: "Aarav Sharma",
    city: "Jaipur",
  },
  {
    id: 2,
    name: "Vaishali Nagar",
    code: "JPR-02",
    type: "Retail Store",
    phone: "+91 141 400 1002",
    manager: "Priya Verma",
    city: "Jaipur",
  },
];

const initialDepartmentsForm = {
  departmentNames: "Management",
  designationTitle: "Organization Owner",
};

const initialEmployees = [
  {
    id: 1,
    name: "Rohan Gupta",
    email: "priya@gmail.com",
    phone: "+91 9876543096",
    employeeId: "SHJ-EMP-002",
    designation: "Sale Executive",
    reportingManager: "Rohit Sharma",
    department: "Sales",
    branch: "MI Road Flagship",
  },
  {
    id: 2,
    name: "Rohan Gupta",
    email: "priya@gmail.com",
    phone: "+91 9876543096",
    employeeId: "SHJ-EMP-002",
    designation: "Sale Executive",
    reportingManager: "Rohit Sharma",
    department: "Sales",
    branch: "MI Road Flagship",
  },
];

const initialRoles = [
  {
    id: 1,
    title: "Organization Owner",
    roleName: "Organization Owner",
    modules: "All Modules",
    permissionLevel: "Full access",
  },
  {
    id: 2,
    title: "Branch Manager",
    roleName: "Branch Manager",
    modules: "Sales, Inventory",
    permissionLevel: "Edit, Approve",
  },
  {
    id: 3,
    title: "Sales Executive",
    roleName: "Accountant",
    modules: "Sales, Inventory",
    permissionLevel: "View",
  },
];

const organizationModules = [
  { id: "organization", title: "Organization & Branch Management", description: "Company structure, branches and business configuration" },
  { id: "employees", title: "Employee Directory & HR", description: "Employee records, attendance, and leave tools" },
  { id: "inventory", title: "Jewelry Inventory", description: "Products, metal purity, weights, tags and stock" },
  { id: "sales", title: "Sales & POS", description: "Billing, invoices, returns and payment collection" },
  { id: "purchases", title: "Purchase & Vendor Management", description: "Supplier master, purchase orders and goods receipt" },
  { id: "customers", title: "Customer CRM & Loyalty", description: "Customer profiles, loyalty and follow-ups" },
  { id: "finance", title: "Finance & Accounting", description: "Ledgers, cash, bank, GST and financial statements" },
  { id: "manufacturing", title: "Manufacturing & Job Work", description: "Production planning, material issue and job work" },
  { id: "dispatch", title: "Packaging & Dispatch", description: "Packing, courier booking and shipment tracking" },
  { id: "reports", title: "Reports & Business Intelligence", description: "Operational dashboards, reports and business insights" },
  { id: "approvals", title: "Approvals & Workflow", description: "Configurable approval matrix and task routing" },
  { id: "integrations", title: "Integrations & Notifications", description: "Email, SMS, WhatsApp and external service connections" },
];

const initialSelectedModules = ["organization", "employees", "inventory"];

function OrganizationSetupField({ id, label, value, onChange, type = "text", helper, className = "", dropdown = false }) {
  return (
    <label htmlFor={id} className={`block min-w-0 ${className}`}>
      <span className="mb-[5px] block text-[10px] font-medium text-ink">{label}</span>
      <span className="relative block">
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          className={`h-[32px] w-full rounded-[6px] border border-line bg-white px-[9px] text-[11px] text-ink outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100 ${dropdown ? "pr-[25px]" : ""}`}
        />
        {dropdown && <ChevronDown size={12} className="pointer-events-none absolute right-[8px] top-[10px] text-muted" />}
      </span>
      {helper && <span className="mt-[3px] block text-[9px] leading-[13px] text-muted">{helper}</span>}
    </label>
  );
}

function OrganizationVerificationField({ id, label, value, onChange, helper, onPreview, onVerify }) {
  return (
    <div className="min-w-0">
      <div className="mb-[5px] flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-[10px] font-medium text-ink">{label}</label>
        <button type="button" onClick={onPreview} className="text-[9px] font-medium text-primary hover:underline">Preview</button>
      </div>
      <div className="flex min-w-0 items-center gap-[5px]">
        <input
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          className="h-[32px] min-w-0 flex-1 rounded-[6px] border border-line bg-white px-[9px] text-[11px] text-ink outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
        />
        <button type="button" onClick={onVerify} className="h-[26px] shrink-0 rounded-[5px] bg-primary px-[10px] text-[9px] font-medium text-white hover:bg-blue-700">Verify</button>
      </div>
      {helper && <span className="mt-[3px] block text-[9px] leading-[13px] text-muted">{helper}</span>}
    </div>
  );
}

function SamplePanDocument() {
  return (
    <svg
      role="img"
      aria-label="Sample Indian PAN card marked not valid"
      viewBox="0 0 338 226"
      className="block h-auto w-full max-w-[338px]"
    >
      <defs>
        <linearGradient id="pan-card-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d7d4ee" />
          <stop offset="0.5" stopColor="#c5e1ef" />
          <stop offset="1" stopColor="#8dc7e2" />
        </linearGradient>
        <pattern id="pan-card-lines" width="17" height="17" patternUnits="userSpaceOnUse">
          <path d="M0 17 17 0M-5 5 5-5M12 22 22 12" stroke="#fff" strokeOpacity=".2" strokeWidth=".7" />
        </pattern>
        <linearGradient id="pan-photo-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5f7f8" />
          <stop offset="1" stopColor="#d5dde0" />
        </linearGradient>
      </defs>
      <rect x=".75" y=".75" width="336.5" height="224.5" rx="12" fill="#fff" />
      <rect x="1.5" y="1.5" width="335" height="223" rx="11" fill="url(#pan-card-bg)" stroke="#252525" strokeWidth="1.2" />
      <rect x="3" y="3" width="332" height="220" rx="10" fill="url(#pan-card-lines)" />
      <text x="12" y="28" fill="#292449" fontSize="18" fontWeight="800" letterSpacing=".4">INCOME TAX</text>
      <text x="200" y="28" fill="#292449" fontSize="17" fontWeight="800" letterSpacing=".3">DEPARTMENT</text>
      <text x="107" y="45" fill="#28334b" fontSize="9.5" fontWeight="700">GOVERNMENT OF INDIA</text>
      <text x="80" y="58" fill="#28334b" fontSize="8.5" fontWeight="700">PERMANENT ACCOUNT NUMBER CARD</text>
      <circle cx="169" cy="31" r="13" fill="#657f9d" fillOpacity=".42" />
      <path d="M169 19v24M157 31h24M160.5 22.5l17 17M177.5 22.5l-17 17" stroke="#3d5675" strokeOpacity=".55" strokeWidth="1" />
      <rect x="14" y="66" width="80" height="89" rx="3" fill="url(#pan-photo-bg)" stroke="#b3c1c7" />
      <ellipse cx="54" cy="92" rx="19" ry="22" fill="#85898b" />
      <path d="M23 148c2-24 13-38 31-38s29 14 31 38v5H23z" fill="#85898b" />
      <text x="105" y="75" fill="#202a34" fontSize="8.5">NAME</text>
      <text x="105" y="89" fill="#1e293b" fontSize="11" fontWeight="700">SAMPLE HOLDER</text>
      <text x="105" y="108" fill="#202a34" fontSize="8.5">FATHER'S NAME</text>
      <text x="105" y="122" fill="#1e293b" fontSize="10" fontWeight="700">XXXXX XXXXX</text>
      <text x="105" y="139" fill="#202a34" fontSize="8.5">DATE OF BIRTH  XX/XX/XXXX</text>
      <text x="105" y="158" fill="#1e293b" fontSize="12" fontWeight="700">PAN ABCXX1234X</text>
      <text x="105" y="183" fill="#202a34" fontSize="8.5">SIGNATURE</text>
      <text x="105" y="199" fill="#1e293b" fontSize="10" fontWeight="700">XXXXXX</text>
      <path d="M154 197c8-8 9 8 17-1 6-7 6 6 15-1" fill="none" stroke="#293447" strokeWidth="1" />
      <g transform="translate(257 77)" fill="#25495d">
        <rect width="47" height="47" fill="#f3f8f6" />
        <path d="M2 2h13v13H2zM5 5v7h7V5zM32 2h13v13H32zM35 5v7h7V5zM2 32h13v13H2zM5 35v7h7v-7zM19 3h4v4h-4zM23 9h4v7h-4zM17 16h6v4h-6zM25 19h4v5h-4zM18 25h4v4h-4zM25 28h7v4h-7zM19 34h5v4h-5zM28 37h4v6h-4zM36 20h5v4h-5zM39 27h6v4h-6zM34 33h4v5h-4zM22 42h4v3h-4z" />
      </g>
      <rect x="257" y="145" width="53" height="53" fill="#fff" />
      <g transform="translate(261 149)" fill="#273447">
        <path d="M0 0h14v14H0zM3 3v8h8V3zM36 0h14v14H36zM39 3v8h8V3zM0 36h14v14H0zM3 39v8h8v-8zM18 2h4v5h-4zM25 0h5v4h-5zM17 11h6v4h-6zM27 10h4v7h-4zM18 19h4v5h-4zM24 21h7v4h-7zM33 18h4v5h-4zM18 28h7v4h-7zM29 29h5v4h-5zM19 37h5v5h-5zM29 38h4v6h-4zM37 29h7v4h-7zM39 38h8v4h-8z" />
      </g>
      <rect x="314" y="181" width="13" height="28" rx="2" fill="#5893a4" fillOpacity=".7" />
      <text x="169" y="132" textAnchor="middle" fill="#cb6b59" fillOpacity=".85" fontSize="31" fontWeight="800" letterSpacing="1" transform="rotate(-27 169 132)">SAMPLE NOT VALID</text>
    </svg>
  );
}

function SampleGstinDocument() {
  return (
    <svg
      role="img"
      aria-label="Sample GST registration certificate marked not valid"
      viewBox="0 0 210 270"
      className="block h-full max-h-[242px] w-auto max-w-full"
    >
      <rect x="1" y="1" width="208" height="268" fill="#fff" stroke="#64748b" strokeWidth="1.2" />
      <text x="105" y="15" textAnchor="middle" fill="#1e293b" fontSize="7.2" fontWeight="700">GOODS AND SERVICES TAX</text>
      <text x="105" y="23" textAnchor="middle" fill="#334155" fontSize="6.1" fontWeight="700">REGISTRATION CERTIFICATE</text>
      <text x="105" y="32" textAnchor="middle" fill="#1e293b" fontSize="6.5" fontWeight="700">GSTIN: 27ABCBX1234X1ZX</text>

      <rect x="9" y="38" width="192" height="195" fill="#fff" stroke="#64748b" strokeWidth=".8" />
      <path d="M83 38v195M9 52h192M9 66h192M9 80h192M9 94h192M9 128h192M9 142h192M9 162h192M9 178h192M9 198h192M9 214h192" stroke="#94a3b8" strokeWidth=".6" />

      <text x="12" y="47" fill="#1e293b" fontSize="5.8" fontWeight="600">Legal Name</text>
      <text x="86" y="47" fill="#1e293b" fontSize="5.8">SAMPLE JEWELLERY BUSINESS</text>
      <text x="12" y="61" fill="#1e293b" fontSize="5.8" fontWeight="600">Trade Name</text>
      <text x="86" y="61" fill="#1e293b" fontSize="5.8">SAMPLE JEWELLERY</text>
      <text x="12" y="75" fill="#1e293b" fontSize="5.8" fontWeight="600">Registration Type</text>
      <text x="86" y="75" fill="#1e293b" fontSize="5.8">Regular</text>
      <text x="12" y="89" fill="#1e293b" fontSize="5.8" fontWeight="600">Date of Registration</text>
      <text x="86" y="89" fill="#1e293b" fontSize="5.8">01/01/2025</text>
      <text x="12" y="103" fill="#1e293b" fontSize="5.8" fontWeight="600">Address</text>
      <text x="86" y="103" fill="#1e293b" fontSize="5.2">Plot No 1, Main Market Road,</text>
      <text x="86" y="111" fill="#1e293b" fontSize="5.2">Karol Bagh, New Delhi, Delhi -</text>
      <text x="86" y="119" fill="#1e293b" fontSize="5.2">110005, India</text>
      <text x="12" y="137" fill="#1e293b" fontSize="5.8" fontWeight="600">Status</text>
      <text x="86" y="137" fill="#1e293b" fontSize="5.8">Active</text>
      <text x="12" y="151" fill="#1e293b" fontSize="5.8" fontWeight="600">Constitution of</text>
      <text x="12" y="158" fill="#1e293b" fontSize="5.8" fontWeight="600">Business</text>
      <text x="86" y="153" fill="#1e293b" fontSize="5.8">Private Limited Company</text>
      <text x="12" y="172" fill="#1e293b" fontSize="5.8" fontWeight="600">Ward/Circle/Zone</text>
      <text x="86" y="172" fill="#1e293b" fontSize="5.8">Ward 401, Central Delhi</text>
      <text x="12" y="190" fill="#1e293b" fontSize="5.5" fontWeight="600">Centre Jurisdiction</text>
      <text x="86" y="190" fill="#1e293b" fontSize="5.5">Range 1, Delhi North</text>
      <text x="12" y="207" fill="#1e293b" fontSize="5.8" fontWeight="600">State Jurisdiction</text>
      <text x="86" y="207" fill="#1e293b" fontSize="5.8">Delhi</text>
      <text x="12" y="226" fill="#1e293b" fontSize="5.8" fontWeight="600">Taxpayer Type</text>
      <text x="86" y="226" fill="#1e293b" fontSize="5.8">Regular</text>

      <text x="105" y="153" textAnchor="middle" fill="#64748b" fillOpacity=".7" fontSize="16" fontWeight="700" letterSpacing=".4" transform="rotate(-31 105 153)">SAMPLE NOT VALID</text>
    </svg>
  );
}

function DocumentVerificationDialog({ type, onClose }) {
  const isPan = type === "pan";
  const title = isPan ? "PAN verification" : "GSTIN verification";
  const description = isPan
    ? "Review the document linked to this PAN number."
    : "Review the document linked to this GSTIN.";
  const Document = isPan ? SamplePanDocument : SampleGstinDocument;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/20 p-[4px]">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="document-verification-title"
        className="flex h-[500px] max-h-[calc(100dvh-8px)] w-full max-w-[488px] shrink-0 flex-col gap-[14px] overflow-y-auto border-[3px] border-[#2F9AF0] bg-white p-[19px]"
      >
        <header className="flex min-h-[41px] shrink-0 items-start justify-between gap-3 border border-dotted border-[#338FE2] px-[1px] py-[1px]">
          <div className="min-w-0">
            <h2 id="document-verification-title" className="text-[18px] font-semibold leading-[22px] tracking-[-0.02em] text-[#1E293B]">{title}</h2>
            <p className="mt-[2px] text-[10px] leading-[13px] text-[#64748B]">{description}</p>
          </div>
          <button type="button" onClick={onClose} className="h-[25px] shrink-0 rounded-[4px] border border-[#E2E8F0] bg-white px-[11px] text-[10px] font-medium text-[#1E293B] hover:bg-slate-50">Close</button>
        </header>

        <div role="status" className="flex min-h-[53px] shrink-0 flex-col justify-center border border-dotted border-[#338FE2] bg-[#F0FDF4] px-[10px]">
          <p className="text-[11px] font-semibold leading-[15px] text-[#166534]">Verification successful</p>
          <p className="mt-[2px] text-[10px] leading-[13px] text-[#15803D]">Demo result — sample document shown below.</p>
        </div>

        <div className="flex min-h-[180px] flex-1 items-center justify-center border border-dotted border-[#338FE2] bg-[#F8FAFC] p-[10px]">
          <Document />
        </div>

        <p className="min-h-[16px] shrink-0 border border-dotted border-[#338FE2] text-[9px] leading-[14px] text-[#64748B]">
          SAMPLE DOCUMENT • For demonstration only. Not a valid document.
        </p>

        <footer className="flex min-h-[31px] shrink-0 items-center justify-end border border-dotted border-[#338FE2] px-[1px] py-[1px]">
          <button type="button" onClick={onClose} className="h-[27px] rounded-[4px] bg-[#2863E8] px-[17px] text-[10px] font-medium text-white hover:bg-blue-700">Done</button>
        </footer>
      </section>
    </div>
  );
}

function OwnerFirstLoginSetupPage({ onBack, onNavigate, onAdminSetup, onReset, profile }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [taxSettings, setTaxSettings] = useState({
    gstStatus: "GST registered",
    invoicePrefix: "SHJ",
    nextInvoiceNumber: "1",
    taxDisplayMethod: "Price inclusive of GST",
  });
  const [paymentModes, setPaymentModes] = useState(["Cash", "UPI", "Debit / Credit Card", "Bank Transfer"]);
  const [stockSetupMethod, setStockSetupMethod] = useState("Excel / CSV Import");
  const [stockEffectiveDate, setStockEffectiveDate] = useState("2026-03-11");
  const [inventoryMethod, setInventoryMethod] = useState("Excel / CSV import");
  const [launchConfirmed, setLaunchConfirmed] = useState(false);
  const taxStep = activeStep === 2;
  const storeStep = activeStep === 3;
  const inventoryStep = activeStep === 4;
  const launchStep = activeStep === 5;
  const resetOwnerSetup = () => {
    setActiveStep(0);
    setTaxSettings({
      gstStatus: "GST registered",
      invoicePrefix: "SHJ",
      nextInvoiceNumber: "1",
      taxDisplayMethod: "Price inclusive of GST",
    });
    setPaymentModes(["Cash", "UPI", "Debit / Credit Card", "Bank Transfer"]);
    setStockSetupMethod("Excel / CSV Import");
    setStockEffectiveDate("2026-03-11");
    setInventoryMethod("Excel / CSV import");
    setLaunchConfirmed(false);
    onReset();
  };

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-ink">
      <div className="xl:hidden">
        <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} activePage="Onboarding" onNavigate={onNavigate} />
      </div>
      <Topbar onMenu={() => setMenuOpen(true)} pageName="Onboarding / Onboarding Entries" />
      <main className="mx-auto max-w-[1740px] px-[12px] py-[14px] sm:px-[18px] xl:px-[28px]">
        <section className="flex flex-col justify-between gap-[12px] xl:flex-row xl:items-center">
          <div className="flex min-w-0 items-start gap-[9px]">
            <button type="button" aria-label="Back to onboarding entries" onClick={onBack} className="mt-[2px] flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full text-muted hover:bg-slate-100 hover:text-ink">
              <ArrowLeft size={15} />
            </button>
            <div className="min-w-0">
              <h1 className="text-[18px] font-semibold leading-[24px] tracking-[-0.02em] text-ink">Set up your business workspace</h1>
              <p className="mt-[2px] text-[11px] leading-[16px] text-muted">Configure your jewellery-specific metals, purities, GST rules, and opening inventory before launch.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-[6px] pl-[35px] xl:pl-0">
            <button type="button" onClick={onAdminSetup} className="inline-flex h-[30px] items-center rounded-[7px] border border-line bg-white px-[9px] text-[10px] font-medium text-muted hover:bg-slate-50">1. Admin Setup (10)</button>
            <span aria-current="step" className="inline-flex h-[30px] items-center rounded-[7px] border border-blue-100 bg-blue-50 px-[9px] text-[10px] font-medium text-primary">2. Owner First-Login (6)</span>
            <button type="button" className="inline-flex h-[30px] items-center gap-[5px] rounded-[7px] border border-blue-100 bg-blue-50 px-[9px] text-[10px] font-medium text-primary">
              <LogIn size={12} />Login Screen
            </button>
            <button type="button" onClick={resetOwnerSetup} className="inline-flex h-[30px] items-center gap-[5px] rounded-[7px] border border-line bg-white px-[9px] text-[10px] font-medium text-ink hover:bg-slate-50">
              <RotateCcw size={12} />Reset
            </button>
          </div>
        </section>

        <div className="mt-[13px] grid min-w-0 gap-[12px] md:grid-cols-[182px_minmax(0,1fr)]">
          <aside className={`${panel} flex min-w-0 flex-col p-[9px]`}>
            <h2 className="mb-[7px] px-[5px] text-[9px] font-semibold tracking-[0.04em] text-muted">OWNER SETUP JOURNEY</h2>
            <ol className="flex flex-1 flex-col justify-between">
              {ownerSetupSteps.map(([title, description], index) => {
                const active = index === activeStep;
                const completed = index < activeStep;
                return (
                  <li key={title} aria-current={active ? "step" : undefined} className={`min-w-0 rounded-[7px] ${active ? "bg-blue-50" : ""}`}>
                    {index === 0 || index === 2 || index === 3 || index === 4 || index === 5 ? (
                      <button type="button" onClick={() => setActiveStep(index)} className="flex w-full min-w-0 gap-[7px] px-[6px] py-[6px] text-left">
                        <span className={`mt-[1px] flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full border text-[8px] font-semibold ${completed ? "border-emerald-500 bg-emerald-500 text-white" : active ? "border-primary bg-primary text-white" : "border-slate-200 bg-white text-muted"}`}>{completed ? <Check size={10} /> : index + 1}</span>
                        <span className="min-w-0">
                          <span className={`block text-[10px] font-medium leading-[13px] ${active ? "text-primary" : "text-ink"}`}>{title}</span>
                          <span className="mt-[2px] block text-[8px] leading-[11px] text-muted">{description}</span>
                        </span>
                      </button>
                    ) : (
                      <div className="flex min-w-0 gap-[7px] px-[6px] py-[6px]">
                        <span className={`mt-[1px] flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full border text-[8px] font-semibold ${completed ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-200 bg-white text-muted"}`}>{completed ? <Check size={10} /> : index + 1}</span>
                        <span className="min-w-0">
                          <span className="block text-[10px] font-medium leading-[13px] text-ink">{title}</span>
                          <span className="mt-[2px] block text-[8px] leading-[11px] text-muted">{description}</span>
                        </span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </aside>

          <section className={`${panel} min-w-0 overflow-hidden`}>
            <div className="flex items-start justify-between gap-3 px-[14px] py-[11px]">
              <div>
                <h2 className={`${launchStep ? "text-[16px] leading-[20px]" : "text-[13px] leading-[17px]"} font-semibold text-ink`}>{launchStep ? "Launch readiness" : inventoryStep ? "Opening inventory" : storeStep ? "Store operations" : taxStep ? "Tax & invoice settings" : "Welcome & business profile"}</h2>
                <p className="mt-[2px] text-[10px] leading-[14px] text-muted">{launchStep ? "Review operational setup and launch the organization workspace." : inventoryStep ? "Choose how opening jewellery stock will be brought into the system." : storeStep ? "Set payment modes, stock defaults and branch operating settings." : taxStep ? "Configure GST, invoice numbering and document preferences." : "Confirm the organization identity and business contact details."}</p>
              </div>
              <span className="shrink-0 rounded-full border border-blue-100 bg-blue-50 px-[8px] py-[3px] text-[9px] font-medium text-primary">Step {activeStep + 1} of 6</span>
            </div>
            <div className="h-[3px] bg-slate-100"><div className={`h-full ${launchStep ? "w-full" : inventoryStep ? "w-5/6" : storeStep ? "w-2/3" : taxStep ? "w-1/2" : "w-[16.67%]"} bg-primary`} /></div>

            <form onSubmit={(event) => event.preventDefault()}>
              {launchStep ? (
                <div className="px-[14px] pb-[10px] pt-[23px] sm:px-[16px]">
                  <section aria-label="Setup summary" className="overflow-hidden rounded-[8px] border border-line bg-white">
                    {[
                      ["Organization", "Shree Jewellers"],
                      ["Workspace code", "JWL-145"],
                      ["Branches", "1"],
                      ["Employees", "0"],
                      ["Modules enabled", "12"],
                      ["Metals enabled", "Gold, Silver, Diamond, Platinum, Gemstones"],
                      ["Purities enabled", "24K, 22K, 18K, 14K, 925 Silver, 950 Platinum"],
                      ["Product categories", "Rings, Necklaces, Earrings, Bangles, Chains, Pendants, Coins & Bars"],
                      ["Payment modes", "Cash, UPI, Debit / Credit Card, Bank Transfer"],
                      ["Opening stock method", "Excel / CSV import"],
                    ].map(([label, value], index, rows) => (
                      <div key={label} className={`grid min-h-[27px] grid-cols-[18%_minmax(0,1fr)] items-center gap-[8px] px-[9px] py-[5px] text-[9px] leading-[12px] ${index < rows.length - 1 ? "border-b border-slate-100" : ""}`}>
                        <span className="text-muted">{label}</span>
                        <span className="min-w-0 break-words font-semibold text-ink">{value}</span>
                      </div>
                    ))}
                  </section>
                  <label className="mt-[9px] flex min-h-[42px] cursor-pointer items-center justify-between gap-3 rounded-[8px] border border-line bg-slate-50 px-[10px] py-[6px]">
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold leading-[13px] text-ink">I have reviewed the setup and am ready to launch</span>
                      <span className="mt-[1px] block text-[8px] leading-[11px] text-muted">Completes guided onboarding and opens your dashboard.</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={launchConfirmed}
                      onChange={(event) => setLaunchConfirmed(event.target.checked)}
                      className="h-[15px] w-[15px] shrink-0 rounded border-line accent-primary"
                    />
                  </label>
                </div>
              ) : inventoryStep ? (
                <div className="px-[8px] pb-[10px] pt-[10px] sm:px-[9px]">
                  <h3 className="mb-[8px] text-[8px] font-semibold tracking-[0.04em] text-muted">OPENING INVENTORY MIGRATION</h3>
                  <div className="grid min-w-0 grid-cols-1 gap-[6px] sm:grid-cols-2">
                    {[
                      ["Excel / CSV import", "Upload item codes, metal, purity, weights, stones, cost & branch."],
                      ["Enter stock manually", "Create products and opening quantities directly in inventory."],
                      ["Migrate existing system", "Use a structured migration template and reconciliation report."],
                      ["Start with empty inventory", "Add products and receive stock after launch."],
                    ].map(([method, description]) => {
                      const selected = inventoryMethod === method;
                      return (
                        <label key={method} className={`flex min-h-[45px] min-w-0 cursor-pointer items-center gap-[7px] rounded-[7px] border px-[8px] py-[5px] ${selected ? "border-blue-300 bg-blue-50" : "border-line bg-white"}`}>
                          <input
                            type="radio"
                            name="openingInventoryMethod"
                            value={method}
                            checked={selected}
                            onChange={() => setInventoryMethod(method)}
                            className="h-[13px] w-[13px] shrink-0 accent-primary"
                          />
                          <span className="min-w-0">
                            <span className="block text-[9px] font-semibold leading-[12px] text-ink">{method}</span>
                            <span className="mt-[1px] block text-[8px] leading-[10px] text-muted">{description}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ) : storeStep ? (
                <div className="px-[8px] pb-[10px] pt-[10px] sm:px-[9px]">
                  <h3 className="mb-[8px] text-[8px] font-semibold tracking-[0.04em] text-muted">STORE OPERATIONS DEFAULTS</h3>
                  <div className="grid min-w-0 grid-cols-1 gap-[6px] sm:grid-cols-2">
                    {[
                      ["Cash", "Allow at POS billing & receipts."],
                      ["UPI", "Allow at POS billing & receipts."],
                      ["Debit / Credit Card", "Allow at POS billing & receipts."],
                      ["Bank Transfer", "Allow at POS billing & receipts."],
                      ["Gift Card / Store Credit", "Allow at POS billing & receipts."],
                      ["Customer Advance", "Allow at POS billing & receipts."],
                    ].map(([mode, description]) => {
                      const selected = paymentModes.includes(mode);
                      return (
                        <label key={mode} className={`flex min-h-[45px] min-w-0 cursor-pointer items-center gap-[7px] rounded-[7px] border px-[8px] py-[5px] ${selected ? "border-blue-300 bg-blue-50" : "border-line bg-white"}`}>
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={() => setPaymentModes((current) => selected ? current.filter((item) => item !== mode) : [...current, mode])}
                            className="h-[13px] w-[13px] shrink-0 accent-primary"
                          />
                          <span className="min-w-0">
                            <span className="block text-[9px] font-semibold leading-[12px] text-ink">{mode}</span>
                            <span className="mt-[1px] block text-[8px] leading-[10px] text-muted">{description}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  <div className="mt-[10px] grid min-w-0 grid-cols-1 gap-[10px] sm:grid-cols-2">
                    <OrganizationSetupField
                      id="ownerStockSetupMethod"
                      label="Opening stock setup method"
                      value={stockSetupMethod}
                      onChange={(event) => setStockSetupMethod(event.target.value)}
                      dropdown
                    />
                    <OrganizationSetupField
                      id="ownerStockEffectiveDate"
                      label="Opening stock effective date"
                      type="date"
                      value={stockEffectiveDate}
                      onChange={(event) => setStockEffectiveDate(event.target.value)}
                    />
                  </div>
                </div>
              ) : taxStep ? (
                <div className="px-[14px] pb-[13px] pt-[11px] sm:px-[16px]">
                  <h3 className="mb-[10px] text-[9px] font-semibold tracking-[0.05em] text-muted">TAX AND INVOICE CONFIGURATION</h3>
                  <div className="grid min-w-0 grid-cols-1 gap-x-[10px] gap-y-[10px] sm:grid-cols-2">
                    <OrganizationSetupField
                      id="ownerGstStatus"
                      label="GST registration status *"
                      value={taxSettings.gstStatus}
                      onChange={(event) => setTaxSettings((current) => ({ ...current, gstStatus: event.target.value }))}
                      dropdown
                    />
                    <OrganizationSetupField
                      id="ownerInvoicePrefix"
                      label="Invoice prefix *"
                      value={taxSettings.invoicePrefix}
                      onChange={(event) => setTaxSettings((current) => ({ ...current, invoicePrefix: event.target.value }))}
                    />
                    <OrganizationSetupField
                      id="ownerNextInvoiceNumber"
                      label="Next invoice number *"
                      value={taxSettings.nextInvoiceNumber}
                      onChange={(event) => setTaxSettings((current) => ({ ...current, nextInvoiceNumber: event.target.value }))}
                    />
                    <OrganizationSetupField
                      id="ownerTaxDisplayMethod"
                      label="Tax display method *"
                      value={taxSettings.taxDisplayMethod}
                      onChange={(event) => setTaxSettings((current) => ({ ...current, taxDisplayMethod: event.target.value }))}
                      dropdown
                    />
                  </div>
                </div>
              ) : (
                <div className="px-[14px] pb-[13px] pt-[11px] sm:px-[16px]">
                  <h3 className="mb-[8px] text-[9px] font-semibold tracking-[0.05em] text-muted">CONFIRM BUSINESS PROFILE</h3>
                  <section aria-label="Business profile" className="rounded-[7px] border border-line bg-white px-[9px]">
                    {profile.map(([label, value], index) => (
                      <div key={label} className={`grid min-h-[25px] grid-cols-[34%_minmax(0,1fr)] items-center gap-[8px] py-[5px] text-[9px] leading-[12px] ${index < profile.length - 1 ? "border-b border-slate-100" : ""}`}>
                        <span className="text-muted">{label}</span>
                        <span className="min-w-0 break-words font-medium text-ink">{value}</span>
                      </div>
                    ))}
                  </section>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-[8px] border-t border-line px-[14px] py-[10px] sm:px-[16px]">
                <button type="button" className="inline-flex h-[30px] items-center gap-[5px] rounded-[6px] border border-line bg-white px-[10px] text-[10px] font-medium text-ink hover:bg-slate-50"><Save size={11} />Save draft</button>
                <div className="flex items-center gap-[6px]">
                  <button type="button" onClick={launchStep ? () => setActiveStep(4) : inventoryStep ? () => setActiveStep(3) : storeStep ? () => setActiveStep(2) : taxStep ? () => setActiveStep(0) : onAdminSetup} className="inline-flex h-[30px] items-center gap-[3px] rounded-[6px] border border-line bg-white px-[10px] text-[10px] font-medium text-ink hover:bg-slate-50"><ChevronLeft size={12} />Back</button>
                  <button type="button" onClick={inventoryStep ? () => setActiveStep(5) : taxStep ? () => setActiveStep(3) : storeStep ? () => setActiveStep(4) : undefined} className="inline-flex h-[30px] items-center gap-[5px] rounded-[6px] bg-primary px-[12px] text-[10px] font-medium text-white hover:bg-blue-700">{launchStep ? "Create organization" : "Continue"} <ArrowRight size={12} /></button>
                </div>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}

function OrganizationSetupPage({ onBack, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ownerFirstLogin, setOwnerFirstLogin] = useState(false);
  const [form, setForm] = useState(emptyOrganizationForm);
  const [ownerForm, setOwnerForm] = useState(initialOwnerForm);
  const [workspaceForm, setWorkspaceForm] = useState(initialWorkspaceForm);
  const [brandingForm, setBrandingForm] = useState(initialBrandingForm);
  const [branches, setBranches] = useState(initialBranches);
  const [departmentsForm, setDepartmentsForm] = useState(initialDepartmentsForm);
  const [employees, setEmployees] = useState(initialEmployees);
  const [roles, setRoles] = useState(initialRoles);
  const [requireMfa, setRequireMfa] = useState(false);
  const [selectedModules, setSelectedModules] = useState(initialSelectedModules);
  const [subscriptionPlan, setSubscriptionPlan] = useState("Business");
  const [billingCycle, setBillingCycle] = useState("Annual");
  const [includedUsers, setIncludedUsers] = useState("30");
  const [includedBranches, setIncludedBranches] = useState("5");
  const [reviewConfirmed, setReviewConfirmed] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [verificationType, setVerificationType] = useState(null);
  const ownerStep = activeStep === 1;
  const workspaceStep = activeStep === 2;
  const brandingStep = activeStep === 3;
  const branchStep = activeStep === 4;
  const departmentsStep = activeStep === 5;
  const employeeStep = activeStep === 6;
  const rolesStep = activeStep === 7;
  const modulesStep = activeStep === 8;
  const reviewStep = activeStep === 9;
  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };
  const updateOwnerField = (event) => {
    const { name, type, value, checked } = event.target;
    setOwnerForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };
  const updateWorkspaceField = (event) => {
    const { name, value } = event.target;
    setWorkspaceForm((current) => ({ ...current, [name]: value }));
  };
  const updateBrandingField = (event) => {
    const { name, value } = event.target;
    setBrandingForm((current) => ({ ...current, [name]: value }));
  };
  const updateBranchField = (id, field, value) => {
    setBranches((current) => current.map((branch) => branch.id === id ? { ...branch, [field]: value } : branch));
  };
  const updateDepartmentsField = (event) => {
    const { name, value } = event.target;
    setDepartmentsForm((current) => ({ ...current, [name]: value }));
  };
  const updateEmployeeField = (id, field, value) => {
    setEmployees((current) => current.map((employee) => employee.id === id ? { ...employee, [field]: value } : employee));
  };
  const updateRoleField = (id, field, value) => {
    setRoles((current) => current.map((role) => role.id === id ? { ...role, [field]: value } : role));
  };
  const addBranch = () => {
    setBranches((current) => {
      const id = current.reduce((highest, branch) => Math.max(highest, branch.id), 0) + 1;
      return [...current, { id, name: "", code: "", type: "", phone: "", manager: "", city: "" }];
    });
  };
  const addEmployee = () => {
    setEmployees((current) => {
      const id = current.reduce((highest, employee) => Math.max(highest, employee.id), 0) + 1;
      return [...current, { id, name: "", email: "", phone: "", employeeId: "", designation: "", reportingManager: "", department: "", branch: "" }];
    });
  };
  const addRole = () => {
    setRoles((current) => {
      const id = current.reduce((highest, role) => Math.max(highest, role.id), 0) + 1;
      return [...current, { id, title: `Role ${id}`, roleName: "", modules: "", permissionLevel: "" }];
    });
  };
  const resetForm = () => {
    setForm({ ...emptyOrganizationForm });
    setOwnerForm({ ...initialOwnerForm });
    setWorkspaceForm({ ...initialWorkspaceForm });
    setBrandingForm({ ...initialBrandingForm });
    setBranches(initialBranches.map((branch) => ({ ...branch })));
    setDepartmentsForm({ ...initialDepartmentsForm });
    setEmployees(initialEmployees.map((employee) => ({ ...employee })));
    setRoles(initialRoles.map((role) => ({ ...role })));
    setRequireMfa(false);
    setSelectedModules([...initialSelectedModules]);
    setSubscriptionPlan("Business");
    setBillingCycle("Annual");
    setIncludedUsers("30");
    setIncludedBranches("5");
    setReviewConfirmed(false);
  };
  const primaryPreviewColor = /^#[0-9a-f]{6}$/i.test(brandingForm.primaryBrandColor) ? brandingForm.primaryBrandColor : "#2863e8";
  const accentPreviewColor = /^#[0-9a-f]{6}$/i.test(brandingForm.accentColor) ? brandingForm.accentColor : "#0f172a";
  const ownerChanged = ownerForm.firstName !== initialOwnerForm.firstName
    || ownerForm.lastName !== initialOwnerForm.lastName
    || ownerForm.email !== initialOwnerForm.email;
  const reviewRows = [
    ["Organization", form.tradingName || "Shree Jewellers"],
    ["Legal entity", form.legalName || "Shree Jewellers Private Limited"],
    ["Business type", form.businessCategory || "Jewellery Retail - Premium Lifestyle Company"],
    ["GSTIN", form.gstin || "08AABCS1234F1Z5"],
    ["Owner", ownerChanged ? `${ownerForm.firstName} ${ownerForm.lastName} (${ownerForm.email})` : "Ajay Sharma (ajay@shreejewellers.example)"],
    ["Workspace code", workspaceForm.organizationCode || "SHJ-001"],
    ["Workspace URL", workspaceForm.workspaceUrl || "shree-jewellers.jewellerycloud.com"],
    ["Hosting region", workspaceForm.hostingRegion === "India Mumbai" ? "India - Mumbai" : workspaceForm.hostingRegion || "India - Mumbai"],
    ["Branches", String(branches.length)],
    ["Employees", String(employees.length)],
    ["Enabled modules", String(selectedModules.length)],
    ["Subscription", `${subscriptionPlan} - ${billingCycle}`],
  ];
  const ownerName = [ownerForm.firstName, ownerForm.lastName].filter(Boolean).join(" ");
  const businessAddress = [form.address, form.city, form.state, form.pinCode, form.country].filter(Boolean).join(", ");
  const ownerBusinessProfile = [
    ["Organization", form.tradingName],
    ["Legal name", form.legalName],
    ["Business email", form.email],
    ["GSTIN", form.gstin],
    ["Address", businessAddress],
    ["Primary owner", [ownerName, ownerForm.email].filter(Boolean).join(" · ")],
  ];

  if (ownerFirstLogin) {
    return (
      <OwnerFirstLoginSetupPage
        onBack={onBack}
        onNavigate={onNavigate}
        onAdminSetup={() => setOwnerFirstLogin(false)}
        onReset={resetForm}
        profile={ownerBusinessProfile}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-ink">
      <div className="xl:hidden">
        <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} activePage="Onboarding" onNavigate={onNavigate} />
      </div>
      <Topbar onMenu={() => setMenuOpen(true)} pageName="Onboarding / Onboarding Entries" />
      <main className="mx-auto max-w-[1740px] px-[12px] py-[14px] sm:px-[18px] xl:px-[28px]">
        <section className="flex flex-col justify-between gap-[12px] xl:flex-row xl:items-center">
          <div className="flex min-w-0 items-start gap-[9px]">
            <button type="button" aria-label="Back to onboarding entries" onClick={onBack} className="mt-[2px] flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full text-muted hover:bg-slate-100 hover:text-ink">
              <ArrowLeft size={15} />
            </button>
            <div className="min-w-0">
              <h1 className="text-[18px] font-semibold leading-[24px] tracking-[-0.02em] text-ink">Create a jewellery organization</h1>
              <p className="mt-[2px] text-[11px] leading-[16px] text-muted">Set up an isolated, secure workspace for a jewellery business across 10 guided steps.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-[6px] pl-[35px] xl:pl-0">
            <span aria-current="step" className="inline-flex h-[30px] items-center rounded-[7px] border border-blue-100 bg-blue-50 px-[9px] text-[10px] font-medium text-primary">1. Admin Setup (10)</span>
            <button type="button" onClick={() => setOwnerFirstLogin(true)} className="inline-flex h-[30px] items-center rounded-[7px] border border-line bg-white px-[9px] text-[10px] font-medium text-muted hover:bg-slate-50">2. Owner First-Login (6)</button>
            <button type="button" className="inline-flex h-[30px] items-center gap-[5px] rounded-[7px] border border-blue-100 bg-blue-50 px-[9px] text-[10px] font-medium text-primary">
              <LogIn size={12} />Login Screen
            </button>
            <button type="button" onClick={resetForm} className="inline-flex h-[30px] items-center gap-[5px] rounded-[7px] border border-line bg-white px-[9px] text-[10px] font-medium text-ink hover:bg-slate-50">
              <RotateCcw size={12} />Reset
            </button>
          </div>
        </section>

        <div className="mt-[13px] grid min-w-0 gap-[12px] lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
          <aside className={`${panel} flex min-w-0 flex-col p-[9px]`}>
            <h2 className="mb-[7px] px-[5px] text-[9px] font-semibold tracking-[0.04em] text-muted">ORGANIZATION SETUP JOURNEY</h2>
            <ol className="flex flex-1 flex-col justify-between">
              {organizationSetupSteps.map(([title, description], index) => {
                const active = index === activeStep;
                const completed = index < activeStep;
                return (
                  <li key={title} aria-current={active ? "step" : undefined} className={`flex min-w-0 gap-[7px] rounded-[7px] px-[6px] py-[6px] ${active ? "bg-blue-50" : ""}`}>
                    <span className={`mt-[1px] flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full border text-[8px] font-semibold ${completed ? "border-emerald-500 bg-emerald-500 text-white" : active ? "border-primary bg-primary text-white" : "border-slate-200 bg-white text-muted"}`}>{completed ? <Check size={10} /> : index + 1}</span>
                    <span className="min-w-0">
                      <span className={`block text-[10px] font-medium leading-[13px] ${active ? "text-primary" : "text-ink"}`}>{title}</span>
                      <span className="mt-[2px] block text-[8px] leading-[11px] text-muted">{description}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </aside>

          <section className={`${panel} min-w-0 overflow-hidden`}>
            <div className="flex items-start justify-between gap-3 px-[14px] py-[11px]">
              <div>
                <h2 className="text-[13px] font-semibold leading-[17px] text-ink">{ownerStep ? "Owner account" : workspaceStep ? "Workspace & instance" : brandingStep ? "Branding" : branchStep ? "Branch setup" : departmentsStep ? "Departments & designation" : employeeStep ? "Employee directory" : rolesStep ? "Role & Permission" : modulesStep ? "Modules & subscription" : reviewStep ? "Review & create" : "Business identity"}</h2>
                <p className="mt-[2px] text-[10px] leading-[14px] text-muted">{ownerStep ? "Create the primary organization owner profile and login invitation." : workspaceStep ? "Set up the organization code, workspace address and tenant provisioning preferences." : brandingStep ? "Personalize the organization workspace with its identity and brand assets." : branchStep ? "Add the physical jewellery stores that belong to this organization." : departmentsStep ? "Set up the organization structure before adding staff." : employeeStep ? "Add initial employees or import them later." : rolesStep ? "Define who can access data and perform sensitive actions." : modulesStep ? "Select the applications and license limits for this organization." : reviewStep ? "Verify all details before provisioning the organization." : "Register the legal and trading identity of this jewellery business."}</p>
              </div>
              <div className="flex shrink-0 items-center gap-[6px]">
                {employeeStep && <button type="button" className="inline-flex h-[25px] items-center gap-[4px] rounded-[5px] border border-blue-100 bg-white px-[8px] text-[8px] font-medium text-primary"><Upload size={10} />Import CSV</button>}
                <span className="rounded-full border border-blue-100 bg-blue-50 px-[8px] py-[3px] text-[9px] font-medium text-primary">Step {activeStep + 1} of 10</span>
              </div>
            </div>
            <div className="h-[3px] bg-slate-100"><div className={`h-full ${activeStep === 0 ? "w-[10%]" : ownerStep ? "w-[20%]" : workspaceStep ? "w-[30%]" : brandingStep ? "w-[40%]" : branchStep ? "w-[50%]" : departmentsStep ? "w-[60%]" : employeeStep ? "w-[70%]" : rolesStep ? "w-[80%]" : modulesStep ? "w-[90%]" : "w-full"} bg-primary`} /></div>

            <form onSubmit={(event) => event.preventDefault()}>
              {ownerStep ? (
                <div className="px-[14px] pb-[13px] pt-[11px] sm:px-[16px]">
                  <h3 className="mb-[10px] text-[9px] font-semibold tracking-[0.05em] text-muted">PRIMARY ACCOUNT HOLDER</h3>
                  <div className="mb-[10px] rounded-[7px] border border-line bg-slate-50 px-[10px] py-[9px] text-[10px] leading-[14px] text-muted">
                    <span className="font-semibold text-ink">Owner account:</span> This person receives organization-owner privileges and the first-login activation link.
                  </div>
                  <div className="grid min-w-0 grid-cols-1 gap-x-[14px] gap-y-[10px] md:grid-cols-2">
                    <OrganizationSetupField id="firstName" label="First name*" value={ownerForm.firstName} onChange={updateOwnerField} />
                    <OrganizationSetupField id="lastName" label="Last name*" value={ownerForm.lastName} onChange={updateOwnerField} />
                    <OrganizationSetupField id="ownerEmail" label="Owner email address*" value={ownerForm.email} onChange={(event) => setOwnerForm((current) => ({ ...current, email: event.target.value }))} type="email" />
                    <OrganizationSetupField id="ownerMobile" label="Mobile number*" value={ownerForm.mobile} onChange={(event) => setOwnerForm((current) => ({ ...current, mobile: event.target.value }))} type="tel" />
                    <OrganizationSetupField id="designation" label="Designation*" value={ownerForm.designation} onChange={(event) => setOwnerForm((current) => ({ ...current, designation: event.target.value }))} />
                    <OrganizationSetupField id="invitationMethod" label="Invitation method*" value={ownerForm.invitationMethod} onChange={(event) => setOwnerForm((current) => ({ ...current, invitationMethod: event.target.value }))} dropdown />
                    <OrganizationSetupField id="preferredLanguage" label="Preferred language*" value={ownerForm.preferredLanguage} onChange={(event) => setOwnerForm((current) => ({ ...current, preferredLanguage: event.target.value }))} dropdown />
                  </div>
                  <label className="mt-[12px] flex min-h-[48px] items-center justify-between gap-3 rounded-[7px] border border-line bg-slate-50 px-[10px] py-[7px]">
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold leading-[14px] text-ink">Require owner to set password on first login</span>
                      <span className="mt-[1px] block text-[9px] leading-[12px] text-muted">Sends a time-limited activation link instead of assigning a static password.</span>
                    </span>
                    <input type="checkbox" name="requirePassword" checked={ownerForm.requirePassword} onChange={updateOwnerField} className="h-[14px] w-[14px] shrink-0 accent-blue-600" />
                  </label>
                </div>
              ) : workspaceStep ? (
                <div className="px-[14px] pb-[13px] pt-[11px] sm:px-[16px]">
                  <h3 className="mb-[10px] text-[9px] font-semibold tracking-[0.05em] text-muted">WORKSPACE IDENTITY</h3>
                  <div className="grid min-w-0 grid-cols-1 gap-x-[14px] gap-y-[10px] md:grid-cols-2">
                    <OrganizationSetupField id="organizationCode" label="Organization code*" value={workspaceForm.organizationCode} onChange={updateWorkspaceField} />
                    <OrganizationSetupField id="workspaceSlug" label="Workspace slug*" value={workspaceForm.workspaceSlug} onChange={updateWorkspaceField} />
                    <OrganizationSetupField id="workspaceUrl" label="Workspace URL*" value={workspaceForm.workspaceUrl} onChange={updateWorkspaceField} className="md:col-span-2" />
                    <OrganizationSetupField id="hostingRegion" label="Data hosting region*" value={workspaceForm.hostingRegion} onChange={updateWorkspaceField} dropdown />
                    <OrganizationSetupField id="environment" label="Environment*" value={workspaceForm.environment} onChange={updateWorkspaceField} dropdown />
                    <OrganizationSetupField id="storageStrategy" label="Client storage strategy*" value={workspaceForm.storageStrategy} onChange={updateWorkspaceField} dropdown />
                    <OrganizationSetupField id="storageAllocation" label="Initial storage allocation*" value={workspaceForm.storageAllocation} onChange={updateWorkspaceField} dropdown />
                    <OrganizationSetupField id="timezone" label="Default timezone*" value={workspaceForm.timezone} onChange={updateWorkspaceField} dropdown />
                  </div>
                </div>
              ) : brandingStep ? (
                <div className="px-[14px] pb-[13px] pt-[11px] sm:px-[16px]">
                  <h3 className="mb-[10px] text-[9px] font-semibold tracking-[0.05em] text-muted">WORKSPACE APPEARANCE</h3>
                  <div className="grid min-w-0 grid-cols-1 gap-x-[14px] gap-y-[10px] md:grid-cols-2">
                    <OrganizationSetupField id="logoReference" label="Logo file / reference" value={brandingForm.logoReference} onChange={updateBrandingField} className="md:col-span-2" />
                    <OrganizationSetupField id="brandTheme" label="Brand theme*" value={brandingForm.brandTheme} onChange={updateBrandingField} dropdown />
                    <OrganizationSetupField id="primaryBrandColor" label="Primary brand color*" value={brandingForm.primaryBrandColor} onChange={updateBrandingField} />
                    <OrganizationSetupField id="accentColor" label="Accent color*" value={brandingForm.accentColor} onChange={updateBrandingField} />
                    <OrganizationSetupField id="welcomeMessage" label="Login welcome message" value={brandingForm.welcomeMessage} onChange={updateBrandingField} className="md:col-span-2" />
                  </div>
                  <div className="mt-[12px]">
                    <div className="mb-[6px] flex items-center justify-between gap-2">
                      <h4 className="text-[9px] font-semibold text-ink">Brand sign-in preview</h4>
                      <span className="rounded-full border border-blue-100 bg-blue-50 px-[7px] py-[2px] text-[8px] font-medium text-primary">Live preview</span>
                    </div>
                    <div className="overflow-hidden rounded-[7px] border border-line bg-slate-50">
                      <div className="flex min-h-[48px] items-center gap-[8px] px-[11px] text-white" style={{ backgroundColor: primaryPreviewColor }}>
                        <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[5px] border border-white/40 bg-white/10">
                          <Gem size={12} strokeWidth={1.6} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[9px] font-semibold leading-[13px]">Shree Jewellers</span>
                          <span className="block text-[7px] leading-[10px] text-white/75">shree-jewellers.jewellerycloud.com</span>
                        </span>
                      </div>
                      <div className="px-[11px] py-[10px]">
                        <p className="text-[10px] font-semibold leading-[14px] text-ink">{brandingForm.welcomeMessage}</p>
                        <p className="mt-[2px] text-[8px] leading-[12px] text-muted">Your jewellery business, organized in one workspace.</p>
                        <button type="button" className="mt-[8px] h-[24px] rounded-[5px] px-[9px] text-[8px] font-medium text-white" style={{ backgroundColor: accentPreviewColor }}>Sign in to workspace</button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : branchStep ? (
                <div className="px-[14px] pb-[13px] pt-[11px] sm:px-[16px]">
                  <h3 className="mb-[8px] text-[9px] font-semibold tracking-[0.05em] text-muted">PHYSICAL STORE LOCATIONS</h3>
                  <p className="mb-[10px] rounded-[6px] border border-blue-100 bg-blue-50 px-[9px] py-[7px] text-[9px] leading-[13px] text-muted">
                    Each branch maintains independent stock locations, POS counters, invoice series, and branch managers.
                  </p>
                  <div className="space-y-[9px]">
                    {branches.map((branch, index) => (
                      <section key={branch.id} className="rounded-[7px] border border-line bg-white p-[9px]">
                        <div className="mb-[7px] flex items-center justify-between gap-2">
                          <h4 className="text-[10px] font-semibold text-ink">Branch {index + 1}</h4>
                          <button
                            type="button"
                            aria-label={`Remove Branch ${index + 1}`}
                            onClick={() => setBranches((current) => current.filter((item) => item.id !== branch.id))}
                            className="inline-flex items-center gap-[4px] text-[8px] font-medium text-red-500 hover:text-red-700"
                          >
                            <Trash2 size={10} />Remove
                          </button>
                        </div>
                        <div className="grid min-w-0 grid-cols-1 gap-x-[10px] gap-y-[8px] sm:grid-cols-2 lg:grid-cols-3">
                          <OrganizationSetupField id={`branchName-${branch.id}`} label="Branch name*" value={branch.name} onChange={(event) => updateBranchField(branch.id, "name", event.target.value)} />
                          <OrganizationSetupField id={`branchCode-${branch.id}`} label="Branch code*" value={branch.code} onChange={(event) => updateBranchField(branch.id, "code", event.target.value)} />
                          <OrganizationSetupField id={`branchType-${branch.id}`} label="Branch type" value={branch.type} onChange={(event) => updateBranchField(branch.id, "type", event.target.value)} dropdown />
                          <OrganizationSetupField id={`branchPhone-${branch.id}`} label="Phone" value={branch.phone} onChange={(event) => updateBranchField(branch.id, "phone", event.target.value)} type="tel" />
                          <OrganizationSetupField id={`branchManager-${branch.id}`} label="Branch manager" value={branch.manager} onChange={(event) => updateBranchField(branch.id, "manager", event.target.value)} />
                          <OrganizationSetupField id={`branchCity-${branch.id}`} label="City" value={branch.city} onChange={(event) => updateBranchField(branch.id, "city", event.target.value)} />
                        </div>
                      </section>
                    ))}
                  </div>
                  <button type="button" onClick={addBranch} className="mt-[8px] inline-flex h-[25px] items-center gap-[4px] rounded-[5px] border border-line bg-white px-[8px] text-[8px] font-medium text-ink hover:bg-slate-50">
                    <Plus size={10} />Add another branch
                  </button>
                </div>
              ) : departmentsStep ? (
                <div className="px-[14px] pb-[13px] pt-[11px] sm:px-[16px]">
                  <h3 className="mb-[8px] text-[9px] font-semibold tracking-[0.05em] text-muted">DEPARTMENTS &amp; DESIGNATIONS</h3>
                  <p className="mb-[10px] rounded-[6px] border border-blue-100 bg-blue-50 px-[9px] py-[7px] text-[9px] leading-[13px] text-muted">
                    Group employees and configure reporting hierarchy using comma-separated values.
                  </p>
                  <div className="grid min-w-0 grid-cols-1 gap-x-[14px] gap-y-[10px] md:grid-cols-2">
                    <OrganizationSetupField id="departmentNames" label="Department names*" value={departmentsForm.departmentNames} onChange={updateDepartmentsField} dropdown />
                    <OrganizationSetupField id="designationTitle" label="Designation / job title*" value={departmentsForm.designationTitle} onChange={updateDepartmentsField} />
                  </div>
                </div>
              ) : employeeStep ? (
                <div className="px-[14px] pb-[13px] pt-[11px] sm:px-[16px]">
                  <h3 className="mb-[8px] text-[9px] font-semibold tracking-[0.05em] text-muted">INITIAL EMPLOYEE DIRECTORY</h3>
                  <p className="mb-[10px] rounded-[6px] border border-blue-100 bg-blue-50 px-[9px] py-[7px] text-[9px] leading-[13px] text-muted">
                    Add initial staff accounts now or invite employees after workspace activation.
                  </p>
                  <div className="space-y-[9px]">
                    {employees.map((employee) => (
                      <section key={employee.id} className="rounded-[7px] border border-line bg-white p-[9px]">
                        <div className="mb-[7px] flex items-center justify-between gap-2">
                          <h4 className="text-[10px] font-semibold text-ink">Employee 1</h4>
                          <button
                            type="button"
                            aria-label="Remove employee"
                            onClick={() => setEmployees((current) => current.filter((item) => item.id !== employee.id))}
                            className="inline-flex items-center gap-[4px] text-[8px] font-medium text-red-500 hover:text-red-700"
                          >
                            <Trash2 size={10} />Remove
                          </button>
                        </div>
                        <div className="grid min-w-0 grid-cols-1 gap-x-[10px] gap-y-[8px] sm:grid-cols-2 lg:grid-cols-3">
                          <OrganizationSetupField id={`employeeName-${employee.id}`} label="Employee name*" value={employee.name} onChange={(event) => updateEmployeeField(employee.id, "name", event.target.value)} />
                          <OrganizationSetupField id={`employeeEmail-${employee.id}`} label="Email" value={employee.email} onChange={(event) => updateEmployeeField(employee.id, "email", event.target.value)} type="email" />
                          <OrganizationSetupField id={`employeePhone-${employee.id}`} label="Phone Number" value={employee.phone} onChange={(event) => updateEmployeeField(employee.id, "phone", event.target.value)} type="tel" />
                          <OrganizationSetupField id={`employeeId-${employee.id}`} label="Employee ID*" value={employee.employeeId} onChange={(event) => updateEmployeeField(employee.id, "employeeId", event.target.value)} />
                          <OrganizationSetupField id={`employeeDesignation-${employee.id}`} label="Designation" value={employee.designation} onChange={(event) => updateEmployeeField(employee.id, "designation", event.target.value)} dropdown />
                          <OrganizationSetupField id={`employeeManager-${employee.id}`} label="Reporting Manager" value={employee.reportingManager} onChange={(event) => updateEmployeeField(employee.id, "reportingManager", event.target.value)} />
                          <OrganizationSetupField id={`employeeDepartment-${employee.id}`} label="Department" value={employee.department} onChange={(event) => updateEmployeeField(employee.id, "department", event.target.value)} dropdown />
                          <OrganizationSetupField id={`employeeBranch-${employee.id}`} label="Branch" value={employee.branch} onChange={(event) => updateEmployeeField(employee.id, "branch", event.target.value)} dropdown />
                        </div>
                      </section>
                    ))}
                  </div>
                  <button type="button" onClick={addEmployee} className="mt-[8px] inline-flex h-[25px] items-center gap-[4px] rounded-[5px] border border-line bg-white px-[8px] text-[8px] font-medium text-ink hover:bg-slate-50">
                    <Plus size={10} />Add another branch
                  </button>
                  <label className="mt-[10px] flex min-h-[48px] items-center justify-between gap-3 rounded-[7px] border border-line bg-slate-50 px-[10px] py-[7px]">
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold leading-[14px] text-ink">Require owner to set password on first login</span>
                      <span className="mt-[1px] block text-[9px] leading-[12px] text-muted">Sends a time-limited activation link instead of assigning a static password.</span>
                    </span>
                    <input type="checkbox" name="requirePassword" checked={ownerForm.requirePassword} onChange={updateOwnerField} className="h-[14px] w-[14px] shrink-0 accent-blue-600" />
                  </label>
                </div>
              ) : rolesStep ? (
                <div className="px-[14px] pb-[13px] pt-[11px] sm:px-[16px]">
                  <h3 className="mb-[8px] text-[9px] font-semibold tracking-[0.05em] text-muted">ACCESS CONTROL TEMPLATES</h3>
                  <p className="mb-[10px] rounded-[6px] border border-blue-100 bg-blue-50 px-[9px] py-[7px] text-[9px] leading-[13px] text-muted">
                    Principle of least privilege: Tenant-wide and branch-level permissions are enforced by the authorization layer.
                  </p>
                  <div className="space-y-[9px]">
                    {roles.map((role) => (
                      <section key={role.id} className="rounded-[7px] border border-line bg-white p-[9px]">
                        <div className="mb-[7px] flex items-center justify-between gap-2">
                          <h4 className="text-[10px] font-semibold text-ink">{role.title}</h4>
                          <button
                            type="button"
                            aria-label={`Remove ${role.title}`}
                            onClick={() => setRoles((current) => current.filter((item) => item.id !== role.id))}
                            className="inline-flex items-center gap-[4px] text-[8px] font-medium text-red-500 hover:text-red-700"
                          >
                            <Trash2 size={10} />Remove
                          </button>
                        </div>
                        <div className="grid min-w-0 grid-cols-1 gap-x-[10px] gap-y-[8px] sm:grid-cols-2 lg:grid-cols-3">
                          <OrganizationSetupField id={`roleName-${role.id}`} label="Role name*" value={role.roleName} onChange={(event) => updateRoleField(role.id, "roleName", event.target.value)} />
                          <OrganizationSetupField id={`roleModules-${role.id}`} label="Modules" value={role.modules} onChange={(event) => updateRoleField(role.id, "modules", event.target.value)} dropdown />
                          <OrganizationSetupField id={`rolePermission-${role.id}`} label="Permission level" value={role.permissionLevel} onChange={(event) => updateRoleField(role.id, "permissionLevel", event.target.value)} dropdown />
                        </div>
                      </section>
                    ))}
                  </div>
                  <button type="button" onClick={addRole} className="mt-[8px] inline-flex h-[25px] items-center gap-[4px] rounded-[5px] border border-line bg-white px-[8px] text-[8px] font-medium text-ink hover:bg-slate-50">
                    <Plus size={10} />Add another branch
                  </button>
                  <label className="mt-[10px] flex min-h-[48px] items-center justify-between gap-3 rounded-[7px] border border-line bg-slate-50 px-[10px] py-[7px]">
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold leading-[14px] text-ink">Require multi-factor authentication for owner and admins</span>
                      <span className="mt-[1px] block text-[9px] leading-[12px] text-muted">Strongly recommended for users with billing and organization controls.</span>
                    </span>
                    <input type="checkbox" checked={requireMfa} onChange={(event) => setRequireMfa(event.target.checked)} className="h-[14px] w-[14px] shrink-0 accent-blue-600" />
                  </label>
                </div>
              ) : modulesStep ? (
                <div className="px-[14px] pb-[11px] pt-[10px] sm:px-[16px]">
                  <h3 className="mb-[7px] text-[9px] font-semibold tracking-[0.05em] text-muted">ENABLE PRODUCT MODULES</h3>
                  <div className="grid min-w-0 grid-cols-1 gap-[6px] sm:grid-cols-2">
                    {organizationModules.map((module) => {
                      const checked = selectedModules.includes(module.id);
                      return (
                        <label
                          key={module.id}
                          className={`flex min-w-0 cursor-pointer items-start gap-[7px] rounded-[6px] border px-[8px] py-[6px] ${checked ? "border-blue-200 bg-blue-50" : "border-line bg-white"}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(event) => setSelectedModules((current) => event.target.checked ? [...current, module.id] : current.filter((id) => id !== module.id))}
                            className="mt-[1px] h-[11px] w-[11px] shrink-0 accent-blue-600"
                          />
                          <span className="min-w-0">
                            <span className="block text-[8px] font-semibold leading-[11px] text-ink">{module.title}</span>
                            <span className="mt-[1px] block text-[7px] leading-[10px] text-muted">{module.description}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  <h3 className="mb-[6px] mt-[10px] text-[9px] font-semibold tracking-[0.05em] text-muted">SUBSCRIPTION &amp; LICENSE LIMITS</h3>
                  <div className="grid min-w-0 grid-cols-1 gap-x-[10px] gap-y-[7px] sm:grid-cols-2">
                    <OrganizationSetupField id="subscriptionPlan" label="Subscription plan *" value={subscriptionPlan} onChange={(event) => setSubscriptionPlan(event.target.value)} dropdown />
                    <OrganizationSetupField id="billingCycle" label="Billing cycle *" value={billingCycle} onChange={(event) => setBillingCycle(event.target.value)} dropdown />
                    <OrganizationSetupField id="includedUsers" label="Included users *" value={includedUsers} onChange={(event) => setIncludedUsers(event.target.value)} dropdown />
                    <OrganizationSetupField id="includedBranches" label="Included branches *" value={includedBranches} onChange={(event) => setIncludedBranches(event.target.value)} dropdown />
                  </div>
                </div>
              ) : reviewStep ? (
                <div className="px-[14px] pb-[11px] pt-[10px] sm:px-[16px]">
                  <p className="mb-[9px] rounded-[6px] border border-blue-100 bg-blue-50 px-[9px] py-[7px] text-[9px] leading-[13px] text-ink">
                    <span className="font-semibold">Final check:</span> Review all organization details before provisioning the tenant record.
                  </p>
                  <section aria-label="Organization details" className="rounded-[7px] border border-line bg-white px-[9px]">
                    {reviewRows.map(([label, value], index) => (
                      <div key={label} className={`grid min-w-0 grid-cols-[34%_minmax(0,1fr)] gap-[8px] py-[5px] text-[9px] leading-[12px] ${index < reviewRows.length - 1 ? "border-b border-slate-100" : ""}`}>
                        <span className="text-muted">{label}</span>
                        <span className="min-w-0 break-words font-medium text-ink">{value}</span>
                      </div>
                    ))}
                  </section>
                  <label className="mt-[9px] flex min-h-[45px] items-center justify-between gap-3 rounded-[7px] border border-line bg-slate-50 px-[10px] py-[7px]">
                    <span className="min-w-0">
                      <span className="block text-[10px] font-semibold leading-[14px] text-ink">I confirm that the organization details are accurate</span>
                      <span className="mt-[1px] block text-[9px] leading-[12px] text-muted">Proceeding will create the tenant and initialize the organization workspace.</span>
                    </span>
                    <input type="checkbox" checked={reviewConfirmed} onChange={(event) => setReviewConfirmed(event.target.checked)} className="h-[14px] w-[14px] shrink-0 accent-blue-600" />
                  </label>
                </div>
              ) : (
                <div className="px-[14px] pb-[13px] pt-[11px] sm:px-[16px]">
                  <h3 className="mb-[10px] text-[9px] font-semibold tracking-[0.05em] text-muted">BUSINESS INFORMATION</h3>
                  <div className="grid min-w-0 grid-cols-1 gap-x-[14px] gap-y-[10px] md:grid-cols-2">
                    <OrganizationSetupField id="tradingName" label="Trading / brand name*" value={form.tradingName} onChange={updateField} helper="Appears in the workspace and customer invoices." />
                    <OrganizationSetupField id="legalName" label="Registered legal name*" value={form.legalName} onChange={updateField} />
                    <OrganizationSetupField id="entityType" label="Legal entity type*" value={form.entityType} onChange={updateField} dropdown />
                    <OrganizationSetupField id="businessCategory" label="Business category*" value={form.businessCategory} onChange={updateField} dropdown />
                    <OrganizationSetupField id="website" label="Website" value={form.website} onChange={updateField} />
                    <OrganizationSetupField id="email" label="Business email*" type="email" value={form.email} onChange={updateField} />
                    <OrganizationSetupField id="phone" label="Business phone*" type="tel" value={form.phone} onChange={updateField} className="md:col-span-2" />
                    <OrganizationVerificationField
                      id="pan"
                      label="PAN Number*"
                      value={form.pan}
                      onChange={updateField}
                      onPreview={() => setVerificationType("pan")}
                      onVerify={() => setVerificationType("pan")}
                    />
                    <OrganizationVerificationField
                      id="gstin"
                      label="GSTIN"
                      value={form.gstin}
                      onChange={updateField}
                      helper="15-character GST registration number."
                      onPreview={() => setVerificationType("gstin")}
                      onVerify={() => setVerificationType("gstin")}
                    />
                    <OrganizationSetupField id="address" label="Registered address*" value={form.address} onChange={updateField} className="md:col-span-2" />
                    <OrganizationSetupField id="pinCode" label="PIN code*" value={form.pinCode} onChange={updateField} />
                    <OrganizationSetupField id="city" label="City*" value={form.city} onChange={updateField} />
                    <OrganizationSetupField id="state" label="State*" value={form.state} onChange={updateField} dropdown />
                    <OrganizationSetupField id="country" label="Country*" value={form.country} onChange={updateField} dropdown />
                  </div>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-[8px] border-t border-line px-[14px] py-[10px] sm:px-[16px]">
                <button type="button" className="inline-flex h-[30px] items-center gap-[5px] rounded-[6px] border border-line bg-white px-[10px] text-[10px] font-medium text-ink hover:bg-slate-50"><Save size={11} />Save draft</button>
                <div className="flex items-center gap-[6px]">
                  <button type="button" onClick={activeStep === 0 ? onBack : () => setActiveStep((current) => current - 1)} className="inline-flex h-[30px] items-center gap-[3px] rounded-[6px] border border-line bg-white px-[10px] text-[10px] font-medium text-ink hover:bg-slate-50"><ChevronLeft size={12} />Back</button>
                  {reviewStep ? (
                    <button type="button" className="inline-flex h-[30px] items-center gap-[5px] rounded-[6px] bg-primary px-[12px] text-[10px] font-medium text-white hover:bg-blue-700">Create organization</button>
                  ) : (
                    <button type="button" onClick={activeStep < 9 ? () => setActiveStep((current) => current + 1) : undefined} className="inline-flex h-[30px] items-center gap-[5px] rounded-[6px] bg-primary px-[12px] text-[10px] font-medium text-white hover:bg-blue-700">Continue <ArrowRight size={12} /></button>
                  )}
                </div>
              </div>
            </form>
          </section>
        </div>
      </main>
      {verificationType && <DocumentVerificationDialog type={verificationType} onClose={() => setVerificationType(null)} />}
    </div>
  );
}

function SummaryCard({ item }) {
  const Icon = item.icon;
  const iconTone = {
    blue: "bg-blue-50 text-primary",
    green: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-500",
    red: "bg-red-50 text-red-500",
  };

  return (
    <article className={`${panel} flex min-h-[116px] min-w-0 flex-col px-[13px] py-[11px]`}>
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-[12px] leading-[16px] text-muted">{item.title}</h2>
        <span className={`flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-[7px] ${iconTone[item.tone]}`}>
          <Icon size={14} />
        </span>
      </div>
      <p className={`mt-[7px] font-semibold leading-[25px] tracking-[-0.03em] text-ink ${item.title === "Active & Completed" ? "text-[13px]" : "text-[20px]"}`}>{item.value}</p>
      <p className="mt-auto pt-[4px] text-[10px] leading-[14px] text-muted">{item.note}</p>
    </article>
  );
}

function OrganizationTable({ onViewDetails }) {
  const [activeStage, setActiveStage] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("All");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(12);

  const filteredOrganizations = useMemo(() => organizations.filter((organization) => {
    const matchesStage = activeStage === "All" || organization.status === activeStage;
    const matchesPlan = selectedPlan === "All" || organization.plan === selectedPlan;
    const searchText = `${organization.name} ${organization.id} ${organization.owner} ${organization.city} ${organization.workspace} ${organization.plan}`.toLowerCase();
    return matchesStage && matchesPlan && searchText.includes(query.toLowerCase());
  }), [activeStage, query, selectedPlan]);
  const pageCount = Math.max(1, Math.ceil(filteredOrganizations.length / rowsPerPage));
  const pageOrganizations = filteredOrganizations.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const firstRow = filteredOrganizations.length === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const lastRow = Math.min(page * rowsPerPage, filteredOrganizations.length);

  return (
    <section className={`${panel} min-w-0 overflow-hidden`}>
      <div className="flex flex-col gap-[8px] border-b border-line px-[12px] py-[8px] xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 gap-[4px] overflow-x-auto">
          {stages.map((stage) => (
            <button
              key={stage.value}
              type="button"
              aria-pressed={activeStage === stage.value}
              onClick={() => { setActiveStage(stage.value); setPage(1); }}
              className={`flex shrink-0 items-center gap-[6px] rounded-t-[7px] border-b-2 px-[9px] py-[8px] text-[10px] font-medium transition-colors ${
                activeStage === stage.value
                  ? "border-primary bg-blue-50 text-primary"
                  : "border-transparent text-muted hover:bg-slate-50 hover:text-ink"
              }`}
            >
              {stage.value === "Active" && <span className="h-[6px] w-[6px] rounded-full bg-emerald-500" />}
              {stage.value === "Completed" && <span className="h-[6px] w-[6px] rounded-full bg-blue-600" />}
              {stage.value === "In Progress" && <span className="h-[6px] w-[6px] rounded-full bg-amber-500" />}
              {stage.value === "Not Completed" && <span className="h-[6px] w-[6px] rounded-full bg-red-500" />}
              {stage.label}
              <span className="rounded-full bg-slate-100 px-[5px] py-[1px] text-[9px] text-muted">{stage.count}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-[6px]">
          <label className="flex h-[30px] min-w-[190px] flex-1 items-center gap-[6px] rounded-[7px] border border-line bg-slate-50 px-[8px] text-muted sm:min-w-[250px] xl:flex-none">
            <Search size={12} />
            <input
              value={query}
              onChange={(event) => { setQuery(event.target.value); setPage(1); }}
              placeholder="Search Clients by name, ID, owner, city, domain..."
              className="w-full bg-transparent text-[9px] text-ink outline-none placeholder:text-muted"
            />
            {query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); setPage(1); }}><X size={11} /></button>}
          </label>
          <label className="relative flex h-[30px] items-center gap-[5px] rounded-[7px] border border-line bg-white px-[8px] text-[9px] text-muted">
            <select
              aria-label="Filter by plan"
              value={selectedPlan}
              onChange={(event) => { setSelectedPlan(event.target.value); setPage(1); }}
              className="appearance-none bg-transparent pr-[14px] text-[9px] text-ink outline-none"
            >
              {["All", "Enterprise", "Business", "Starter"].map((plan) => <option key={plan} value={plan}>{plan === "All" ? "Plans: All" : plan}</option>)}
            </select>
            <ChevronDown size={11} className="pointer-events-none absolute right-[7px] text-muted" />
          </label>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1240px] border-collapse text-left text-[9px]">
          <thead className="bg-slate-50 text-muted">
            <tr>
              {["#", "Organization & Workspace", "Primary Owner", "Location & GSTIN", "Plan & Scale", "Admin Setup", "Owner Setup", "Status Tag", "Last Updated", "Actions"].map((heading) => (
                <th key={heading} className="whitespace-nowrap border-b border-line px-[8px] py-[8px] font-semibold">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageOrganizations.map((organization, index) => (
              <tr key={organization.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70">
                <td className="px-[8px] py-[8px] text-muted">{firstRow + index}</td>
                <td className="min-w-[190px] px-[8px] py-[8px]">
                  <div className="flex items-start gap-[9px]">
                    <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[6px] bg-blue-50 text-[8px] font-semibold text-primary">{organization.initials}</span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-[6px]">
                        <b className="text-[9px] font-semibold text-ink">{organization.name}</b>
                        <span className="rounded-[5px] bg-slate-100 px-[4px] py-[1px] text-[7px] font-medium text-muted">{organization.id}</span>
                      </span>
                      <span className="mt-[2px] block max-w-[190px] truncate text-[7px] text-muted">{organization.workspace}</span>
                    </span>
                  </div>
                </td>
                <td className="min-w-[110px] px-[8px] py-[8px]">
                  <b className="block text-[8px] font-medium text-ink">{organization.owner}</b>
                  <span className="mt-[2px] block text-[7px] text-muted">Primary contact</span>
                </td>
                <td className="min-w-[110px] px-[8px] py-[8px]">
                  <span className="flex items-center gap-[3px] text-[8px] text-ink"><MapPin size={9} className="text-muted" />{organization.city}</span>
                  <span className="mt-[2px] block text-[7px] text-muted">{organization.status === "Not Completed" ? "GSTIN pending" : "GSTIN verified"}</span>
                </td>
                <td className="whitespace-nowrap px-[8px] py-[8px]">
                  <span className="rounded-full border border-blue-100 bg-blue-50 px-[6px] py-[3px] text-[8px] font-medium text-primary">{organization.plan}</span>
                  <span className="mt-[3px] block text-[7px] text-muted">{organization.scale}</span>
                </td>
                {[["Admin", organization.adminSetup], ["Owner", organization.ownerSetup]].map(([label, value]) => (
                  <td key={label} className="min-w-[96px] px-[8px] py-[8px]">
                    <div className="flex justify-between gap-2 text-[7px] text-muted"><span>{label}</span><b className="text-ink">{value}%</b></div>
                    <div className="mt-[3px] h-[4px] overflow-hidden rounded-full bg-slate-100">
                      <span className={`block h-full rounded-full ${value >= 80 ? "bg-emerald-500" : value >= 50 ? "bg-blue-500" : "bg-orange-500"}`} style={{ width: `${value}%` }} />
                    </div>
                  </td>
                ))}
                <td className="whitespace-nowrap px-[8px] py-[8px]">
                  <span className={`rounded-full border px-[6px] py-[3px] text-[7px] font-medium ${
                    organization.status === "Active" ? "border-emerald-200 bg-emerald-50 text-emerald-600"
                      : organization.status === "Completed" ? "border-blue-200 bg-blue-50 text-blue-600"
                        : organization.status === "In Progress" ? "border-orange-200 bg-orange-50 text-orange-600"
                          : "border-red-200 bg-red-50 text-red-500"
                  }`}>
                    {organization.status}
                  </span>
                </td>
                <td className="max-w-[150px] px-[8px] py-[8px]">
                  <span className="block truncate text-[8px] font-medium text-ink">{organization.lastUpdated.split(" · ")[0]}</span>
                  {organization.lastUpdated.includes(" · ") && <span className="mt-[2px] block text-[7px] text-muted">{organization.lastUpdated.split(" · ")[1]}</span>}
                </td>
                <td className="whitespace-nowrap px-[8px] py-[8px]">
                  {organization.status === "Active" || organization.status === "Completed" ? (
                    <button
                      type="button"
                      onClick={() => onViewDetails?.(organization)}
                      className="inline-flex items-center gap-[3px] rounded-[5px] border border-blue-100 bg-blue-50 px-[6px] py-[4px] text-[7px] font-medium text-primary hover:bg-blue-100"
                    >
                      Open Details <ArrowRight size={9} />
                    </button>
                  ) : (
                    <button type="button" className="inline-flex items-center gap-[3px] rounded-[5px] bg-primary px-[6px] py-[4px] text-[7px] font-medium text-white hover:bg-blue-700">
                      Resume Setup <ArrowRight size={9} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {pageOrganizations.length === 0 && (
              <tr>
                <td colSpan="10" className="px-4 py-10 text-center text-[11px] text-muted">No organizations match this filter.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-[8px] border-t border-line px-[12px] py-[9px] text-[9px] text-muted">
        <span>Showing {firstRow}–{lastRow} of {filteredOrganizations.length} organizations</span>
        <div className="flex items-center gap-[4px]">
          <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="flex h-[25px] w-[25px] items-center justify-center rounded-[5px] border border-line text-muted disabled:opacity-40"><ChevronLeft size={13} /></button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
            <button key={pageNumber} type="button" aria-label={`Page ${pageNumber}`} aria-current={page === pageNumber ? "page" : undefined} onClick={() => setPage(pageNumber)} className={`h-[25px] min-w-[25px] rounded-[5px] border px-[6px] ${page === pageNumber ? "border-primary bg-primary text-white" : "border-line bg-white text-muted"}`}>{pageNumber}</button>
          ))}
          <button type="button" aria-label="Next page" disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))} className="flex h-[25px] w-[25px] items-center justify-center rounded-[5px] border border-line text-muted disabled:opacity-40"><ChevronRight size={13} /></button>
        </div>
        <label className="flex items-center gap-[5px]">Rows per page
          <select aria-label="Rows per page" value={rowsPerPage} onChange={(event) => { setRowsPerPage(Number(event.target.value)); setPage(1); }} className="rounded border border-line bg-white px-[5px] py-[3px] text-ink">
            {[10, 12, 25].map((count) => <option key={count} value={count}>{count}</option>)}
          </select>
        </label>
      </div>
    </section>
  );
}

export default function Onboarding({ onNavigate, onViewDetails }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [creatingOrganization, setCreatingOrganization] = useState(false);

  if (creatingOrganization) {
    return <OrganizationSetupPage onBack={() => setCreatingOrganization(false)} onNavigate={onNavigate} />;
  }

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-ink">
      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activePage="Onboarding"
        onNavigate={onNavigate}
      />
      <div className="min-h-screen xl:ml-[250px]">
        <Topbar onMenu={() => setMenuOpen(true)} pageName="Onboarding" />
        <main className="mx-auto max-w-[1740px] space-y-[12px] px-[14px] py-[16px] md:px-[16px]">
          <section className="flex flex-col justify-between gap-[10px] xl:flex-row xl:items-center">
            <div className="min-w-0">
              <h1 className="text-[24px] font-semibold leading-[32px] tracking-[-0.025em] text-ink">Organization Onboard &amp; Data</h1>
              <p className="text-[13px] leading-[20px] text-muted">Multi-Clients SaaS command centre across 92 jewellery businesses, 148 branches &amp; 4,892 active users.</p>
            </div>
            <div className="flex flex-wrap items-center gap-[8px]">
              <span className="inline-flex items-center gap-[6px] rounded-full border border-blue-100 bg-blue-50 px-[11px] py-[6px] text-[11px] font-medium text-primary">
                <Building2 size={13} /> 12 Organizations
              </span>
              <button type="button" className="inline-flex h-[36px] items-center gap-[6px] rounded-[8px] border border-line bg-white px-[11px] text-[10px] font-medium text-ink hover:bg-slate-50">
                <Download size={13} /> Download Report
              </button>
              <button type="button" onClick={() => setCreatingOrganization(true)} className="inline-flex h-[36px] items-center gap-[6px] rounded-[8px] bg-primary px-[11px] text-[10px] font-medium text-white hover:bg-blue-700">
                <Plus size={13} /> Add New Organization
              </button>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 xl:grid-cols-4">
            {summary.map((item) => <SummaryCard key={item.title} item={item} />)}
          </section>

          <OrganizationTable onViewDetails={onViewDetails} />
        </main>
      </div>
    </div>
  );
}
