"use client";

import Link from "next/link";
import { FiLock } from "react-icons/fi";

export default function PrivacyPolicyPage() {
  return (
    <div className="flex-1 bg-slate-50/50 py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Privacy Framework
          </span>
          <h1 className="mt-4 text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-400 mt-2">
            Last Updated: May 18, 2026
          </p>
        </div>

        {/* Legal Text */}
        <div className="prose prose-slate max-w-none bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-xs text-sm text-slate-500 leading-relaxed space-y-6">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FiLock className="text-emerald-600 h-4.5 w-4.5" />
            1. Scope of Privacy Protection
          </h2>
          <p>
            At **MerchTradetsDb**, we are committed to safeguarding the privacy and security of our platform users, researchers, and professional clients. This Privacy Policy details how we collect, store, and utilize metadata and credentials.
          </p>

          <h2 className="text-base font-bold text-slate-900">2. Information Collection</h2>
          <p>
            We collect personal credentials when you manually sign up for our services, subscribe to researcher tiers, or query APIs:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>**Account Credentials:** Name, email address, password, and enterprise affiliations.</li>
            <li>**Analytical Logs:** Search query parameters, filters (e.g. HS codes or reporter codes selected), and download cycles to improve caching speeds.</li>
            <li>**Payment Tokens:** Handled securely via encrypted checkout gateways. We never store raw credit card numbers.</li>
          </ul>

          <h2 className="text-base font-bold text-slate-900">3. Cookies & Browser Caching</h2>
          <p>
            We utilize persistent cookies to keep you signed in, remember your default query settings (e.g. your primary reporter or trade flow selection), and analyze general website visitor flow metrics. You can opt to disable cookies through your browser preferences.
          </p>

          <h2 className="text-base font-bold text-slate-900">4. Third-Party Data Disclosures</h2>
          <p>
            MerchTradetsDb does not sell, lease, or distribute user emails, queries, or analytical logs to advertising networks. Information is only disclosed to satisfy legal requirements or defend database integrity.
          </p>

          <h2 className="text-base font-bold text-slate-900">5. GDPR & CCPA Compliance Rights</h2>
          <p>
            Under European Union GDPR and California CCPA regulations, you hold the right to request a full report of your statistical analytical logs, update account credentials, or demand the absolute erasure of your profile. Please contact our data protection desk at `contact@merchtradetsdb.invalid`.
          </p>
        </div>

      </div>
    </div>
  );
}
