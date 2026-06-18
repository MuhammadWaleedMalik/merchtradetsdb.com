"use client";

import React, { useState, useEffect } from "react";
import { FiCheck, FiPhoneCall } from "react-icons/fi";
import { useRouter } from "next/navigation";

interface PlanItem {
  id: string;
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  cta: string;
  color: string;
  buttonColor: string;
  featured?: boolean;
}

export default function PricingPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleSubscribe = (planId: string) => {
    if (!user) {
      router.push(`/signup?plan=${planId}`);
      return;
    }
    if (user.role === 'ADMIN') return;

    router.push(`/checkout?plan=${planId}`);
  };

  const plans: PlanItem[] = [
    {
      id: "Basic",
      name: "Basic Plan",
      price: "$30",
      period: "per month",
      desc: "Perfect for students, researchers, and trade enthusiasts exploring international statistics.",
      features: [
        "Up to 100 queries per day",
        "Access to complete HS 2022 databases",
        "Bespoke SVG interactive line & bar charts",
        "Public data downloads (CSV only)",
        "Standard community forum support"
      ],
      cta: "Activate Basic Plan",
      color: "border-slate-200",
      buttonColor: "bg-slate-900 text-white hover:bg-slate-800"
    },
    {
      id: "Standard",
      name: "Standard Plan",
      price: "$50",
      period: "per month",
      desc: "For macroeconomic consultants, financial analysts, and corporate researchers needing deep insights.",
      features: [
        "Unlimited search & queries",
        "Full historical data (2002 - 2025)",
        "Download data in XLSX, PDF, and JSON-stat formats",
        "Advanced metadata structure (BEC & SITC mappings)",
        "Email & ticket customer service (24h response)"
      ],
      cta: "Upgrade to Standard",
      color: "border-emerald-500 shadow-md ring-1 ring-emerald-400/20 relative",
      buttonColor: "bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs",
      featured: true
    },
    {
      id: "Premium",
      name: "Premium Plan",
      price: "$100",
      period: "per month",
      desc: "For quantitative trade desks, global shipping firms, and government macroeconomic ministries.",
      features: [
        "All Standard features included",
        "Full SDMX 2.1 REST API authorization token",
        "Bulk database downloads (full HS catalog)",
        "Custom charts visualizer & embedded toolsets",
        "Dedicated account representative & 24/7 phone support"
      ],
      cta: "Unlock Premium Access",
      color: "border-slate-200",
      buttonColor: "bg-slate-900 text-white hover:bg-slate-800"
    }
  ];

  if (loading) return null;

  return (
    <div className="flex-1 bg-slate-50/50 py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          Corporate Membership Plans
        </span>
        <h1 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl tracking-tight leading-tight">
          Flexible Trade Intelligence for Any Desk
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-500 leading-relaxed font-semibold">
          Unlock advanced query capacities, download complete databases, and access dedicated API integrations tailored for global trade professionals.
        </p>

        {user && user.role !== 'ADMIN' && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-100/80 px-4 py-2 text-xs font-bold text-slate-700">
            <span>Logged in as: <span className="text-slate-900 font-extrabold">{user.name || user.email}</span></span>
            <span className="text-slate-300">|</span>
            <span>Current Subscription: <span className="text-emerald-700 font-extrabold uppercase">{user.plan || 'Free'}</span></span>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => {
            const isCurrent = user?.plan === plan.id;
            return (
              <div key={plan.id} className={`rounded-3xl border bg-white p-6 text-left flex flex-col justify-between transition-all duration-200 hover:shadow-md ${plan.color} ${isCurrent ? "ring-2 ring-emerald-500 border-emerald-500" : ""}`}>
                {plan.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3.5 py-1 text-[10px] font-black text-white uppercase tracking-wider shadow-xs">
                    Recommended Choice
                  </span>
                )}
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-slate-900">{plan.name}</h3>
                    {isCurrent && (
                      <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700 uppercase">
                        Current Plan
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-baseline">
                    <span className="text-3.5xl font-black text-slate-900">{plan.price}</span>
                    <span className="text-xs text-slate-400 ml-1.5 font-bold">/ {plan.period}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed font-semibold">{plan.desc}</p>
                  <hr className="my-5 border-slate-100" />
                  <ul className="space-y-3.5">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-500 font-semibold">
                        <FiCheck className="h-4.5 w-4.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <button
                    onClick={() => handleSubscribe(plan.id)}
                    className={`w-full block text-center rounded-xl py-3.5 text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                      isCurrent || user?.role === 'ADMIN' ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-default" : plan.buttonColor
                    }`}
                    disabled={isCurrent || user?.role === 'ADMIN'}
                  >
                    {isCurrent ? "Plan Active" : plan.cta}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
