import React, { useState } from 'react';
import { Crown, CreditCard, Check, Star, Zap, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const PaymentsPage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<'premium' | 'individual' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const plans = [
    {
      id: 'premium' as const,
      name: 'Premium Monthly',
      price: 9.99,
      period: 'month',
      features: [
        '15 premium templates',
        'Unlimited resumes',
        '100 AI requests per month',
        'Priority support',
        'PDF export',
        'No watermarks',
      ],
      popular: true,
    },
    {
      id: 'individual' as const,
      name: 'Individual Templates',
      price: 1.00,
      period: 'template',
      features: [
        'Purchase individual templates',
        'Own forever',
        'PDF export',
        'Basic support',
      ],
      popular: false,
    },
  ];

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: '📱', popular: true },
    { id: 'card', name: 'Credit/Debit Card', icon: '💳', popular: false },
    { id: 'netbanking', name: 'Net Banking', icon: '🏦', popular: false },
  ];

  const handleSubscribe = async (planId: 'premium' | 'individual') => {
    setIsProcessing(true);
    setSelectedPlan(planId);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (planId === 'premium') {
        updateUser({ subscription: 'premium' });
      }
      
      // TODO: Integrate with Razorpay
      console.log('Payment processed for plan:', planId);
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
      setSelectedPlan(null);
    }
  };

  const transactionHistory = [
    {
      id: '1',
      date: '2024-01-15',
      description: 'Premium Monthly Subscription',
      amount: 9.99,
      status: 'completed',
      paymentMethod: 'UPI',
    },
    {
      id: '2',
      date: '2023-12-20',
      description: 'Executive Template',
      amount: 1.00,
      status: 'completed',
      paymentMethod: 'Card',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Pricing & Payments</h1>
        <p className="text-gray-600 mt-2">
          Choose the plan that's right for you
        </p>
      </div>

      {/* Current Plan Status */}
      <Card className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            user?.subscription === 'premium' 
              ? 'bg-gradient-to-r from-yellow-500 to-orange-500' 
              : 'bg-gray-400'
          }`}>
            <Crown className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 capitalize">
              {user?.subscription} Plan
            </h3>
            <p className="text-gray-600">
              {user?.subscription === 'premium' 
                ? 'You have access to all premium features' 
                : 'Upgrade to unlock premium templates and features'
              }
            </p>
          </div>
          {user?.subscription === 'free' && (
            <Button variant="secondary">
              <Crown className="w-4 h-4 mr-2" />
              Upgrade Now
            </Button>
          )}
        </div>
      </Card>

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={`p-6 relative ${
              plan.popular ? 'ring-2 ring-purple-500 shadow-lg' : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <Star className="w-4 h-4" />
                  <span>Most Popular</span>
                </div>
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {plan.name}
              </h3>
              <div className="flex items-center justify-center space-x-1">
                <span className="text-3xl font-bold text-gray-900">
                  ${plan.price}
                </span>
                <span className="text-gray-600">/{plan.period}</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {plan.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <Button
              className="w-full"
              variant={plan.popular ? 'primary' : 'outline'}
              loading={isProcessing && selectedPlan === plan.id}
              onClick={() => handleSubscribe(plan.id)}
              disabled={isProcessing || (user?.subscription === 'premium' && plan.id === 'premium')}
            >
              {user?.subscription === 'premium' && plan.id === 'premium' 
                ? 'Current Plan' 
                : isProcessing && selectedPlan === plan.id
                ? 'Processing...'
                : `Choose ${plan.name}`
              }
            </Button>
          </Card>
        ))}
      </div>

      {/* Payment Methods */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Accepted Payment Methods
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className={`p-4 border rounded-xl text-center transition-all ${
                method.popular ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
              }`}
            >
              <div className="text-2xl mb-2">{method.icon}</div>
              <p className="font-medium text-gray-900">{method.name}</p>
              {method.popular && (
                <p className="text-purple-600 text-sm mt-1">Recommended</p>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Features Comparison */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          What's Included
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Feature</th>
                <th className="text-center py-3 px-4">Free</th>
                <th className="text-center py-3 px-4">Premium</th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: 'Resume Templates', free: '5', premium: '15+' },
                { feature: 'Resume Creation', free: '3', premium: 'Unlimited' },
                { feature: 'AI Requests', free: '10/month', premium: '100/month' },
                { feature: 'PDF Export', free: '✓', premium: '✓' },
                { feature: 'Watermark', free: 'Yes', premium: 'No' },
                { feature: 'Priority Support', free: '✗', premium: '✓' },
                { feature: 'Advanced Templates', free: '✗', premium: '✓' },
              ].map((row, index) => (
                <tr key={index} className="border-b">
                  <td className="py-3 px-4 font-medium text-gray-900">{row.feature}</td>
                  <td className="py-3 px-4 text-center text-gray-600">{row.free}</td>
                  <td className="py-3 px-4 text-center text-green-600">{row.premium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Transaction History */}
      {transactionHistory.length > 0 && (
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Transaction History
          </h2>
          
          <div className="space-y-4">
            {transactionHistory.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {transaction.description}
                  </p>
                  <p className="text-sm text-gray-600">
                    {new Date(transaction.date).toLocaleDateString()} • {transaction.paymentMethod}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    ${transaction.amount}
                  </p>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {transaction.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Security Notice */}
      <Card className="p-6 bg-green-50 border-green-200">
        <div className="flex items-center space-x-3">
          <Shield className="w-6 h-6 text-green-600" />
          <div>
            <h3 className="font-semibold text-green-900">
              Secure Payments
            </h3>
            <p className="text-green-700 text-sm">
              Your payment information is encrypted and secure. We use industry-standard security measures.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PaymentsPage;