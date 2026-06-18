"use client";

import { FiAward, FiGlobe, FiDatabase, FiShield } from "react-icons/fi";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex-1 bg-slate-50/50 py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Corporate Profile
          </span>
          <h1 className="mt-4 text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
            Empowering Global Markets with Open Trade Data
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm text-slate-500">
            Founded in 2026, MerchTradetsDb is a premier data warehouse providing statistical insights on global merchandise commerce.
          </p>
        </div>

        {/* Narrative Section */}
        <div className="prose prose-slate max-w-none bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-3">Our Core Philosophy</h2>
          <p className="text-sm text-slate-500 leading-relaxed mb-6">
            At MerchTradetsDb, we believe that high-quality, high-granularity international trade data should be accessible and actionable for all. By compiling, cleaning, and organizing statistical registries into robust structures, we eliminate technical barriers. This empowers financial desks, macroeconomic planners, researchers, and students to discover and analyze trends with speed.
          </p>

          <h2 className="text-lg font-bold text-slate-900 mb-3">Institutional Sourcing</h2>
          <p className="text-sm text-slate-500 leading-relaxed mb-8">
            Our records are aggregated from verified, public national registers and statistical agencies globally (including UN Comtrade, WCO Harmonized System releases, Eurostat registries, and ministries of commerce). Every data flow is normalized into structured code lists compliant with the SDMX 2.1 specification to guarantee analytical accuracy.
          </p>

          {/* Sourcing Features Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 pt-4 border-t border-slate-100">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FiDatabase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Unified Trade Registry</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Over 1.2 billion records cataloged in unified databases with continuous monthly pipeline feeds.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FiGlobe className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Universal Coverage</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Bilateral transaction statistics representing commerce between major economies and partner nations.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FiShield className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Rigorous Normalization</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Advanced validation procedures that standardize weights, eliminate double counting, and fix unit prices.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FiAward className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Expert Support</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Macroeconomists and database engineers stand ready to assist your team in creating custom pipelines.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/queries"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 active:bg-emerald-800 shadow-xs"
          >
            Start Analyzing Data Now
          </Link>
        </div>

      </div>
    </div>
  );
}
