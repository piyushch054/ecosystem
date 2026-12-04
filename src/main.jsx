import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import Dashboard from "./Dashboard.jsx";
import OrganizationAnalytics from "./OrganizationAnalytics.jsx";
import OrganizationManagement from "./OrganizationManagement.jsx";
import OrganizationDetails from "./OrganizationDetails.jsx";
import Onboarding from "./Onboarding.jsx";
import SubscriptionsBilling from "./SubscriptionsBilling.jsx";
import SubscriptionModalDemo from "./SubscriptionModalDemo.jsx";
import InvoiceDemoPage from "./InvoiceDemoPage.jsx";
import TopUpDemoPage from "./TopUpDemoPage.jsx";
import APIUsageCost from "./APIUsageCost.jsx";
import "./index.css";

function App() {
  const [page, setPage] = useState("Dashboard");
  const [selectedOrganization, setSelectedOrganization] = useState(null);

  useEffect(() => {
    const titles = {
      Dashboard: "Executive Dashboard",
      Organization: "Organization Analytics",
      OrganizationManagement: "Organization Management",
      OrganizationDetails: "Organization Details",
      Onboarding: "Onboarding",
      "Subscriptions & Billing": "Subscriptions & Billing Operations",
      "API Usage & Cost": "API Usage & Cost Management",
    };
    document.title = `${titles[page]} | Jewelspire`;
  }, [page]);

  const navigate = (label) => {
    if (label === "Dashboard" || label === "Organization" || label === "OrganizationManagement" || label === "Onboarding" || label === "Subscriptions & Billing" || label === "SubscriptionModal" || label === "Invoice" || label === "TopUp" || label === "API Usage & Cost") {
      setPage(label);
    }
  };

  const showOrganizationDetails = (organization) => {
    setSelectedOrganization(organization);
    setPage("OrganizationDetails");
  };

  if (page === "OrganizationDetails") {
    return <OrganizationDetails organization={selectedOrganization} onNavigate={navigate} onBack={() => setPage("Organization")} />;
  }

  if (page === "Invoice") {
    return <InvoiceDemoPage />;
  }

  if (page === "TopUp") {
    return <TopUpDemoPage />;
  }

  if (page === "SubscriptionModal") {
    return <SubscriptionModalDemo />;
  }

  if (page === "OrganizationManagement") {
    return <OrganizationManagement onNavigate={navigate} onBack={() => setPage("Organization")} onViewDetails={showOrganizationDetails} />;
  }

  if (page === "Onboarding") {
    return <Onboarding onNavigate={navigate} onViewDetails={showOrganizationDetails} />;
  }

  if (page === "Subscriptions & Billing") {
    return <SubscriptionsBilling onNavigate={navigate} />;
  }
  if (page === "API Usage & Cost") {
    return <APIUsageCost onNavigate={navigate} />;
  }

  return page === "Organization"
    ? <OrganizationAnalytics onNavigate={navigate} onViewDetails={showOrganizationDetails} />
    : <Dashboard onNavigate={navigate} />;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
