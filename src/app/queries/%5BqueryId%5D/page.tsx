"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  FiActivity, 
  FiGlobe, 
  FiLayers, 
  FiSliders, 
  FiArrowLeft, 
  FiCalendar, 
  FiCheckCircle,
  FiTrendingUp,
  FiPrinter
} from "react-icons/fi";
import { COUNTRIES, HS_CODES, generateTradeSeries, TradeDataPoint } from "@/data/tradeDataMock";

interface QueryProfile {
  title: string;
  desc: string;
  reporter: string;
  partner: string;
  commodity: string;
  flow: "import" | "export";
  metric: string;
}

const PROFILES_MAP: Record<string, QueryProfile> = {
  "energy-products": {
    title: "Energy Products Bilateral Trade Profile",
    desc: "Comprehensive customs manifest tracker for Crude Petroleum, petroleum gases, and related mineral hydrocarbons.",
    reporter: "US",
    partner: "WORLD",
    commodity: "2709",
    flow: "import",
    metric: "Crude Petroleum Imports (USD)"
  },
  "agricultural-trade": {
    title: "Agricultural Trade Bilateral Flow Profile",
    desc: "Tracking bilateral oil seeds, soybeans, and heavy agricultural product flows from South American source regions to Asia.",
    reporter: "BR",
    partner: "CN",
    commodity: "1201",
    flow: "export",
    metric: "Soya Bean Exports (USD)"
  },
  "manufacturing-tech": {
    title: "Manufacturing & High-Tech Components Profile",
    desc: "Macroeconomic vehicle shipping registers, tracking premium industrial automotive exports and mechanical assemblies.",
    reporter: "DE",
    partner: "US",
    commodity: "8703",
    flow: "export",
    metric: "Motor Vehicle Exports (USD)"
  }
};

export default function QueryProfileSubpage() {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [hoveredPoint, setHoveredPoint] = useState<TradeDataPoint | null>(null);

  // Synchronously parse queryId from path
  const queryId = pathname.split("/").pop() || "";
  const profile = PROFILES_MAP[queryId] || {
    title: "Specialized Commodity Trade Register",
    desc: "Custom bilateral statistical transaction registries compiled for verified macroeconomic research portfolios.",
    reporter: "US",
    partner: "CN",
    commodity: "2709",
    flow: "export",
    metric: "Custom Aggregate Series (USD)"
  };

  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsAuthenticated(!!user);
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="flex-1 bg-slate-950 py-20 flex items-center justify-center relative overflow-hidden min-h-[70vh]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(72,130,192,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="mx-auto max-w-md px-6 text-center z-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-lg animate-pulse mb-6">
            <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400 tracking-wider uppercase mb-3">
            Protected Research Module
          </span>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Verify Membership to Explore
          </h2>
          <p className="mt-3 text-xs text-slate-400 font-semibold leading-relaxed">
            The Bespoke Query Builder and real-time interactive SVG charts require an active MerchTradetsDb account. Unlock unlimited queries, data exports, and BEC/SITC classification trees.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/signup"
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition-all hover:bg-emerald-600"
            >
              <span>Unlock Access Now</span>
            </Link>
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-200 transition-all hover:bg-slate-800 hover:text-white"
            >
              <span>Sign In to Account</span>
            </Link>
          </div>
          
          <p className="mt-6 text-[10px] text-slate-500 font-semibold">
            Already subscribed? Membership plans start from $30 USD / month.
          </p>
        </div>
      </div>
    );
  }

  // Generate Trade Series from Mock
  const seriesData = generateTradeSeries(profile.reporter, profile.partner, profile.flow, profile.commodity);
  
  const activeReporterObj = COUNTRIES.find(c => c.code === profile.reporter);
  const activePartnerObj = COUNTRIES.find(c => c.code === profile.partner);
  const activeCommodityObj = HS_CODES.find(h => h.code === profile.commodity);

  // SVG dimensions
  const chartHeight = 220;
  const chartWidth = 580;
  const paddingLeft = 60;
  const paddingRight = 30;
  const paddingTop = 20;
  const paddingBottom = 40;

  const innerHeight = chartHeight - paddingTop - paddingBottom;
  const innerWidth = chartWidth - paddingLeft - paddingRight;

  const maxVal = seriesData.length > 0 ? Math.max(...seriesData.map(d => d.valueUSD)) * 1.15 : 100;
  const minVal = 0;

  const getX = (index: number) => {
    if (seriesData.length <= 1) return paddingLeft;
    return paddingLeft + (index / (seriesData.length - 1)) * innerWidth;
  };

  const getY = (value: number) => {
    return chartHeight - paddingBottom - ((value - minVal) / (maxVal - minVal)) * innerHeight;
  };

  const linePath = seriesData.map((p, idx) => `${idx === 0 ? "M" : "L"} ${getX(idx)} ${getY(p.valueUSD)}`).join(" ");
  const areaPath = seriesData.length > 0
    ? `${linePath} L ${getX(seriesData.length - 1)} ${getY(0)} L ${getX(0)} ${getY(0)} Z`
    : "";

  return (
    <div className="flex-1 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumbs */}
        <Link 
          href="/queries" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-500 transition-colors mb-6 group cursor-pointer"
        >
          <FiArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Query Builder</span>
        </Link>

        {/* Profile Title Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-slate-100 pb-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700 uppercase tracking-wide">
              Bilateral Trade Profile
            </span>
            <h1 className="mt-2 text-2xl font-black text-slate-900 tracking-tight sm:text-3xl">
              {profile.title}
            </h1>
            <p className="mt-1.5 text-xs text-slate-400 font-semibold max-w-2xl leading-relaxed">
              {profile.desc}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Direct customization deep-link */}
            <Link
              href={`/queries?reporter=${profile.reporter}&partner=${profile.partner}&commodity=${profile.commodity}&flow=${profile.flow}`}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs uppercase tracking-wider cursor-pointer"
            >
              <FiSliders className="h-4 w-4" />
              <span>Modify in Builder</span>
            </Link>
            
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <FiPrinter className="h-4 w-4" />
              <span>Print Profile</span>
            </button>
          </div>
        </div>

        {/* Dynamic Interactive SVG Chart */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                <FiActivity className="text-emerald-500" />
                Bespoke HS Aggregate Curve (2020 - 2025)
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5 font-semibold">
                Flow parameters: {profile.flow.toUpperCase()} | {activeReporterObj?.name} to {profile.partner === "WORLD" ? "World Total" : activePartnerObj?.name}
              </p>
            </div>
            
            <span className="rounded-xl bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-600 uppercase tracking-wide">
              {activeCommodityObj?.name.replace(/^\d+\s+/, "")}
            </span>
          </div>

          <div className="relative w-full max-w-2xl mx-auto">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto overflow-visible select-none">
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4882c0" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#4882c0" stopOpacity="0.00" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1.0].map((percent, idx) => {
                const value = minVal + percent * (maxVal - minVal);
                const y = getY(value);
                return (
                  <g key={idx}>
                    <line x1={paddingLeft} y1={y} x2={chartWidth - paddingRight} y2={y} stroke="#f1f5f9" strokeWidth="1.5" strokeDasharray="4 4" />
                    <text x={paddingLeft - 10} y={y + 4} textAnchor="end" className="text-[9px] font-bold fill-slate-400">
                      ${Math.round(value)}M
                    </text>
                  </g>
                );
              })}

              {/* X Axis years */}
              {seriesData.map((d, idx) => {
                const x = getX(idx);
                return (
                  <g key={idx}>
                    <line x1={x} y1={paddingTop} x2={x} y2={chartHeight - paddingBottom} stroke="#f8fafc" strokeWidth="1" />
                    <text x={x} y={chartHeight - paddingBottom + 20} textAnchor="middle" className="text-[10px] font-black fill-slate-400">
                      {d.year}
                    </text>
                  </g>
                );
              })}

              {/* Fill Gradient Area under line */}
              <path d={areaPath} fill="url(#areaGrad)" />

              {/* Smooth Line Path */}
              <path d={linePath} fill="none" stroke="#4882c0" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

              {/* Intersecting Hover Points */}
              {seriesData.map((d, idx) => {
                const x = getX(idx);
                const y = getY(d.valueUSD);
                const isHovered = hoveredPoint?.year === d.year;

                return (
                  <g 
                    key={idx}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredPoint(d)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  >
                    <circle 
                      cx={x} 
                      cy={y} 
                      r={isHovered ? 6 : 4} 
                      className={`transition-all duration-100 ${
                        isHovered 
                          ? "fill-emerald-500 stroke-white stroke-[2.5]" 
                          : "fill-white stroke-[#4882c0] stroke-[2]"
                      }`}
                    />
                  </g>
                );
              })}
            </svg>

            {/* SVG Tooltip popup overlay */}
            {hoveredPoint && (
              <div 
                className="absolute bg-slate-900 border border-slate-800 text-white rounded-lg p-3 text-xs shadow-xl animate-in fade-in duration-100"
                style={{
                  left: `${getX(seriesData.indexOf(hoveredPoint)) / chartWidth * 100}%`,
                  top: `${getY(hoveredPoint.valueUSD) / chartHeight * 100 - 32}%`,
                  transform: "translateX(-50%) translateY(-50%)"
                }}
              >
                <div className="font-bold flex items-center gap-1.5">
                  <FiCalendar className="text-emerald-400" />
                  <span>Year {hoveredPoint.year}</span>
                </div>
                <div className="mt-1 flex flex-col gap-0.5 text-slate-300 font-medium">
                  <span>Trade Value: <strong className="text-white">${hoveredPoint.valueUSD.toLocaleString()}M</strong></span>
                  <span>YoY Growth: <strong className={hoveredPoint.yoyGrowth >= 0 ? "text-emerald-400" : "text-rose-400"}>
                    {hoveredPoint.yoyGrowth >= 0 ? "+" : ""}{hoveredPoint.yoyGrowth}%
                  </strong></span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Data Table */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
              Bilateral customs data registries ({profile.metric})
            </h3>
          </div>

          <div className="p-6">
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 font-bold uppercase tracking-wider text-slate-400">
                    <th className="py-3 px-4">Year</th>
                    <th className="py-3 px-4">Flow Side</th>
                    <th className="py-3 px-4">Reporter Country</th>
                    <th className="py-3 px-4">Partner Country</th>
                    <th className="py-3 px-4">Trade Value (USD)</th>
                    <th className="py-3 px-4">Net Mass</th>
                    <th className="py-3 px-4 text-right">YoY Percentage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 font-semibold">
                  {seriesData.slice().reverse().map(d => (
                    <tr key={d.year} className="hover:bg-slate-50/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900">{d.year}</td>
                      <td className="py-3.5 px-4 capitalize">
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold ${
                          profile.flow === "export" ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"
                        }`}>
                          {profile.flow}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-extrabold text-slate-800">{activeReporterObj?.flag} {activeReporterObj?.name}</td>
                      <td className="py-3.5 px-4">{profile.partner === "WORLD" ? "🌐 World Total" : `${activePartnerObj?.flag} ${activePartnerObj?.name}`}</td>
                      <td className="py-3.5 px-4 text-slate-900">${d.valueUSD.toLocaleString()}M</td>
                      <td className="py-3.5 px-4">{(d.weightTons / 1000).toFixed(1)}k Tons</td>
                      <td className={`py-3.5 px-4 text-right font-black ${d.yoyGrowth >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                        {d.yoyGrowth >= 0 ? "+" : ""}{d.yoyGrowth}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
