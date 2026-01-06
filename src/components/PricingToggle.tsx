import { useState } from 'preact/hooks';

export default function PricingToggle() {
    const [isYearly, setIsYearly] = useState(false);

    const plans = [
        {
            name: "Scout",
            monthly: 29,
            yearly: 290,
            desc: "For casual buyers watching the market.",
            features: [
                "3 Saved Searches",
                "Daily Email Digest",
                "30-Day Price History",
                "Basic Market Filtering"
            ],
            cta: "Start Free Trial",
            highlight: false
        },
        {
            name: "Investor",
            monthly: 99,
            yearly: 990,
            desc: "For active investors who need speed.",
            features: [
                "Unlimited Search Profiles",
                "Instant Alerts (15-min delay)",
                "SMS & Push Notifications",
                "1-Year Price History",
                "Portfolio Tracking"
            ],
            cta: "Get Investor Access",
            highlight: true
        },
        {
            name: "Agency",
            monthly: 299,
            yearly: 2990,
            desc: "For teams and brokerages.",
            features: [
                "Everything in Investor",
                "5 Team Seats",
                "API Access",
                "White-label Reports",
                "Dedicated Account Manager"
            ],
            cta: "Contact Sales",
            highlight: false
        }
    ];

    return (
        <div class="w-full max-w-7xl mx-auto px-4">
            <div class="flex flex-col items-center justify-center mb-16">
                <div class="flex items-center gap-4 bg-white p-1 rounded-full border border-slate-200 shadow-sm relative">
                    <button
                        onClick={() => setIsYearly(false)}
                        class={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${!isYearly ? 'bg-brand-navy text-white shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
                    >
                        Monthly
                    </button>
                    <button
                        onClick={() => setIsYearly(true)}
                        class={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isYearly ? 'bg-brand-navy text-white shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
                    >
                        Yearly <span class="ml-1 text-xs opacity-80">(Save 20%)</span>
                    </button>
                </div>
            </div>

            <div class="grid md:grid-cols-3 gap-8">
                {plans.map((plan) => (
                    <div class={`relative bg-white rounded-3xl p-8 border hover:-translate-y-2 transition-transform duration-300 flex flex-col ${plan.highlight ? 'border-brand-cyan shadow-xl shadow-brand-cyan/10 ring-1 ring-brand-cyan' : 'border-slate-100 shadow-lg shadow-slate-200/50'}`}>
                        {plan.highlight && (
                            <div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-cyan text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                                MOST POPULAR
                            </div>
                        )}

                        <div class="mb-8">
                            <h3 class="text-xl font-bold font-heading text-slate-900">{plan.name}</h3>
                            <p class="text-slate-500 text-sm mt-2 h-10">{plan.desc}</p>
                        </div>

                        <div class="mb-8">
                            <div class="flex items-end gap-1">
                                <span class="text-4xl font-bold text-slate-900">${isYearly ? plan.yearly : plan.monthly}</span>
                                <span class="text-slate-500 mb-1">/{isYearly ? 'year' : 'mo'}</span>
                            </div>
                            {isYearly && (
                                <p class="text-sm text-brand-emerald mt-2 font-medium">You save ${plan.monthly * 12 - plan.yearly}</p>
                            )}
                        </div>

                        <ul class="space-y-4 mb-8 flex-1">
                            {plan.features.map((feature) => (
                                <li class="flex items-start gap-3 text-sm text-slate-600">
                                    <svg class="h-5 w-5 text-brand-emerald flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button class={`w-full py-3 rounded-xl font-bold transition-colors ${plan.highlight
                                ? 'bg-brand-cyan text-brand-navy hover:bg-brand-cyan/90'
                                : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                            }`}>
                            {plan.cta}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
