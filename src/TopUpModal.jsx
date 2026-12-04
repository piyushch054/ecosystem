import React, { useState } from 'react';
import { X, CreditCard, Wallet, DollarSign, Check, ArrowRight } from 'lucide-react';

export default function TopUpModal({ isOpen = true, onClose = () => {}, onConfirm = () => {} }) {
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [customAmount, setCustomAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const presetAmounts = [
    { id: 1, value: 500, label: '₹500' },
    { id: 2, value: 1000, label: '₹1,000' },
    { id: 3, value: 2500, label: '₹2,500' },
    { id: 4, value: 5000, label: '₹5,000' },
    { id: 5, value: 10000, label: '₹10,000' },
    { id: 6, value: 25000, label: '₹25,000' },
  ];

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: CreditCard,
      description: 'Visa, Mastercard, RuPay',
    },
    {
      id: 'wallet',
      name: 'Digital Wallet',
      icon: Wallet,
      description: 'Google Pay, PhonePe, Paytm',
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      icon: DollarSign,
      description: 'Direct NEFT/RTGS',
    },
  ];

  const getDisplayAmount = () => {
    if (selectedAmount) {
      return selectedAmount;
    }
    return customAmount || 0;
  };

  const handleConfirm = async () => {
    const amount = getDisplayAmount();
    if (amount && amount > 0) {
      setIsProcessing(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsProcessing(false);
      onConfirm({ amount, paymentMethod: selectedPayment });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between border-b border-blue-800">
          <div>
            <h1 className="text-2xl font-bold text-white">Top Up Account</h1>
            <p className="text-blue-100 text-sm">Add funds to your Jewelspire account</p>
          </div>
          <button
            onClick={onClose}
            disabled={isProcessing}
            className="p-2 hover:bg-blue-500 rounded-lg transition-colors disabled:opacity-50"
          >
            <X size={24} className="text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Amount Selection */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Select Amount</h2>
              <span className="text-sm text-gray-500">Step 1 of 3</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {presetAmounts.map(amount => (
                <button
                  key={amount.id}
                  onClick={() => {
                    setSelectedAmount(amount.value);
                    setCustomAmount('');
                  }}
                  className={`p-4 rounded-lg border-2 font-semibold transition-all ${
                    selectedAmount === amount.value
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-gray-200 bg-white text-gray-900 hover:border-blue-300'
                  }`}
                >
                  {amount.label}
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Or enter custom amount
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">
                  ₹
                </span>
                <input
                  type="number"
                  value={customAmount}
                  onChange={e => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  placeholder="Enter amount (min ₹100)"
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  min="100"
                />
              </div>
              {(getDisplayAmount() < 100 && getDisplayAmount() > 0) && (
                <p className="text-sm text-red-500 mt-2">Minimum amount is ₹100</p>
              )}
            </div>
          </div>

          {/* Selected Amount Display */}
          {getDisplayAmount() > 0 && (
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">Amount to Add:</span>
                <span className="text-2xl font-bold text-blue-600">₹{getDisplayAmount().toLocaleString()}</span>
              </div>
            </div>
          )}

          {/* Payment Method Selection */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Payment Method</h2>
              <span className="text-sm text-gray-500">Step 2 of 3</span>
            </div>
            <div className="space-y-3">
              {paymentMethods.map(method => {
                const IconComponent = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                      selectedPayment === method.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-lg ${
                          selectedPayment === method.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        <IconComponent size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{method.name}</h3>
                        <p className="text-sm text-gray-500">{method.description}</p>
                      </div>
                      {selectedPayment === method.id && (
                        <div className="text-blue-600">
                          <Check size={24} />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
              <span className="text-sm text-gray-500">Step 3 of 3</span>
            </div>
            <div className="border-t border-gray-200 pt-3 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Amount</span>
                <span className="font-medium">₹{getDisplayAmount().toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Processing Fee</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>GST (18%)</span>
                <span className="font-medium">₹{Math.round(getDisplayAmount() * 0.18).toLocaleString()}</span>
              </div>
              <div className="border-t border-gray-300 pt-2 flex justify-between">
                <span className="font-bold text-gray-900">Total</span>
                <span className="font-bold text-blue-600 text-lg">
                  ₹{(getDisplayAmount() + Math.round(getDisplayAmount() * 0.18)).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Terms */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex gap-3">
              <div className="text-amber-600 flex-shrink-0 mt-0.5">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-amber-800">
                  By proceeding, you agree to our terms and conditions. Your account will be credited immediately after successful payment.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              disabled={isProcessing}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-900 rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={getDisplayAmount() < 100 || isProcessing}
              className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  Processing...
                </>
              ) : (
                <>
                  Proceed to Payment
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 bg-gray-50 px-6 py-4 text-center text-xs text-gray-600">
          <p>
            Need help? Contact support at{' '}
            <a href="mailto:support@jewelspire.com" className="text-blue-600 hover:underline">
              support@jewelspire.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
