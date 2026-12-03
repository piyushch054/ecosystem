import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import Dashboard from "./Dashboard.jsx";
import OrganizationAnalytics from "./OrganizationAnalytics.jsx";
import OrganizationManagement from "./OrganizationManagement.jsx";
import OrganizationDetails from "./OrganizationDetails.jsx";
import Onboarding from "./Onboarding.jsx";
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
    };
    document.title = `${titles[page]} | Jewelspire`;
  }, [page]);

  const navigate = (label) => {
    if (label === "Dashboard" || label === "Organization" || label === "OrganizationManagement" || label === "Onboarding") {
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

  if (page === "OrganizationManagement") {
    return <OrganizationManagement onNavigate={navigate} onBack={() => setPage("Organization")} onViewDetails={showOrganizationDetails} />;
  }

  if (page === "Onboarding") {
    return <Onboarding onNavigate={navigate} onViewDetails={showOrganizationDetails} />;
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
