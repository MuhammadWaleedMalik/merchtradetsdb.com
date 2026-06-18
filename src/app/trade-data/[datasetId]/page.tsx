"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  FiFileText, 
  FiGlobe, 
  FiTrendingUp, 
  FiDownload, 
  FiArrowLeft, 
  FiCalendar, 
  FiActivity, 
  FiInfo,
  FiArrowUpRight,
  FiArrowDownRight
} from "react-icons/fi";

interface DatasetDetails {
  title: string;
  category: string;
  range: string;
  desc: string;
  metrics: string[];
}

const DATASETS_MAP: Record<string, DatasetDetails> = {
  "commodity-hs": {
    title: "World Merchandise Exports and Imports by Commodity (HS)",
    category: "HS Commodities Classification",
    range: "2002 - 2023",
    desc: "Bilateral trade values and volumes reported annually and monthly by commodities structured by HS (Harmonized System).",
    metrics: ["Imports Value (USD)", "Exports Value (USD)", "Quantity (Units)", "Net Weight (Tons)"]
  },
  "exports-hs": {
    title: "Merchandise Exports by Country (HS)",
    category: "Bilateral Export Flows",
    range: "2002 - 2023",
    desc: "Detailed registry of global merchandise exports, matching reporting countries with their partner destinations.",
    metrics: ["FOB Export Value (USD)", "Growth Rate YoY", "Share of Global Trade"]
  },
  "imports-hs": {
    title: "Merchandise Imports by Country (HS)",
    category: "Bilateral Import Flows",
    range: "2002 - 2023",
    desc: "Customs registries of merchandise imports, tracking CIF values, tariff lines, and partner source regions.",
    metrics: ["CIF Import Value (USD)", "Weighted Average Tariffs", "Domestic vs Re-imports"]
  },
  "structure-hs": {
    title: "Export and Import Structure by Country (HS)",
    category: "Macroeconomic Structures",
    range: "2002 - 2023",
    desc: "A structural breakdown comparing total imports against total exports to discover trade imbalances and value-added indicators.",
    metrics: ["Trade Balances (USD)", "Structural Index Ratio", "Primary vs Secondary Share"]
  },
  "geo-diversification-country": {
    title: "Geographic Diversification of Trade by Country",
    category: "Herfindahl-Hirschman (HHI) Indexes",
    range: "2002 - 2017",
    desc: "Measures market concentration and geographic diversification of trade partner countries to identify supply dependencies.",
    metrics: ["Geographic HHI Index", "Concentration Ratio CR3", "Market Spread Index"]
  },
  "geo-diversification-global": {
    title: "Geographic Diversification of Trade",
    category: "Global Aggregates",
    range: "2002 - 2022",
    desc: "A macro view tracking global geographic trade concentrations across all reporting sovereign nations.",
    metrics: ["Global Mean Geographic HHI", "Interquartile HHI Range", "Volatility Coefficient"]
  },
  "commodity-diversification-country": {
    title: "Commodity Diversification of Trade by Country",
    category: "Herfindahl-Hirschman (HHI) Indexes",
    range: "2002 - 2017",
    desc: "Measures how evenly distributed a country's trade is across different HS commodity classes.",
    metrics: ["Commodity HHI Index", "Commodity Concentration CR5", "Diversity Spread Factor"]
  },
  "commodity-diversification-global": {
    title: "Commodity diversification of trade",
    category: "Global Aggregates",
    range: "2002 - 2022",
    desc: "Tracking changes in international manufacturing, energy, and agricultural trade concentration aggregates.",
    metrics: ["Global Commodity Concentration Ratio", "Diversification Trend Factor", "Global Commodity Spread"]
  }
};

export default function DatasetSubpage() {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Synchronously parse datasetId from path
  const datasetId = pathname.split("/").pop() || "";
  const info = DATASETS_MAP[datasetId] || {
    title: "Macroeconomic Merchandise Data Catalog",
    category: "Macro Data Registries",
    range: "2002 - 2025",
    desc: "Statistical indices measuring global value-added, trade balances, and volume indices.",
    metrics: ["Trade Values", "Volumes Tons", "YoY Percent Changes"]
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
            Protected Statistics Catalog
          </span>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Verify Membership to Explore
          </h2>
          <p className="mt-3 text-xs text-slate-400 font-semibold leading-relaxed">
            The Merchandise Trade Availability country matrix and data registries require an active MerchTradetsDb account. Unlock complete geographic and commodity diversification datasets.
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

  // Generate Mock Chart Coordinates
  const chartPoints = [
    { year: 2018, val: 420 },
    { year: 2019, val: 480 },
    { year: 2020, val: 390 },
    { year: 2021, val: 560 },
    { year: 2022, val: 680 },
    { year: 2023, val: 710 },
    { year: 2024, val: 790 },
    { year: 2025, val: 850 }
  ];

  const chartHeight = 150;
  const chartWidth = 500;
  const paddingX = 40;
  const paddingY = 20;

  const minVal = 300;
  const maxVal = 900;

  const getX = (index: number) => {
    return paddingX + (index / (chartPoints.length - 1)) * (chartWidth - paddingX * 2);
  };

  const getY = (val: number) => {
    return chartHeight - paddingY - ((val - minVal) / (maxVal - minVal)) * (chartHeight - paddingY * 2);
  };

  const linePath = chartPoints.map((p, idx) => `${idx === 0 ? "M" : "L"} ${getX(idx)} ${getY(p.val)}`).join(" ");

  // Grid rows
  const mockTableData = [
    { year: 2024, reporter: "United States", flow: "Exports", val: "$1,850.4B", weight: "24.5M Tons", status: "Verified" },
    { year: 2024, reporter: "Germany", flow: "Exports", val: "$1,620.1B", weight: "18.2M Tons", status: "Verified" },
    { year: 2024, reporter: "China", flow: "Exports", val: "$3,120.5B", weight: "45.0M Tons", status: "Verified" },
    { year: 2024, reporter: "Japan", flow: "Imports", val: "$820.7B", weight: "12.8M Tons", status: "Verified" },
    { year: 2024, reporter: "United Kingdom", flow: "Imports", val: "$790.3B", weight: "9.5M Tons", status: "Verified" },
    { year: 2024, reporter: "France", flow: "Exports", val: "$640.2B", weight: "8.1M Tons", status: "Verified" },
    { year: 2024, reporter: "India", flow: "Imports", val: "$670.5B", weight: "15.0M Tons", status: "Verified" }
  ];

  const filteredRows = mockTableData.filter(r => 
    r.reporter.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.flow.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <Link 
          href="/trade-data" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-500 transition-colors mb-6 group cursor-pointer"
        >
          <FiArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Data Catalog</span>
        </Link>

        {/* Dynamic Title Header */}
        <div className="border-b border-slate-100 pb-6 mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700 uppercase tracking-wide">
            {info.category}
          </span>
          <h1 className="mt-3 text-2xl font-black text-slate-900 tracking-tight sm:text-3xl leading-tight">
            {info.title}
          </h1>
          <p className="mt-2 text-sm text-slate-400 max-w-2xl leading-relaxed font-semibold">
            {info.desc}
          </p>
        </div>

        {/* Top Split View: Chart & Metrics */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 mb-12">
          
          {/* Chart Panel */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                  <FiActivity className="text-emerald-500" />
                  Aggregate Trend Curve ({info.range})
                </h3>
              </div>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
                Mock Index Values
              </span>
            </div>

            {/* Custom SVG Line Chart */}
            <div className="relative w-full pt-4">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto overflow-visible select-none">
                {/* Grid Lines */}
                {[0, 0.5, 1.0].map((percent, idx) => {
                  const val = minVal + percent * (maxVal - minVal);
                  const y = getY(val);
                  return (
                    <line 
                      key={idx} 
                      x1={paddingX} 
                      y1={y} 
                      x2={chartWidth - paddingX} 
                      y2={y} 
                      stroke="#f1f5f9" 
                      strokeWidth="1.5" 
                      strokeDasharray="4 4" 
                    />
                  );
                })}

                {/* Main Path */}
                <path d={linePath} fill="none" stroke="#4882c0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                {/* Hotspot Hover Dots */}
                {chartPoints.map((p, idx) => {
                  const x = getX(idx);
                  const y = getY(p.val);
                  const isHovered = hoveredIndex === idx;

                  return (
                    <g 
                      key={idx}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className="cursor-pointer"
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

              {/* Float Tooltip */}
              {hoveredIndex !== null && (
                <div 
                  className="absolute bg-slate-900 border border-slate-800 text-white rounded-lg p-2.5 text-[10px] shadow-xl animate-in fade-in duration-100"
                  style={{
                    left: `${getX(hoveredIndex) / chartWidth * 100}%`,
                    top: `${getY(chartPoints[hoveredIndex].val) / chartHeight * 100 - 24}%`,
                    transform: "translateX(-50%) translateY(-50%)"
                  }}
                >
                  <div className="font-bold">Year {chartPoints[hoveredIndex].year}</div>
                  <div className="mt-0.5 text-slate-300">Index: {chartPoints[hoveredIndex].val} points</div>
                </div>
              )}
            </div>
          </div>

          {/* Metrics Sheet */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5 mb-4">
                <FiInfo className="text-emerald-500" />
                DSD Schema Parameters
              </h3>
              <p className="text-[11px] text-slate-400 font-semibold leading-relaxed mb-5">
                Statistical measurements mapped inside this database dimension node:
              </p>
              
              <ul className="space-y-3">
                {info.metrics.map((metric, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-600 font-bold bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-100">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6">
              <button 
                onClick={() => alert("Excel export initiated!")}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-slate-800 cursor-pointer"
              >
                <FiDownload className="h-4 w-4" />
                <span>Export Dataset (XLSX)</span>
              </button>
            </div>

          </div>

        </div>

        {/* Lower Section: Real-time manifest grid */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 bg-slate-50/50 px-6 py-4 gap-4">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
              Verified Reporting Logs (2024)
            </h3>
            
            {/* Search filter */}
            <div className="relative max-w-xs w-full">
              <input 
                type="text" 
                placeholder="Search reporter..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-1.5 px-3 text-xs font-semibold text-slate-700 outline-hidden transition-all focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="p-6">
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 font-bold uppercase tracking-wider text-slate-400">
                    <th className="py-3 px-4">Year</th>
                    <th className="py-3 px-4">Reporter Sovereign</th>
                    <th className="py-3 px-4">Flow Side</th>
                    <th className="py-3 px-4">Estimated Value</th>
                    <th className="py-3 px-4">Net Mass</th>
                    <th className="py-3 px-4 text-right">Data Quality</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 font-semibold">
                  {filteredRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="py-3.5 px-4 font-bold text-slate-900">{row.year}</td>
                      <td className="py-3.5 px-4 font-extrabold text-slate-800">{row.reporter}</td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold ${
                          row.flow === "Exports" ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"
                        }`}>
                          {row.flow}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-900">{row.val}</td>
                      <td className="py-3.5 px-4">{row.weight}</td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-100 px-2 py-0.5 text-[9px] text-emerald-700 font-bold">
                          <FiCheckCircle className="h-3 w-3" />
                          <span>{row.status}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredRows.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400 font-bold">
                        No sovereign registries match your search keyword.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

// Inline helper for check circle
function FiCheckCircle(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
