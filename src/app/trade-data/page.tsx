"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FiCalendar, FiDatabase, FiTrendingUp, FiActivity, FiGlobe, FiInfo } from "react-icons/fi";

interface DatasetItem {
  id: string;
  title: string;
  period: string;
  img: string;
}

interface CountryItem {
  name: string;
  unAnnual: string;
  unMonthly: string;
  natAnnual: string;
  natMonthly: string;
  forecast: string;
}

export default function TrendEconomyTradePage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [leftDatasets, setLeftDatasets] = useState<DatasetItem[]>([]);
  const [rightDatasets, setRightDatasets] = useState<DatasetItem[]>([]);
  const [isLeftLoading, setIsLeftLoading] = useState<boolean>(true);
  const [isRightLoading, setIsRightLoading] = useState<boolean>(true);

  // Sync session state on load
  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsAuthenticated(!!user);
  }, []);

  // Country data for the main table
  const countries: CountryItem[] = [
    { name: "Brazil", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "2021", natMonthly: "2022-08", forecast: "2021-12" },
    { name: "Argentina", unAnnual: "2023", unMonthly: "2024-03", natAnnual: "2021", natMonthly: "2022-06", forecast: "2021-12" },
    { name: "France", unAnnual: "2023", unMonthly: "2024-02", natAnnual: "2021", natMonthly: "2022-05", forecast: "2021-12" },
    { name: "Malaysia", unAnnual: "2023", unMonthly: "2024-07", natAnnual: "2021", natMonthly: "2022-05", forecast: "2021-12" },
    { name: "Canada", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "2020", natMonthly: "2021-07", forecast: "2020-12" },
    { name: "India", unAnnual: "2023", unMonthly: "2024-06", natAnnual: "", natMonthly: "2018-06", forecast: "" },
    { name: "Thailand", unAnnual: "2023", unMonthly: "2024-07", natAnnual: "2017", natMonthly: "2018-06", forecast: "2019-12" },
    { name: "Afghanistan", unAnnual: "2019", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Albania", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Algeria", unAnnual: "2017", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Andorra", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Angola", unAnnual: "2023", unMonthly: "2024-06", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Antigua and Barbuda", unAnnual: "2023", unMonthly: "2024-01", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Armenia", unAnnual: "2023", unMonthly: "2024-07", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Aruba", unAnnual: "2023", unMonthly: "2019-03", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Australia", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Austria", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Azerbaijan", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Bahrain", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Bangladesh", unAnnual: "2015", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Barbados", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Belarus", unAnnual: "2021", unMonthly: "2022-03", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Belgium", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Belize", unAnnual: "2023", unMonthly: "2024-10", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Benin", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Bermuda", unAnnual: "2022", unMonthly: "2022-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Bhutan", unAnnual: "2012", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Bolivia", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Bosnia and Herzegovina", unAnnual: "2023", unMonthly: "2024-06", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Botswana", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Brunei", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Bulgaria", unAnnual: "2023", unMonthly: "2024-06", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Burkina Faso", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Burundi", unAnnual: "2022", unMonthly: "2022-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Cabo Verde", unAnnual: "2023", unMonthly: "2024-04", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Cambodia", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Cameroon", unAnnual: "2018", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Cayman Islands", unAnnual: "2021", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Central African Republic", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Chile", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "China", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "China, Macao SAR", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Colombia", unAnnual: "2023", unMonthly: "2024-02", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Comoros", unAnnual: "2021", unMonthly: "2019-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Congo", unAnnual: "2021", unMonthly: "2019-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Cook Islands", unAnnual: "2008", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Costa Rica", unAnnual: "2023", unMonthly: "2020-03", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Côte d`Ivoire", unAnnual: "2023", unMonthly: "2019-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Croatia", unAnnual: "2023", unMonthly: "2024-07", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Cuba", unAnnual: "2006", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Cyprus", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Czech Republic", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Denmark", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Djibouti", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Dominica", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Dominican Republic", unAnnual: "2023", unMonthly: "2023-03", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Ecuador", unAnnual: "2023", unMonthly: "2022-01", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Egypt", unAnnual: "2023", unMonthly: "2024-07", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "El Salvador", unAnnual: "2023", unMonthly: "2024-07", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Estonia", unAnnual: "2023", unMonthly: "2024-07", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Ethiopia", unAnnual: "2023", unMonthly: "2018-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "European Union", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Faroe Islands", unAnnual: "2009", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Federated States of Micronesia", unAnnual: "2013", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Fiji", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Finland", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Fmr Sudan (before 2011)", unAnnual: "2011", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "French Polynesia", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Gabon", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Gambia", unAnnual: "2023", unMonthly: "2020-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Georgia", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Germany", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Ghana", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Greece", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Greenland", unAnnual: "2018", unMonthly: "2018-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Guatemala", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Guinea", unAnnual: "2016", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Guyana", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Honduras", unAnnual: "2023", unMonthly: "2017-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Hong Kong", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Hungary", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Iceland", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Indonesia", unAnnual: "2023", unMonthly: "2024-05", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Iran", unAnnual: "2018", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Iraq", unAnnual: "2016", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Ireland", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Israel", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Italy", unAnnual: "2023", unMonthly: "2024-07", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Jamaica", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Japan", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Jordan", unAnnual: "2023", unMonthly: "2022-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Kazakhstan", unAnnual: "2023", unMonthly: "2024-02", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Kenya", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Kiribati", unAnnual: "2020", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Korea", unAnnual: "2022", unMonthly: "2022-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Kuwait", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Kyrgyz Republic", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Laos", unAnnual: "2021", unMonthly: "2019-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Latvia", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Lebanon", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Lesotho", unAnnual: "2023", unMonthly: "2021-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Libya", unAnnual: "2019", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Lithuania", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Luxembourg", unAnnual: "2023", unMonthly: "2024-07", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Madagascar", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Malawi", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Maldives", unAnnual: "2023", unMonthly: "2018-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Mali", unAnnual: "2019", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Malta", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Mauritania", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Mauritius", unAnnual: "2023", unMonthly: "2024-04", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Mayotte", unAnnual: "2009", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Mexico", unAnnual: "2023", unMonthly: "2024-07", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Moldova", unAnnual: "2023", unMonthly: "2024-06", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Mongolia", unAnnual: "2022", unMonthly: "2021-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Montenegro", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Montserrat", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Morocco", unAnnual: "2023", unMonthly: "2024-03", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Mozambique", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Myanmar", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Namibia", unAnnual: "2023", unMonthly: "2024-01", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Nepal", unAnnual: "2022", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Netherlands", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Netherlands Antilles", unAnnual: "2008", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "New Caledonia", unAnnual: "2015", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "New Zealand", unAnnual: "2023", unMonthly: "2024-09", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Nicaragua", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Niger", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Nigeria", unAnnual: "2023", unMonthly: "2024-03", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "North Macedonia", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Norway", unAnnual: "2023", unMonthly: "2024-08", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Oman", unAnnual: "2023", unMonthly: "2023-12", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Other Asia, nes", unAnnual: "2023", unMonthly: "", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Pakistan", unAnnual: "2023", unMonthly: "2024-04", natAnnual: "", natMonthly: "", forecast: "" },
    { name: "Palau", unAnnual: "2018", unMonthly: "2019-03", natAnnual: "", natMonthly: "", forecast: "" }
  ];

  // Simulated raw data lists
  const leftDatasetsList: DatasetItem[] = [
    { id: "commodity-hs", title: "World Merchandise Exports and Imports by Commodity (HS)", period: "2002 - 2023", img: "https://trendeconomy.com/images/logotrend.svg" },
    { id: "exports-hs", title: "Merchandise Exports by Country (HS)", period: "2002 - 2023", img: "https://trendeconomy.com/images/logotrend.svg" },
    { id: "imports-hs", title: "Merchandise Imports by Country (HS)", period: "2002 - 2023", img: "https://trendeconomy.com/images/logotrend.svg" },
    { id: "structure-hs", title: "Export and Import Structure by Country (HS)", period: "2002 - 2023", img: "https://trendeconomy.com/images/logotrend.svg" }
  ];

  const rightDatasetsList: DatasetItem[] = [
    { id: "geo-diversification-country", title: "Geographic Diversification of Trade by Country", period: "2002 - 2017", img: "https://trendeconomy.com/images/logotrend.svg" },
    { id: "geo-diversification-global", title: "Geographic Diversification of Trade", period: "2002 - 2022", img: "https://trendeconomy.com/images/logotrend.svg" },
    { id: "commodity-diversification-country", title: "Commodity Diversification of Trade by Country", period: "2002 - 2017", img: "https://trendeconomy.com/images/logotrend.svg" },
    { id: "commodity-diversification-global", title: "Commodity diversification of trade", period: "2002 - 2022", img: "https://trendeconomy.com/images/logotrend.svg" }
  ];

  useEffect(() => {
    // Simulate loading of datasets
    const timerLeft = setTimeout(() => {
      setLeftDatasets(leftDatasetsList);
      setIsLeftLoading(false);
    }, 400);

    const timerRight = setTimeout(() => {
      setRightDatasets(rightDatasetsList);
      setIsRightLoading(false);
    }, 400);

    return () => {
      clearTimeout(timerLeft);
      clearTimeout(timerRight);
    };
  }, []);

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
      
      {/* FontAwesome integration held cleanly in component link tag for dynamic hoisting */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner Hero */}
        <div className="relative overflow-hidden rounded-3xl bg-emerald-950 px-6 py-10 text-white shadow-xl mb-10 sm:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-800 via-emerald-950 to-slate-950 opacity-95"></div>
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/20 backdrop-blur-md">
              <FiGlobe className="h-3.5 w-3.5 animate-pulse" />
              Global Registries & Databases
            </span>
            <h1 className="mt-4 text-2xl font-black sm:text-3.5xl tracking-tight text-white leading-tight">
              Bilateral Merchandise Trade Availability & Datasets
            </h1>
            <p className="mt-2 text-sm text-emerald-100/70 max-w-lg leading-relaxed">
              Explore structural merchandise indexes, geo-diversification indices, and annual-monthly availability logs for over 200 reporting regions.
            </p>
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          
          {/* Column 1: Left Sidebar - Insights */}
          <div className="lg:col-span-1 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col gap-4">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <FiDatabase className="h-4 w-4 text-emerald-600" />
                Trade Data Insights
              </h2>
              
              <div className="space-y-3">
                {isLeftLoading ? (
                  <div className="flex justify-center py-6">
                    <span className="h-2 w-2 rounded-full bg-emerald-600 animate-ping"></span>
                  </div>
                ) : (
                  leftDatasets.map((dataset) => (
                    <Link
                      key={dataset.id}
                      href={`/trade-data/${dataset.id}`}
                      className="group block rounded-xl border border-slate-100 p-3.5 hover:border-emerald-200 hover:bg-emerald-50/10 transition-all duration-200 cursor-pointer"
                    >
                      <h3 className="text-xs font-bold text-slate-800 group-hover:text-emerald-700 transition-colors leading-snug">
                        {dataset.title}
                      </h3>
                      <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-400 font-semibold">
                        <FiCalendar className="h-3 w-3" />
                        <span>{dataset.period}</span>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Column 2 & 3: Central Main Content - Table */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="border-b border-slate-100 pb-3.5 mb-4">
                <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <FiActivity className="text-emerald-600 h-4.5 w-4.5" />
                  Merchandise Trade Data Availability By Country
                </h2>
                <p className="text-[11px] text-slate-400 mt-1 font-semibold">
                  Last verified reporting cycles according to international UN registries and local national manifests
                </p>
              </div>

              {/* Responsive Scrollable Table Wrapper */}
              <div className="overflow-x-auto rounded-xl border border-slate-100">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <th rowSpan={2} className="px-4 py-3 border-r border-slate-100">Reporter</th>
                      <th colSpan={2} className="px-4 py-1.5 text-center border-b border-slate-100 border-r border-slate-100">UN (Last available)</th>
                      <th colSpan={2} className="px-4 py-1.5 text-center border-b border-slate-100 border-r border-slate-100">National Source</th>
                      <th rowSpan={2} className="px-4 py-3 text-center">Forecast</th>
                    </tr>
                    <tr className="bg-slate-50/50 border-b border-slate-100 text-[9px] font-bold uppercase tracking-wider text-slate-400 text-center">
                      <th className="px-3 py-1.5 border-r border-slate-100">Annual</th>
                      <th className="px-3 py-1.5 border-r border-slate-100">Monthly</th>
                      <th className="px-3 py-1.5 border-r border-slate-100">Annual</th>
                      <th className="px-3 py-1.5 border-r border-slate-100">Monthly</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
                    {countries.map((country, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/40 transition-colors">
                        <td className="px-4 py-3 font-semibold text-slate-900 border-r border-slate-100">
                          {country.name}
                        </td>
                        <td className="px-2 py-2 text-center border-r border-slate-100">
                          {country.unAnnual ? (
                            <span className="inline-flex rounded-md bg-emerald-50 border border-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 select-none">
                              {country.unAnnual}
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-300 font-semibold">—</span>
                          )}
                        </td>
                        <td className="px-2 py-2 text-center border-r border-slate-100">
                          {country.unMonthly ? (
                            <span className="inline-flex rounded-md bg-emerald-50 border border-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 select-none">
                              {country.unMonthly}
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-300 font-semibold">—</span>
                          )}
                        </td>
                        <td className="px-2 py-2 text-center border-r border-slate-100">
                          {country.natAnnual ? (
                            <span className="inline-flex rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600 select-none">
                              {country.natAnnual}
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-300 font-semibold">—</span>
                          )}
                        </td>
                        <td className="px-2 py-2 text-center border-r border-slate-100">
                          {country.natMonthly ? (
                            <span className="inline-flex rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600 select-none">
                              {country.natMonthly}
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-300 font-semibold">—</span>
                          )}
                        </td>
                        <td className="px-2 py-2 text-center">
                          {country.forecast ? (
                            <span className="inline-flex rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white select-none">
                              {country.forecast}
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-300 font-semibold">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Column 4: Right Sidebar - Trade Diversification */}
          <div className="lg:col-span-1 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col gap-4">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <FiTrendingUp className="h-4 w-4 text-emerald-600" />
                Trade Diversification
              </h2>
              
              <div className="space-y-3">
                {isRightLoading ? (
                  <div className="flex justify-center py-6">
                    <span className="h-2 w-2 rounded-full bg-emerald-600 animate-ping"></span>
                  </div>
                ) : (
                  rightDatasets.map((dataset) => (
                    <Link
                      key={dataset.id}
                      href={`/trade-data/${dataset.id}`}
                      className="group block rounded-xl border border-slate-100 p-3.5 hover:border-emerald-200 hover:bg-emerald-50/10 transition-all duration-200 cursor-pointer"
                    >
                      <h3 className="text-xs font-bold text-slate-800 group-hover:text-emerald-700 transition-colors leading-snug">
                        {dataset.title}
                      </h3>
                      <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-400 font-semibold">
                        <FiCalendar className="h-3 w-3" />
                        <span>{dataset.period}</span>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>

            {/* Quick Helper Info */}
            <div className="rounded-2xl border border-slate-200 bg-emerald-50/30 p-5 shadow-xs flex flex-col gap-3">
              <h3 className="text-xs font-extrabold text-emerald-950 flex items-center gap-1.5">
                <FiInfo className="h-4 w-4 text-emerald-600" />
                HHI Indexes
              </h3>
              <p className="text-[11px] text-emerald-900/70 leading-relaxed font-semibold">
                Herfindahl-Hirschman Indices measure geographic and commodity trade concentrations. Lower HHI metrics denote higher market diversification.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}