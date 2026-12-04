import React, { useState } from "react";
import SubscriptionDetailsModal from "./SubscriptionDetailsModal";

export default function SubscriptionModalDemo() {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const mockSubscription = {
    name: "Shri Darshan Jewellers",
    registrationId: "SLD-0012",
    regType: "Enterprise Subscription",
    cardAmount: "₹27,488.00",
    cardEnding: "13 Dec 2025",
    status: "Active / Paid",
    activeUsers: 248,
    enabled: "Enabled",
    discount: "0%",
    modules: [
      { name: "Organization & Branch Management" },
      { name: "Employee Clocking & Anti-Theft" },
      { name: "Approval & Workflow" },
      { name: "Document Management" },
      { name: "Stock Audit" },
      { name: "Branch Transfers" },
      { name: "Yard & Lockin Management" },
      { name: "Old Stock Exchange" },
      { name: "Diamond & Gemstone Management" },
      { name: "Hallmark Management" },
      { name: "Service in SPEC" },
      { name: "Item Lockers" },
    ],
    invoices: [
      {
        id: "JSRINV2028-27/2608",
        date: "04 Dec 2028",
        total: "₹22,225.89",
        balance: "₹22,225.89",
        status: "Sent",
      },
      {
        id: "JSRINV2028-27/2608",
        date: "02 Dec 2026",
        total: "₹32,467.64",
        balance: "₹1.00",
        status: "Paid",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-3xl font-bold text-gray-900">
          Subscription Details Modal Demo
        </h1>
        <button
          onClick={() => setIsModalOpen(!isModalOpen)}
          className="mb-4 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
        >
          {isModalOpen ? "Close Modal" : "Open Modal"}
        </button>
      </div>

      <SubscriptionDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        subscription={mockSubscription}
      />
    </div>
  );
}
