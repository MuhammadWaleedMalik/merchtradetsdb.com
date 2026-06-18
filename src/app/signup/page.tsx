"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FiMail, FiLock, FiUser, FiArrowRight, FiCheckCircle } from "react-icons/fi";

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [name, setName] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [description, setDescription] = useState("");
  const [experience, setExperience] = useState("");
  const [age, setAge] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please fill out required fields (Username, Email, Password).");
      return;
    }
    if (!agree) {
      setError("Please accept the terms.");
      return;
    }

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name, email, password, fullName, description, experience, age: parseInt(age) 
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Registration failed');
        return;
      }

      setError("");
      setSuccess(true);
      window.dispatchEvent(new Event('auth-change'));
      
      const planParam = searchParams.get("plan");
      setTimeout(() => {
        if (planParam) {
          router.push(`/checkout?plan=${planParam}`);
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
            <h1 className="text-xl font-black text-slate-900 tracking-tight">Create Research Account</h1>
            <p className="text-xs text-slate-500 mt-1">Start building custom global macroeconomic queries</p>
          </div>

          {error && <div className="mb-4 rounded-xl bg-rose-50 border border-rose-100 p-3.5 text-xs font-semibold text-rose-700">{error}</div>}
          {success && <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-100 p-3.5 text-xs font-semibold text-emerald-700 flex items-center gap-2"><FiCheckCircle className="h-4 w-4 shrink-0" /><span>Registration successful!</span></div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Username *</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-4 text-sm font-medium text-slate-800 outline-hidden focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500" required />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Full Name</label>
              <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-4 text-sm font-medium text-slate-800 outline-hidden focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500" />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Email Address *</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-4 text-sm font-medium text-slate-800 outline-hidden focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500" required />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Create Password *</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-4 text-sm font-medium text-slate-800 outline-hidden focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500" required />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Experience</label>
                <input type="text" value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="e.g. 5 years" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-4 text-sm font-medium text-slate-800 outline-hidden focus:border-emerald-500" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Age</label>
                <input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-4 text-sm font-medium text-slate-800 outline-hidden focus:border-emerald-500" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-4 text-sm font-medium text-slate-800 outline-hidden focus:border-emerald-500" rows={2}></textarea>
            </div>

            <div className="flex items-start gap-2.5 pt-1.5">
              <input type="checkbox" id="agree" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="h-4 w-4 rounded-sm border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5 shrink-0" />
              <label htmlFor="agree" className="text-xs leading-relaxed text-slate-500 font-medium">I accept the Terms of Service.</label>
            </div>

            <button type="submit" className="mt-2 w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-custom hover:bg-emerald-700 active:bg-emerald-800">
              <span>Create Account</span>
              <FiArrowRight className="h-4 w-4" />
            </button>
          </form>

          <hr className="my-6 border-slate-100" />

          <div className="text-center">
            <span className="text-xs text-slate-400 font-medium">Already registered? </span>
            <Link href="/login" className="text-xs font-bold text-emerald-600 hover:text-emerald-700">Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center bg-slate-50 py-20"><div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-emerald-600"></div></div>}>
      <SignupContent />
    </Suspense>
  );
}
