"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FiCreditCard, FiCheckCircle } from "react-icons/fi";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'Basic';
  const router = useRouter();

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, cardNumber, expiry, cvc })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to checkout');
      } else {
        setSuccess(true);
        window.dispatchEvent(new Event('auth-change'));
        setTimeout(() => {
          router.push('/');
        }, 1500);
      }
    } catch (err) {
      setError('Unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 bg-slate-50/50 py-16 flex items-center justify-center">
      <div className="w-full max-w-md px-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="text-center mb-6">
            <h1 className="text-xl font-black text-slate-900">Checkout</h1>
            <p className="text-xs text-slate-500 mt-1">Upgrade to the <span className="font-bold text-emerald-600">{plan}</span> Plan</p>
          </div>

          {error && <div className="mb-4 rounded-xl bg-rose-50 border border-rose-100 p-3.5 text-xs font-semibold text-rose-700">{error}</div>}
          {success && <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-100 p-3.5 text-xs font-semibold text-emerald-700 flex items-center gap-2"><FiCheckCircle className="h-4 w-4 shrink-0" /><span>Payment successful! Updating plan...</span></div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Card Number (Mock)</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <FiCreditCard className="h-4 w-4" />
                </div>
                <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} required placeholder="0000 0000 0000 0000" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm font-medium text-slate-800 outline-hidden focus:border-emerald-500" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Expiry</label>
                <input type="text" value={expiry} onChange={(e) => setExpiry(e.target.value)} required placeholder="MM/YY" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-4 text-sm font-medium text-slate-800 outline-hidden focus:border-emerald-500" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">CVC</label>
                <input type="text" value={cvc} onChange={(e) => setCvc(e.target.value)} required placeholder="123" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-4 text-sm font-medium text-slate-800 outline-hidden focus:border-emerald-500" />
              </div>
            </div>

            <button disabled={loading} type="submit" className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-700 disabled:opacity-50">
              {loading ? 'Processing...' : 'Complete Payment'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center py-20">Loading...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
