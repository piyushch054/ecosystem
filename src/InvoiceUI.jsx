import React, { useState } from 'react';
import { X, Download, Eye, Send, Settings, AlertCircle, Check } from 'lucide-react';

export default function InvoiceUI({ isOpen = true, onClose = () => {} }) {
  const [invoice] = useState({
    id: 'INV-2025-001',
    date: '04 Dec 2025',
    dueDate: '11 Dec 2025',
    status: 'sent', // sent, paid, pending, overdue
    amount: '₹27,488.00',
    currency: 'INR',
    client: {
      name: 'Shri Darshan Jewellers',
      email: 'contact@shridarshan.com',
      phone: '+91 98765 43210',
      address: '123 Jewelry Street, New Delhi, India',
    },
    company: {
      name: 'Jewelspire',
      email: 'billing@jewelspire.com',
      address: 'Business Tower, Mumbai, India',
    },
    items: [
      {
        id: 1,
        description: 'Premium Jewelry Design Service - Monthly',
        quantity: 1,
        rate: '₹25,000.00',
        amount: '₹25,000.00',
      },
      {
        id: 2,
        description: 'Technical Support & Maintenance',
        quantity: 1,
        rate: '₹2,488.00',
        amount: '₹2,488.00',
      },
    ],
    summary: {
      subtotal: '₹27,488.00',
      tax: '₹0.00',
      discount: '₹0.00',
      total: '₹27,488.00',
    },
    notes: 'Thank you for your business! Payment is due by the due date.',
  });

  const getStatusBadgeStyle = (status) => {
    const styles = {
      sent: 'bg-blue-100 text-blue-800 border border-blue-300',
      paid: 'bg-green-100 text-green-800 border border-green-300',
      pending: 'bg-yellow-100 text-yellow-800 border border-yellow-300',
      overdue: 'bg-red-100 text-red-800 border border-red-300',
    };
    return styles[status] || styles.pending;
  };

  const getStatusLabel = (status) => {
    const labels = {
      sent: 'Sent',
      paid: 'Paid',
      pending: 'Pending',
      overdue: 'Overdue',
    };
    return labels[status] || 'Pending';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between border-b border-blue-800">
          <div>
            <h1 className="text-2xl font-bold text-white">Invoice</h1>
            <p className="text-blue-100 text-sm">Invoice Management System</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-blue-500 rounded-lg transition-colors"
          >
            <X size={24} className="text-white" />
          </button>
        </div>

        {/* Main Content */}
        <div className="p-6 space-y-6">
          {/* Invoice Header Section */}
          <div className="grid grid-cols-2 gap-6">
            {/* Left: Invoice Details */}
            <div>
              <div className="mb-6">
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  Invoice Number
                </h2>
                <p className="text-2xl font-bold text-gray-900">{invoice.id}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 text-xs font-semibold uppercase">Invoice Date</p>
                  <p className="text-gray-900 font-medium mt-1">{invoice.date}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-semibold uppercase">Due Date</p>
                  <p className="text-gray-900 font-medium mt-1">{invoice.dueDate}</p>
                </div>
              </div>
            </div>

            {/* Right: Status and Amount */}
            <div className="flex flex-col items-end justify-between">
              <div>
                <p className="text-gray-500 text-xs font-semibold uppercase mb-2">Status</p>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 ${getStatusBadgeStyle(
                    invoice.status
                  )}`}
                >
                  {invoice.status === 'paid' && <Check size={16} />}
                  {getStatusLabel(invoice.status)}
                </span>
              </div>

              <div className="text-right">
                <p className="text-gray-500 text-xs font-semibold uppercase">Total Amount</p>
                <p className="text-3xl font-bold text-green-600 mt-1">{invoice.amount}</p>
              </div>
            </div>
          </div>

          {/* Bill From & Bill To */}
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="grid grid-cols-2 gap-8">
              {/* Bill From */}
              <div>
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-4">
                  Bill From
                </h3>
                <div className="space-y-2">
                  <p className="font-semibold text-gray-900">{invoice.company.name}</p>
                  <p className="text-sm text-gray-600">{invoice.company.email}</p>
                  <p className="text-sm text-gray-600">{invoice.company.address}</p>
                </div>
              </div>

              {/* Bill To */}
              <div>
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-4">
                  Bill To
                </h3>
                <div className="space-y-2">
                  <p className="font-semibold text-gray-900">{invoice.client.name}</p>
                  <p className="text-sm text-gray-600">{invoice.client.email}</p>
                  <p className="text-sm text-gray-600">{invoice.client.phone}</p>
                  <p className="text-sm text-gray-600">{invoice.client.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Invoice Items Table */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4">
              Invoice Items
            </h3>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-200">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                      Description
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase w-20">
                      Qty
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase w-24">
                      Rate
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase w-24">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item, index) => (
                    <tr
                      key={item.id}
                      className={`border-b border-gray-200 ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                      } hover:bg-blue-50 transition-colors`}
                    >
                      <td className="px-4 py-3 text-sm text-gray-900">{item.description}</td>
                      <td className="px-4 py-3 text-center text-sm text-gray-600">{item.quantity}</td>
                      <td className="px-4 py-3 text-right text-sm text-gray-600">{item.rate}</td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-gray-900">
                        {item.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Invoice Summary */}
          <div className="flex justify-end">
            <div className="w-full max-w-xs space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900 font-medium">{invoice.summary.subtotal}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-600">Tax</span>
                <span className="text-gray-900 font-medium">{invoice.summary.tax}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-gray-600">Discount</span>
                <span className="text-gray-900 font-medium">{invoice.summary.discount}</span>
              </div>
              <div className="flex justify-between items-center py-3 bg-blue-50 px-4 rounded-lg">
                <span className="text-gray-900 font-bold">Total</span>
                <span className="text-2xl font-bold text-blue-600">{invoice.summary.total}</span>
              </div>
            </div>
          </div>

          {/* Notes Section */}
          {invoice.notes && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex gap-3">
                <AlertCircle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-amber-900 text-sm mb-1">Notes</h4>
                  <p className="text-amber-800 text-sm">{invoice.notes}</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
              <Download size={18} />
              Download PDF
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors">
              <Send size={18} />
              Send Email
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors">
              <Eye size={18} />
              Preview
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-900 rounded-lg font-medium transition-colors">
              <Settings size={18} />
              More Options
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 bg-gray-50 px-6 py-4 text-center text-xs text-gray-600">
          <p>
            This is a digitally generated invoice. For inquiries, please contact{' '}
            <a href={`mailto:${invoice.company.email}`} className="text-blue-600 hover:underline">
              {invoice.company.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
