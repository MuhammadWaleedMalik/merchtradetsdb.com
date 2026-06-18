"use client";

import Link from "next/link";
import { FiBookOpen } from "react-icons/fi";

export default function TermsOfServicePage() {
  return (
    <div className="flex-1 bg-slate-50/50 py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Terms & Conditions
          </span>
          <h1 className="mt-4 text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-400 mt-2">
            Last Updated: May 18, 2026
          </p>
        </div>

        {/* Legal Text */}
        <div className="prose prose-slate max-w-none bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-xs text-sm text-slate-500 leading-relaxed space-y-6">
          <h2 className="text-base font-bold text-slate-900">1. Acceptance of Terms</h2>
          <p>
            By accessing or querying the **MerchTradetsDb** platform (located at `merchtradetsdb.com`), using our API streams, or downloading database artifacts, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please cease database access immediately.
          </p>

          <h2 className="text-base font-bold text-slate-900">2. Citation & Hyperlink Policy</h2>
          <p>
            As shown in our licensing declarations, **any publication, report, public display, or website using data extracted from MerchTradetsDb shall include a clear, clickable hyperlink citation to our domain:**
          </p>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 font-semibold text-slate-800 text-center">
            © merchtradetsdb.com
          </div>

          <h2 className="text-base font-bold text-slate-900">3. Fair Use & API Query Limits</h2>
          <p>
            Free tier access is limited to 10 queries per day. Scraping, indexing, bulk harvesting, or running automated stress tests on our API gateways without acquiring a valid Enterprise API token is strictly prohibited. Violating these query parameters may result in immediate IP blockage.
          </p>

          <h2 className="text-base font-bold text-slate-900">4. Disclaimer of Statistical Liability</h2>
          <p>
            Statistical trade data, weights, and average unit value calculations provided on MerchTradetsDb are aggregated from open, national, and multinational repositories. While we implement advanced verification and validation normalization checks, we cannot guarantee 100% mathematical accuracy. Data is provided "as is" without warranty of any kind.
          </p>

          <h2 className="text-base font-bold text-slate-900">5. Subscription Billings & Cancellation</h2>
          <p>
            Professional and Enterprise packages are charged on a monthly recurring basis. Subscriptions can be canceled at any time from your settings panel. Cancellations take effect at the end of the current billing cycle. Refunds are evaluated case-by-case by our billing desk.
          </p>
        </div>

      </div>
    </div>
  );
}
