"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiMail, FiLock, FiArrowRight, FiCheckCircle } from "react-icons/fi";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    
    setError("");
    
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to login');
        return;
      }

      setSuccess(true);
      window.dispatchEvent(new Event('auth-change'));
      
      setTimeout(() => {
        if (data.user?.role === 'ADMIN') {
          router.push("/admin/dashboard");
        } else {
          router.push("/");
        }
      }, 1200);

    } catch (err) {
      setError("An unexpected error occurred");
    }
  };

  return (
    <div className="flex-1 bg-slate-50/50 py-16 flex items-center justify-center">
      <div className="w-full max-w-md px-4">
        
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="text-center mb-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-3">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
            </span>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">Access Trade Portal</h1>
            <p className="text-xs text-slate-500 mt-1">Enter credentials to view your macroeconomic dashboard</p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl bg-rose-50 border border-rose-100 p-3.5 text-xs font-semibold text-rose-700">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-100 p-3.5 text-xs font-semibold text-emerald-700 flex items-center gap-2">
              <FiCheckCircle className="h-4 w-4 shrink-0" />
              <span>Authentication successful! Accessing portal...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Email Address</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <FiMail className="h-4 w-4" />
                </div>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm font-medium text-slate-800 outline-hidden transition-all focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Password</label>
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <FiLock className="h-4 w-4" />
                </div>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm font-medium text-slate-800 outline-hidden transition-all focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500" />
              </div>
            </div>

            <button type="submit" className="mt-2 w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-custom hover:bg-emerald-700 active:bg-emerald-800">
              <span>Log In</span>
              <FiArrowRight className="h-4 w-4" />
            </button>
          </form>

          <hr className="my-6 border-slate-100" />

          <div className="text-center">
            <span className="text-xs text-slate-400 font-medium">New to MerchTradetsDb? </span>
            <Link href="/signup" className="text-xs font-bold text-emerald-600 hover:text-emerald-700">Create Account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
