import React, { useState } from "react";
import { X, ChevronRight } from "lucide-react";

export function SubscriptionDetailsModal({ isOpen, onClose, subscription = {} }) {
  const [expandedModules, setExpandedModules] = useState(false);
  const [disableAutoRenew, setDisableAutoRenew] = useState(false);

  if (!isOpen) return null;

  const {
    name = "Shri Darshan Jewellers",
    registrationId = "SLD-0012",
    regType = "Enterprise Subscription",
    cardAmount = "₹27,488.00",
    cardEnding = "13 Dec 2025",
    status = "Active / Paid",
    activeUsers = 248,
    enabled = "Enabled",
    discount = "0%",
    modules = [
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
    invoices = [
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
  } = subscription;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-4xl rounded-lg bg-white shadow-lg max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-start justify-between flex-shrink-0">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Subscription - {name}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {registrationId} · {regType}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 flex-shrink-0"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 px-6 py-4">
          {/* Key Details Grid - 4 Columns */}
          <div className="mb-6 grid grid-cols-4 gap-4">
            {/* Card Amount */}
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Card Amount
              </p>
              <p className="mt-2 text-base font-semibold text-gray-900">
                {cardAmount}
              </p>
            </div>

            {/* Card Ending */}
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Card Ending
              </p>
              <p className="mt-2 text-base font-semibold text-gray-900">
                {cardEnding}
              </p>
            </div>

            {/* Active / Paid */}
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Active / Paid
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-green-500"></span>
                <span className="text-base font-semibold text-gray-900">
                  Status
                </span>
              </div>
            </div>

            {/* Users Badge */}
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Status
              </p>
              <p className="mt-2 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                📊 {activeUsers} Users
              </p>
            </div>
          </div>

          {/* Second Row - Enabled & Discount */}
          <div className="mb-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Subscription Status
              </p>
              <p className="mt-2 text-sm font-medium text-gray-900">{enabled}</p>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Discount
              </p>
              <p className="mt-2 text-sm font-medium text-gray-900">{discount}</p>
            </div>
          </div>

          {/* Licensed ERP Modules */}
          <div className="mb-6 border-t border-gray-200 pt-4">
            <div className="mb-3">
              <h3 className="text-sm font-semibold text-gray-900">
                Licensed ERP Modules (55) <span className="text-xs font-normal text-gray-500">v1</span>
              </h3>
            </div>

            {/* Module Tags */}
            <div className="flex flex-wrap gap-2">
              {modules.slice(0, expandedModules ? modules.length : 6).map((module, index) => (
                <div
                  key={index}
                  className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
                >
                  {module.name}
                </div>
              ))}
              {!expandedModules && modules.length > 6 && (
                <button
                  onClick={() => setExpandedModules(!expandedModules)}
                  className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                >
                  +{modules.length - 6} more
                </button>
              )}
            </div>
          </div>

          {/* Linked Invoices */}
          <div className="mb-6 border-t border-gray-200 pt-4">
            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              Linked Invoices ({invoices.length})
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-4 py-2 text-left font-semibold text-gray-700 text-xs">
                      Invoice
                    </th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-700 text-xs">
                      Date
                    </th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-700 text-xs">
                      Total
                    </th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-700 text-xs">
                      Balance
                    </th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-700 text-xs">
                      Status
                    </th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-700 text-xs">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-900 font-medium text-sm">
                        {invoice.id}
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-sm">
                        {invoice.date}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium text-sm">
                        {invoice.total}
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium text-sm">
                        {invoice.balance}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-md px-2 py-1 text-xs font-medium ${
                            invoice.status === "Paid"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {invoice.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 text-sm">
                          View <ChevronRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Action Checkboxes */}
          <div className="mb-6 border-t border-gray-200 pt-4 flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={disableAutoRenew}
                onChange={(e) => setDisableAutoRenew(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-blue-600"
              />
              <span className="text-sm font-medium text-gray-700">
                Disable Auto-Renew
              </span>
            </label>
            <button className="text-sm font-medium text-gray-700 hover:text-gray-900 border border-gray-300 rounded px-3 py-1 hover:bg-gray-50">
              Suspend
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 bg-gray-50 px-6 py-4 flex items-center justify-between flex-shrink-0">
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            Edit
          </button>
          <button className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 text-sm">
            Generate Cable Invoice
          </button>
        </div>
      </div>
    </div>
  );
}

export default SubscriptionDetailsModal;
