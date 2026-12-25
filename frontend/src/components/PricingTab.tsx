import { useState } from 'react';

const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 'Free',
    period: '',
    description: 'Get started with AI-powered tools',
    color: 'from-slate-600 to-slate-700',
    badge: null,
    features: [
      '3 AI modules access',
      '10 requests per day',
      '5MB document upload limit',
      'Community support',
      'Basic analytics',
    ],
    unavailable: [
      'Multi-agent orchestration',
      'Priority processing',
      'API access',
    ],
    cta: 'Get Started',
    plan_type: null,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'Full access for professionals & teams',
    color: 'from-violet-600 to-purple-700',
    badge: 'Most Popular',
    features: [
      'All 12 AI modules',
      '100 requests per minute',
      '25MB document upload limit',
      'Multi-agent orchestration',
      'Advanced analytics dashboard',
      'Priority email support',
      'RAG document search',
      'API access',
    ],
    unavailable: [],
    cta: 'Upgrade to Pro',
    plan_type: 'pro',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '$99',
    period: '/month',
    description: 'Unlimited power for large organizations',
    color: 'from-amber-500 to-orange-600',
    badge: 'Best Value',
    features: [
      'Everything in Pro',
      'Unlimited requests',
      'Unlimited document uploads',
      'Dedicated multi-agent clusters',
      'Custom AI model fine-tuning',
      'SLA & dedicated support',
      'Custom OAuth integrations',
      'White-label branding',
      'Admin audit logs',
    ],
    unavailable: [],
    cta: 'Go Enterprise',
    plan_type: 'enterprise',
  },
];

export default function PricingTab() {
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async (plan_type: string | null) => {
    if (!plan_type) return;
    setLoading(plan_type);
    setError(null);

    try {
      const token = localStorage.getItem('access_token');
      const apiBase = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/v1').replace(/\/$/, '');
      const res = await fetch(`${apiBase}/modules/billing/checkout/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ plan_type }),
      });

      const data = await res.json();
      if (data.checkout_url) {
        window.open(data.checkout_url, '_blank');
      } else {
        setError(data.error || 'Could not create checkout session.');
      }
    } catch {
      setError('Failed to connect to billing server.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="p-8 min-h-screen">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">
          Simple, Transparent Pricing
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </p>
        {error && (
          <div className="mt-4 bg-red-500/20 border border-red-500/40 text-red-300 rounded-xl px-6 py-3 inline-block">
            ⚠️ {error}
          </div>
        )}
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-2xl duration-300 ${
              plan.id === 'pro' ? 'ring-2 ring-violet-500' : ''
            }`}
          >
            {/* Badge */}
            {plan.badge && (
              <div className={`absolute top-4 right-4 bg-gradient-to-r ${plan.color} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                {plan.badge}
              </div>
            )}

            {/* Card Header */}
            <div className={`bg-gradient-to-br ${plan.color} p-6`}>
              <h2 className="text-xl font-bold text-white">{plan.name}</h2>
              <p className="text-white/70 text-sm mt-1">{plan.description}</p>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-5xl font-extrabold text-white">{plan.price}</span>
                <span className="text-white/70 text-lg mb-1">{plan.period}</span>
              </div>
            </div>

            {/* Features */}
            <div className="p-6 flex flex-col gap-3">
              {plan.features.map((f) => (
                <div key={f} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="text-emerald-400 text-lg">✓</span>
                  {f}
                </div>
              ))}
              {plan.unavailable.map((f) => (
                <div key={f} className="flex items-center gap-3 text-sm text-slate-600 line-through">
                  <span className="text-slate-600 text-lg">✗</span>
                  {f}
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="px-6 pb-6">
              <button
                id={`pricing-cta-${plan.id}`}
                onClick={() => plan.plan_type ? handleCheckout(plan.plan_type) : null}
                disabled={loading === plan.plan_type}
                className={`w-full py-3 rounded-xl font-semibold text-white transition-all duration-200 ${
                  plan.plan_type
                    ? `bg-gradient-to-r ${plan.color} hover:opacity-90 hover:scale-105 cursor-pointer`
                    : 'bg-white/10 cursor-default'
                } ${loading === plan.plan_type ? 'opacity-60 cursor-wait' : ''}`}
              >
                {loading === plan.plan_type ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Redirecting to Stripe...
                  </span>
                ) : (
                  plan.cta
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <p className="text-center text-slate-500 text-sm mt-10">
        🔒 Secure payments powered by Stripe. Cancel anytime. No hidden fees.
      </p>
    </div>
  );
}
