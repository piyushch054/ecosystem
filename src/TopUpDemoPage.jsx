import React, { useState } from 'react';
import TopUpModal from './TopUpModal';

export default function TopUpDemoPage() {
  const [isOpen, setIsOpen] = useState(true);
  const [lastTransaction, setLastTransaction] = useState(null);

  const handleConfirm = (data) => {
    setLastTransaction({
      amount: data.amount,
      paymentMethod: data.paymentMethod,
      timestamp: new Date().toLocaleTimeString(),
    });
    setIsOpen(false);
    // Show success message
    setTimeout(() => {
      alert(`Success! ₹${data.amount} will be added to your account via ${data.paymentMethod}`);
      setIsOpen(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Top Up Modal Component</h1>
        <p className="text-gray-600 text-lg">
          Add funds to your account with multiple payment options
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-600">
          <h3 className="font-bold text-gray-900 mb-2">💰 Preset Amounts</h3>
          <p className="text-sm text-gray-600">
            Quick selection from ₹500 to ₹25,000 or enter custom amount
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-600">
          <h3 className="font-bold text-gray-900 mb-2">💳 Payment Methods</h3>
          <p className="text-sm text-gray-600">
            Multiple options: Cards, Digital Wallets, Bank Transfer
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-purple-600">
          <h3 className="font-bold text-gray-900 mb-2">📊 Order Summary</h3>
          <p className="text-sm text-gray-600">
            Clear breakdown with GST calculation and processing fees
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-indigo-600">
          <h3 className="font-bold text-gray-900 mb-2">✅ Validation</h3>
          <p className="text-sm text-gray-600">
            Minimum amount validation and instant error feedback
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-cyan-600">
          <h3 className="font-bold text-gray-900 mb-2">⚡ Processing</h3>
          <p className="text-sm text-gray-600">
            Loading state and smooth transaction flow
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-orange-600">
          <h3 className="font-bold text-gray-900 mb-2">📱 Responsive</h3>
          <p className="text-sm text-gray-600">
            Works seamlessly on mobile, tablet, and desktop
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
            {isOpen ? 'Close' : 'Open'} Top Up
          </button>
        </div>

        {isOpen && (
          <div className="bg-gray-50 rounded-lg p-4">
            <TopUpModal 
              isOpen={isOpen} 
              onClose={() => setIsOpen(false)}
              onConfirm={handleConfirm}
            />
          </div>
        )}

        {!isOpen && (
          <div className="text-center py-16 bg-gray-50 rounded-lg">
            <p className="text-gray-500 mb-4">Click "Open Top Up" button to view the component</p>
            {lastTransaction && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg inline-block">
                <p className="text-sm text-green-800">
                  ✓ Last transaction: ₹{lastTransaction.amount.toLocaleString()} via {lastTransaction.paymentMethod}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Features List */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">✨ Key Features</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">Preset Amount Options</h4>
              <p className="text-sm text-gray-600">6 quick-select options from ₹500 to ₹25,000</p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">Custom Amount Input</h4>
              <p className="text-sm text-gray-600">Flexible input with minimum amount validation</p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">3 Payment Methods</h4>
              <p className="text-sm text-gray-600">Cards, Digital Wallets, Bank Transfer</p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">Detailed Order Summary</h4>
              <p className="text-sm text-gray-600">Amount, fees, GST, and total calculation</p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">3-Step Process</h4>
              <p className="text-sm text-gray-600">Clear progression: Amount → Payment → Review</p>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="text-green-600 font-bold text-xl">✓</span>
            <div>
              <h4 className="font-semibold text-gray-900">Loading States</h4>
              <p className="text-sm text-gray-600">Processing animation and disabled states</p>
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
              <h4 className="font-semibold text-gray-900">Terms & Conditions</h4>
              <p className="text-sm text-gray-600">Alert-style terms display</p>
            </div>
          </div>
        </div>
      </div>

      {/* Code Integration Guide */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">📝 Integration Guide</h2>
        
        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-gray-900 mb-2">1. Import the Component</h3>
            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <code>import TopUpModal from './TopUpModal';</code>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-2">2. Use in Your Component</h3>
            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <pre>{`const [isOpen, setIsOpen] = useState(false);

<TopUpModal 
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  onConfirm={(data) => handleTopUp(data)}
/>`}</pre>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-2">3. Handle Confirmation</h3>
            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <pre>{`const handleTopUp = (data) => {
  console.log('Amount:', data.amount);
  console.log('Payment Method:', data.paymentMethod);
  // Process payment
};`}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
