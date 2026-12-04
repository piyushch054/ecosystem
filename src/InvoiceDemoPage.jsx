import React, { useState } from 'react';
import InvoiceUI from './InvoiceUI';

export default function InvoiceDemo() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Invoice UI Component</h1>
        <p className="text-gray-600 text-lg">
          Professional invoice management interface with detailed transaction tracking
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-600">
          <h3 className="font-bold text-gray-900 mb-2">📋 Complete Invoice Details</h3>
          <p className="text-sm text-gray-600">
            Invoice number, dates, status, and total amount clearly displayed
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-600">
          <h3 className="font-bold text-gray-900 mb-2">👥 Billing Information</h3>
          <p className="text-sm text-gray-600">
            Bill from and bill to sections with complete contact details
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-purple-600">
          <h3 className="font-bold text-gray-900 mb-2">📊 Itemized Table</h3>
          <p className="text-sm text-gray-600">
            Line items with quantity, rate, and amount calculations
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-indigo-600">
          <h3 className="font-bold text-gray-900 mb-2">💰 Financial Summary</h3>
          <p className="text-sm text-gray-600">
            Subtotal, tax, discount, and total amount breakdown
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-cyan-600">
          <h3 className="font-bold text-gray-900 mb-2">🎨 Status Badges</h3>
          <p className="text-sm text-gray-600">
            Dynamic status indicators (Sent, Paid, Pending, Overdue)
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-orange-600">
          <h3 className="font-bold text-gray-900 mb-2">⚙️ Action Buttons</h3>
          <p className="text-sm text-gray-600">
            Download, Email, Preview, and More Options functionality
          </p>
        </div>
      </div>

      {/* Component Demo */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Component Preview</h2>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            {isOpen ? 'Close' : 'Open'} Invoice
          </button>
        </div>

        {isOpen && (
          <div className="bg-gray-50 rounded-lg p-4">
            <InvoiceUI isOpen={isOpen} onClose={() => setIsOpen(false)} />
          </div>
        )}

        {!isOpen && (
          <div className="text-center py-16 bg-gray-50 rounded-lg">
            <p className="text-gray-500 mb-4">Click "Open Invoice" button to view the component</p>
          </div>
        )}
      </div>

      {/* Code Integration Guide */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">📝 Integration Guide</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-gray-900 mb-2">1. Import the Component</h3>
            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <code>import InvoiceUI from './InvoiceUI';</code>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-2">2. Use in Your Component</h3>
            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <pre>{`const [isOpen, setIsOpen] = useState(false);

<InvoiceUI 
  isOpen={isOpen} 
  onClose={() => setIsOpen(false)} 
/>`}</pre>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-2">3. Customize Invoice Data</h3>
            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <pre>{`const [invoice] = useState({
  id: 'INV-2025-001',
  date: '04 Dec 2025',
  dueDate: '11 Dec 2025',
  status: 'sent', // sent, paid, pending, overdue
  amount: '₹27,488.00',
  client: { ... },
  items: [ ... ],
  // ... more properties
});`}</pre>
            </div>
          </div>
        </div>
      </div>

      {/* Features List */}
      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">✨ Key Features</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">Responsive Design</h4>
              <p className="text-sm text-gray-600">Works perfectly on desktop, tablet, and mobile</p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">Multiple Status Badges</h4>
              <p className="text-sm text-gray-600">Support for Sent, Paid, Pending, and Overdue</p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">Modal Dialog</h4>
              <p className="text-sm text-gray-600">Beautiful full-screen modal with overlay</p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">Action Buttons</h4>
              <p className="text-sm text-gray-600">Download, Email, Preview, and More options</p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">Detailed Summary</h4>
              <p className="text-sm text-gray-600">Subtotal, tax, discount, and total breakdown</p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">Professional Styling</h4>
              <p className="text-sm text-gray-600">Tailwind CSS for modern, clean design</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
