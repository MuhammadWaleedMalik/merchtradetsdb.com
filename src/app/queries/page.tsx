"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  FiLayers,
  FiGlobe,
  FiTrendingUp,
  FiArrowUpRight,
  FiArrowDownRight,
  FiCalendar,
  FiActivity,
  FiGrid,
  FiDownload,
  FiPrinter,
  FiRefreshCw
} from "react-icons/fi";
import { COUNTRIES, HS_CODES, generateTradeSeries, TradeDataPoint } from "@/data/tradeDataMock";

function QueriesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  // Sync session state on load
  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsAuthenticated(!!user);
  }, []);

  // Route state initializers
  const initialReporter = searchParams.get("reporter") || "US";
  const initialPartner = searchParams.get("partner") || "CN";
  const initialCommodity = searchParams.get("commodity") || "2709";
  const initialFlow = (searchParams.get("flow") as "import" | "export") || "export";

  // Form States
  const [reporter, setReporter] = useState(initialReporter);
  const [partner, setPartner] = useState(initialPartner);
  const [commodity, setCommodity] = useState(initialCommodity);
  const [flow, setFlow] = useState<"import" | "export">(initialFlow);

  // Visualization States
  const [viewType, setViewType] = useState<"line" | "bar" | "table">("line");
  const [hoveredPoint, setHoveredPoint] = useState<TradeDataPoint | null>(null);

  // Data Series State
  const [seriesData, setSeriesData] = useState<TradeDataPoint[]>([]);

  useEffect(() => {
    // Generate trade statistics series based on inputs
    const data = generateTradeSeries(reporter, partner, flow, commodity);
    setSeriesData(data);
  }, [reporter, partner, flow, commodity]);

  // Sync with search queries when they change in URL
  useEffect(() => {
    const r = searchParams.get("reporter");
    const p = searchParams.get("partner");
    const c = searchParams.get("commodity");
    const f = searchParams.get("flow") as "import" | "export";

    if (r) setReporter(r);
    if (p) setPartner(p);
    if (c) setCommodity(c);
    if (f) setFlow(f);
  }, [searchParams]);

  // URL Syncer helper
  const handleQueryUpdate = (newReporter: string, newPartner: string, newCommodity: string, newFlow: "import" | "export") => {
    router.push(`/queries?reporter=${newReporter}&partner=${newPartner}&commodity=${newCommodity}&flow=${newFlow}`, { scroll: false });
  };

  const activeReporterObj = COUNTRIES.find(c => c.code === reporter);
  const activePartnerObj = COUNTRIES.find(c => c.code === partner);
  const activeCommodityObj = HS_CODES.find(h => h.code === commodity);

  // Stats calculation (using 2025 as current year)
  const currentYearData = seriesData.find(d => d.year === 2025) || seriesData[seriesData.length - 1];
  const prevYearData = seriesData.find(d => d.year === 2024);

  const totalValue = currentYearData ? currentYearData.valueUSD : 0;
  const growthRate = currentYearData ? currentYearData.yoyGrowth : 0;
  const totalWeight = currentYearData ? currentYearData.weightTons : 0;
  const avgUnitValue = currentYearData ? currentYearData.unitValue : 0;

  // Chart coordinates drawing helpers
  const chartHeight = 240;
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

  // Generate SVG paths
  const linePath = seriesData
    .map((point, index) => `${index === 0 ? "M" : "L"} ${getX(index)} ${getY(point.valueUSD)}`)
    .join(" ");

  // Gradient area SVG path
  const areaPath = seriesData.length > 0
    ? `${linePath} L ${getX(seriesData.length - 1)} ${getY(0)} L ${getX(0)} ${getY(0)} Z`
    : "";

  if (!isAuthenticated) {
    return (
      <div className="flex-1 bg-slate-950 py-20 flex items-center justify-center relative overflow-hidden min-h-[70vh]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="mx-auto max-w-md px-6 text-center z-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-lg animate-pulse mb-6">
            <svg
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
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
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition-all hover:bg-emerald-700 active:bg-emerald-800"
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

  return (
    <div className="flex-1 bg-slate-50/50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title header */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-5 mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <FiActivity className="text-emerald-600 h-6 w-6" />
              Dynamic Trade Query Builder
            </h1>
            <p className="text-xs text-slate-500 mt-1">Configure parameters to analyze bilateral trade flows and trends</p>
          </div>
          
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => handleQueryUpdate("US", "CN", "2709", "export")}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <FiRefreshCw className="h-3.5 w-3.5" />
              Reset Query
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <FiPrinter className="h-3.5 w-3.5" />
              Print
            </button>
          </div>
        </div>

        {/* Query form panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs mb-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            
            {/* Flow selection */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Trade Flow</label>
              <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
                <button
                  onClick={() => { setFlow("export"); handleQueryUpdate(reporter, partner, commodity, "export"); }}
                  className={`rounded-lg py-1.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                    flow === "export"
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  Exports
                </button>
                <button
                  onClick={() => { setFlow("import"); handleQueryUpdate(reporter, partner, commodity, "import"); }}
                  className={`rounded-lg py-1.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                    flow === "import"
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  Imports
                </button>
              </div>
            </div>

            {/* Reporter Selection */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Reporter Country</label>
              <div className="relative">
                <select
                  value={reporter}
                  onChange={(e) => { setReporter(e.target.value); handleQueryUpdate(e.target.value, partner, commodity, flow); }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-3.5 pr-8 text-sm font-medium text-slate-800 outline-hidden transition-all focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500"
                >
                  {COUNTRIES.map(c => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Partner Selection */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Partner Country</label>
              <div className="relative">
                <select
                  value={partner}
                  onChange={(e) => { setPartner(e.target.value); handleQueryUpdate(reporter, e.target.value, commodity, flow); }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-3.5 pr-8 text-sm font-medium text-slate-800 outline-hidden transition-all focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="WORLD">🌐 World Total</option>
                  {COUNTRIES.filter(c => c.code !== reporter).map(c => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Commodity Selection */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Commodity (HS Code)</label>
              <div className="relative">
                <select
                  value={commodity}
                  onChange={(e) => { setCommodity(e.target.value); handleQueryUpdate(reporter, partner, e.target.value, flow); }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-3.5 pr-8 text-sm font-medium text-slate-800 outline-hidden transition-all focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500"
                >
                  {HS_CODES.filter(h => h.level === 3).map(h => (
                    <option key={h.code} value={h.code}>
                      {h.code} - {h.name.replace(/^\d+\s+/, "")}
                    </option>
                  ))}
                </select>
              </div>
            </div>

          </div>
        </div>

        {/* Statistics highlights cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          
          {/* Card 1: Value */}
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">Total Traded Value (2025)</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-black text-slate-900">${totalValue.toLocaleString()}M</span>
              <span className="text-xs text-slate-400 font-semibold">USD</span>
            </div>
            <div className="mt-3 flex items-center gap-1">
              <span className="text-[11px] text-slate-500">Value of {flow === "export" ? "exports" : "imports"} in 2025</span>
            </div>
          </div>

          {/* Card 2: Growth */}
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">YoY Growth (2025)</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className={`text-2xl font-black ${growthRate >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                {growthRate >= 0 ? "+" : ""}{growthRate}%
              </span>
            </div>
            <div className="mt-3 flex items-center gap-1">
              {growthRate >= 0 ? (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                  <FiArrowUpRight className="h-3 w-3" /> Trade Surge
                </span>
              ) : (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                  <FiArrowDownRight className="h-3 w-3" /> Trade Contraction
                </span>
              )}
            </div>
          </div>

          {/* Card 3: Weight */}
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">Total Net Weight (2025)</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-black text-slate-900">{(totalWeight / 1000).toFixed(1)}k</span>
              <span className="text-xs text-slate-400 font-semibold">Metric Tons</span>
            </div>
            <div className="mt-3 flex items-center gap-1">
              <span className="text-[11px] text-slate-500">Derived from customs manifests</span>
            </div>
          </div>

          {/* Card 4: Avg Price */}
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">Average Unit Value (2025)</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-black text-slate-900">${avgUnitValue.toFixed(2)}</span>
              <span className="text-xs text-slate-400 font-semibold">USD/unit</span>
            </div>
            <div className="mt-3 flex items-center gap-1">
              <span className="text-[11px] text-slate-500">Calculated value per items shipped</span>
            </div>
          </div>

        </div>

        {/* Display Container: Chart and Table */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          
          {/* Tabs header */}
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Display Mode</span>
              <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5">
                <button
                  onClick={() => setViewType("line")}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    viewType === "line"
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  Line Chart
                </button>
                <button
                  onClick={() => setViewType("bar")}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    viewType === "bar"
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  Bar Chart
                </button>
                <button
                  onClick={() => setViewType("table")}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    viewType === "table"
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  Data Table
                </button>
              </div>
            </div>

            <div className="text-xs font-medium text-slate-500">
              {flow === "export" ? "Exports from" : "Imports by"} <span className="font-bold text-slate-800">{activeReporterObj?.name}</span> {flow === "export" ? "to" : "from"} <span className="font-bold text-slate-800">{partner === "WORLD" ? "World Total" : activePartnerObj?.name}</span>
            </div>
          </div>

          <div className="p-6 bg-white flex flex-col items-center justify-center">
            {seriesData.length === 0 ? (
              <div className="py-20 text-center text-slate-400">Loading statistical datasets...</div>
            ) : viewType === "line" ? (
              
              /* Bespoke SVG Line Chart */
              <div className="relative w-full max-w-2xl">
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="w-full h-auto overflow-visible select-none"
                >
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
                        <line
                          x1={paddingLeft}
                          y1={y}
                          x2={chartWidth - paddingRight}
                          y2={y}
                          stroke="#f1f5f9"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                        />
                        <text
                          x={paddingLeft - 10}
                          y={y + 4}
                          textAnchor="end"
                          className="text-[10px] font-semibold fill-slate-400"
                        >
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
                        <line
                          x1={x}
                          y1={paddingTop}
                          x2={x}
                          y2={chartHeight - paddingBottom}
                          stroke="#f8fafc"
                          strokeWidth="1"
                        />
                        <text
                          x={x}
                          y={chartHeight - paddingBottom + 20}
                          textAnchor="middle"
                          className="text-[10px] font-bold fill-slate-400"
                        >
                          {d.year}
                        </text>
                      </g>
                    );
                  })}

                  {/* Fill Gradient Area under line */}
                  <path d={areaPath} fill="url(#areaGrad)" />

                  {/* Smooth Line Path */}
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#4882c0"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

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
                              : "fill-white stroke-emerald-500 stroke-[2]"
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
            ) : viewType === "bar" ? (
              
              /* Bespoke SVG Bar Chart */
              <div className="relative w-full max-w-2xl">
                <svg
                  viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                  className="w-full h-auto overflow-visible select-none"
                >
                  {/* Grid Lines */}
                  {[0, 0.25, 0.5, 0.75, 1.0].map((percent, idx) => {
                    const value = minVal + percent * (maxVal - minVal);
                    const y = getY(value);
                    return (
                      <g key={idx}>
                        <line
                          x1={paddingLeft}
                          y1={y}
                          x2={chartWidth - paddingRight}
                          y2={y}
                          stroke="#f1f5f9"
                          strokeWidth="1.5"
                        />
                        <text
                          x={paddingLeft - 10}
                          y={y + 4}
                          textAnchor="end"
                          className="text-[10px] font-semibold fill-slate-400"
                        >
                          ${Math.round(value)}M
                        </text>
                      </g>
                    );
                  })}

                  {/* Draw bars */}
                  {seriesData.map((d, idx) => {
                    const x = getX(idx);
                    const y = getY(d.valueUSD);
                    const zeroY = getY(0);
                    const barWidth = 24;
                    const isHovered = hoveredPoint?.year === d.year;

                    return (
                      <g
                        key={idx}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredPoint(d)}
                        onMouseLeave={() => setHoveredPoint(null)}
                      >
                        <rect
                          x={x - barWidth / 2}
                          y={y}
                          width={barWidth}
                          height={Math.max(2, zeroY - y)}
                          rx="4"
                          className={`transition-colors duration-100 ${
                            isHovered ? "fill-emerald-500" : "fill-emerald-600/70"
                          }`}
                        />
                        <text
                          x={x}
                          y={chartHeight - paddingBottom + 20}
                          textAnchor="middle"
                          className="text-[10px] font-bold fill-slate-400"
                        >
                          {d.year}
                        </text>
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
            ) : (
              
              /* Data Table Mode */
              <div className="w-full overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-3 px-4">Year</th>
                      <th className="py-3 px-4">Flow</th>
                      <th className="py-3 px-4">Value (USD)</th>
                      <th className="py-3 px-4">Net Weight</th>
                      <th className="py-3 px-4">Quantity</th>
                      <th className="py-3 px-4">Avg Unit Price</th>
                      <th className="py-3 px-4 text-right">YoY Growth</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                    {seriesData.slice().reverse().map(d => (
                      <tr key={d.year} className="hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-bold text-slate-900">{d.year}</td>
                        <td className="py-3 px-4 capitalize">
                          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            flow === "export" ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"
                          }`}>
                            {flow}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-900">${d.valueUSD.toLocaleString()}M</td>
                        <td className="py-3 px-4">{d.weightTons.toLocaleString()} Tons</td>
                        <td className="py-3 px-4">{d.quantityUnits.toLocaleString()} units</td>
                        <td className="py-3 px-4">${d.unitValue.toFixed(2)}</td>
                        <td className={`py-3 px-4 text-right font-bold ${d.yoyGrowth >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                          {d.yoyGrowth >= 0 ? "+" : ""}{d.yoyGrowth}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Pre-built profiles section */}
        <div className="mt-12">
          <h2 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2 mb-2">
            <FiLayers className="text-emerald-500 h-4.5 w-4.5" />
            Macroeconomic Trade Profiles
          </h2>
          <p className="text-xs text-slate-400 font-semibold mb-6">
            Explore ready-made analytical databases compiled for major industry and energy sectors
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { id: "energy-products", title: "Energy Products Bilateral Trade Profile", desc: "Crude petroleum, petroleum gases, and related mineral hydrocarbons.", tag: "Mineral Fuels" },
              { id: "agricultural-trade", title: "Agricultural Trade Bilateral Flow Profile", desc: "Oil seeds, soybeans, and heavy South American agricultural exports.", tag: "Agriculture" },
              { id: "manufacturing-tech", title: "Manufacturing & High-Tech Components", desc: "Industrial motor cars, heavy vehicular components, and electrical assemblies.", tag: "Automotive" }
            ].map(profile => (
              <Link
                key={profile.id}
                href={`/queries/${profile.id}`}
                className="group block rounded-2xl border border-slate-200 bg-white p-5 hover:border-emerald-200 hover:bg-emerald-50/10 transition-all duration-200 cursor-pointer"
              >
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700 uppercase tracking-wide">
                  {profile.tag}
                </span>
                <h3 className="mt-3 text-xs font-black text-slate-800 group-hover:text-emerald-700 transition-colors leading-snug">
                  {profile.title}
                </h3>
                <p className="mt-1.5 text-[11px] text-slate-400 font-semibold leading-relaxed">
                  {profile.desc}
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-[10px] font-extrabold text-emerald-600 uppercase tracking-wider">
                  <span>Explore Profile</span>
                  <svg className="h-3 w-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default function QueriesPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center bg-slate-50 py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-emerald-600"></div>
          <span className="text-xs font-semibold text-slate-500">Retrieving Statistical Datasets...</span>
        </div>
      </div>
    }>
      <QueriesContent />
    </Suspense>
  );
}
