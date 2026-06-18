"use client";

import React, { useState, useEffect } from "react";
import { FiFilter, FiActivity, FiDatabase, FiGrid, FiArrowRight, FiInfo, FiCalendar } from "react-icons/fi";

interface Tag {
  id: number;
  name: string;
}

interface DatasetItem {
  id: string;
  title: string;
  date: string;
  img: string;
}

export default function TrendEconomyHomePage() {
  const [selectedQueryType, setSelectedQueryType] = useState<number>(1); // 0 for own queries, 1 for databases
  const [selectedTags, setSelectedTags] = useState<number[]>([21, 80, 87]); // Default all selected
  const [datasets, setDatasets] = useState<DatasetItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [pageNumber, setPageNumber] = useState<number>(0);

  // Tags data
  const tags: Tag[] = [
    { id: 21, name: "Imports" },
    { id: 80, name: "Exports" },
    { id: 87, name: "Oil" }
  ];

  // Full datasets list
  const allDatasets: DatasetItem[] = [
    { id: "commodity_h2", title: "World Merchandise Exports and Imports by Commodity (HS)", date: "2024-11-07", img: "9050e58f70eb2ad6978e83cff355f38a/6538505bec6da7d90046d863d8821562.svg" },
    { id: "total_structure_h2", title: "Export and Import Structure by Country (HS)", date: "2024-01-28", img: "56356c35a342897221012d369b737ad0/dd3206d4a895430f2da69074c80ef65f.svg" },
    { id: "import_h2", title: "Merchandise Imports by Country (HS)", date: "2024-01-28", img: "97695d91d5c77c17da309d20b6435d07/6776a282815351c0b1b4ab3c828c0266.svg" },
    { id: "h2", title: "Annual International Trade Statistics by Country (HS)", date: "2024-01-28", img: "2962a276f36a93b0a349c5a047794434/789e96ea39c68e4a67d137274813ca12.svg" },
    { id: "export_h2", title: "Merchandise Exports by Country (HS)", date: "2024-01-28", img: "5f2ce6294367511f3b337bbc3a406129/6776a282815351c0b1b4ab3c828c0266.svg" },
    { id: "hhi_cr", title: "Geographic Diversification of Trade", date: "2022-12-04", img: "b6279ff2fe6e60f31885591c679dd0e3/6503acb4c10bfacac7a45e754fcfe9f2.svg" },
    { id: "trade_fr_national", title: "Foreign trade statistics of France", date: "2022-10-02", img: "45b672cc5f347033341871b675e0014b/40a5e11786da8ec9aef693271968a463.svg" },
    { id: "trade_br", title: "Brazil Foreign Trade Statistics", date: "2022-09-16", img: "58514c095210f037d489d336eb8cb05a/dffd6a50926db208e7115b6b217eed7c.svg" },
    { id: "trade_ar", title: "Argentina Foreign Trade Statistics Database", date: "2022-09-16", img: "48c698b3fda52ad06af4bb18458ec1c3/6da866d396fb7327dfd7ac5b3f9ee5b6.svg" },
    { id: "trade_my", title: "Foreign Trade Statistics of Malaysia", date: "2022-07-26", img: "2e205bf345434e2df378d5f8e0901500/a9dd5f15d197dc3fdc7c6c8f264a770c.svg" },
    { id: "hhi_rp", title: "Commodity diversification of trade", date: "2021-11-23", img: "df4060e947696f49b7d93842132ab455/08ea307a406ee803a1e3a443f511fe41.svg" },
    { id: "trade_ca", title: "Foreign Trade Statistics of Canada", date: "2021-09-26", img: "caca832c6c33fecf8a1b004b113aa88c/c94aa2829d45ce5effdcb11c54c6d6ad.svg" },
    { id: "hhi_pc", title: "Diversification of trade in the context of trade flows", date: "2018-12-09", img: "" },
    { id: "hhi_c", title: "Commodity Diversification of Trade by Country", date: "2018-12-08", img: "24ee55068e33f08c21db25afb12aa03d/91b8fc6b6122dfcd1713e27f26921f06.svg" },
    { id: "hhi_p", title: "Geographic Diversification of Trade by Country", date: "2018-12-07", img: "a56f46b41e8dafc70dff6b3dbcda56e8/7fab1bbe95058c61697304061c5a2978.svg" },
    { id: "trade_in", title: "Foreign trade statistics of India", date: "2018-10-21", img: "bfa386eeaffeb9736532ff8ad0d7bbbd/e8f9891036e9300252f79c1c44edb3a7.svg" },
    { id: "trade_th", title: "Thai Customs Trade Statistics", date: "2018-10-16", img: "73bbc73a4f0f6d77c2ca0f2a5263b6d1/0d8187e1db0c67fde5476f9754bf31d3.svg" }
  ];

  const toggleTag = (tagId: number) => {
    if (selectedTags.includes(tagId)) {
      setSelectedTags(selectedTags.filter(id => id !== tagId));
    } else {
      setSelectedTags([...selectedTags, tagId]);
    }
  };

  const loadMoreResults = () => {
    setIsLoading(true);
    setTimeout(() => {
      const start = pageNumber * 10;
      const end = start + 10;
      const newDatasets = allDatasets.slice(start, end);
      setDatasets(prev => [...prev, ...newDatasets]);
      setPageNumber(prev => prev + 1);
      setIsLoading(false);
      if (start + 10 >= allDatasets.length) {
        setHasMore(false);
      }
    }, 500);
  };

  useEffect(() => {
    loadMoreResults();
  }, []);

  return (
    <div className="flex-1 bg-slate-50/50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner Hero */}
        <div className="relative overflow-hidden rounded-3xl bg-emerald-950 px-6 py-10 text-white shadow-xl mb-10 sm:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-800 via-emerald-950 to-slate-950 opacity-95"></div>
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/20 backdrop-blur-md">
              <FiActivity className="h-3.5 w-3.5 animate-pulse" />
              TrendEconomy Interactive Explorer
            </span>
            <h1 className="mt-4 text-2xl font-black sm:text-3.5xl tracking-tight text-white leading-tight">
              Global Trade Intelligence & Macroeconomic Database
            </h1>
            <p className="mt-2 text-sm text-emerald-100/70 max-w-lg leading-relaxed">
              Explore aggregate trade series datasets, filter imports and exports dynamically, and build custom analytical reports.
            </p>
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          
          {/* Column 1: Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col gap-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <FiFilter className="h-4 w-4 text-emerald-600" />
                Filter by Tags
              </h2>
              <div className="flex flex-wrap gap-2 lg:flex-col">
                {tags.map(tag => {
                  const isSelected = selectedTags.includes(tag.id);
                  return (
                    <button
                      key={tag.id}
                      onClick={() => toggleTag(tag.id)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-semibold tracking-wide transition-all w-full text-left cursor-pointer ${
                        isSelected
                          ? "bg-emerald-50 border-emerald-300 text-emerald-700 font-bold"
                          : "border-slate-100 bg-slate-50/50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${isSelected ? "bg-emerald-600" : "bg-slate-300"}`}></span>
                        {tag.name}
                      </span>
                      <span className="text-[10px] text-slate-400">ID: {tag.id}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Column 2 & 3: Main Feed & Results */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Query Selector Tabs */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex border-b border-slate-100">
                <button
                  onClick={() => setSelectedQueryType(0)}
                  className={`flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    selectedQueryType === 0
                      ? "border-b-2 border-emerald-600 text-emerald-600"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <FiGrid className="h-4 w-4" />
                  My Queries
                </button>
                <button
                  onClick={() => setSelectedQueryType(1)}
                  className={`flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    selectedQueryType === 1
                      ? "border-b-2 border-emerald-600 text-emerald-600"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <FiDatabase className="h-4 w-4" />
                  Databases
                </button>
              </div>

              {/* Tag filters active indicator */}
              {selectedTags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5 items-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase mr-1">Active:</span>
                  {selectedTags.map(tagId => {
                    const tagObj = tags.find(t => t.id === tagId);
                    return (
                      <span
                        key={tagId}
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700"
                      >
                        {tagObj?.name}
                        <button
                          onClick={() => toggleTag(tagId)}
                          className="font-bold text-emerald-500 hover:text-emerald-800 ml-1 cursor-pointer"
                        >
                          ×
                        </button>
                      </span>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Results Grid */}
            <div className="space-y-4 min-h-[300px]">
              {datasets.length === 0 && !isLoading ? (
                <div className="py-20 text-center text-slate-400">No records found.</div>
              ) : (
                datasets.map((dataset) => (
                  <div
                    key={dataset.id}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:border-emerald-200 hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0 pr-4">
                        <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700 uppercase tracking-wider">
                          {selectedQueryType === 0 ? "Saved Query" : "Public Registry"}
                        </span>
                        <h3 className="mt-2 font-bold text-slate-900 text-[14.5px] group-hover:text-emerald-700 transition-colors leading-snug">
                          {dataset.title}
                        </h3>
                        <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-400 font-semibold">
                          <FiCalendar className="h-3 w-3" />
                          <span>Last Updated: {dataset.date}</span>
                        </div>
                      </div>
                      <span className="rounded-full bg-slate-50 p-1.5 text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors shrink-0">
                        <FiArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                ))
              )}

              {/* Load More Button */}
              {hasMore && !isLoading && (
                <div className="text-center pt-2">
                  <button
                    onClick={loadMoreResults}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-250 hover:bg-emerald-700 hover:shadow-xs active:bg-emerald-800 cursor-pointer"
                  >
                    Load More Results
                  </button>
                </div>
              )}

              {/* Loading Anim */}
              {isLoading && (
                <div className="flex justify-center py-6">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "0s" }}></span>
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "0.15s" }}></span>
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "0.3s" }}></span>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Column 4: Right Sidebar - Info & Stats */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col gap-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <FiInfo className="h-4 w-4 text-emerald-600" />
                Explorer Info
              </h2>
              <div className="space-y-3.5">
                <div className="flex items-center justify-between border-b border-slate-50 pb-2">
                  <span className="text-[11px] text-slate-400 font-medium">Dataset Type:</span>
                  <span className="text-[11px] font-bold text-slate-700 uppercase">
                    {selectedQueryType === 0 ? "Personal" : "Global"}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-50 pb-2">
                  <span className="text-[11px] text-slate-400 font-medium">Active Filters:</span>
                  <span className="text-[11px] font-bold text-slate-700">{selectedTags.length} tags</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium">Rendered Cards:</span>
                  <span className="text-[11px] font-bold text-emerald-600">{datasets.length} series</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}