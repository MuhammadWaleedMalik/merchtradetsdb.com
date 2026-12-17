"use client";

import Link from "next/link";
import {
  FiLogIn,
  FiUserPlus,
  FiTwitter,
  FiFacebook,
  FiInfo,
  FiFileText,
  FiMail,
  FiBell
} from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-100 bg-white py-12 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          
          {/* Column 1: Auth & Socials */}
          <div className="flex flex-col gap-4">
            <Link
              href="/login"
              className="flex items-center gap-3 transition-colors hover:text-slate-900"
            >
              <FiLogIn className="h-4.5 w-4.5 text-slate-400" />
              <span className="text-[14px]">Log in</span>
            </Link>
            <Link
              href="/signup"
              className="flex items-center gap-3 transition-colors hover:text-slate-900"
            >
              <FiUserPlus className="h-4.5 w-4.5 text-slate-400" />
              <span className="text-[14px]">Sign up</span>
            </Link>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition-colors hover:text-slate-900"
            >
              <FiTwitter className="h-4.5 w-4.5 text-slate-400" />
              <span className="text-[14px]">Twitter</span>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition-colors hover:text-slate-900"
            >
              <FiFacebook className="h-4.5 w-4.5 text-slate-400" />
              <span className="text-[14px]">Facebook</span>
            </a>
          </div>

          {/* Column 2: Docs & Contact */}
          <div className="flex flex-col gap-4">
            <Link
              href="/pricing"
              className="flex items-center gap-3 transition-colors hover:text-slate-900"
            >
              <FiInfo className="h-4.5 w-4.5 text-slate-400" />
              <span className="text-[14px]">Pricing</span>
            </Link>
            <Link
              href="/terms-of-service"
              className="flex items-center gap-3 transition-colors hover:text-slate-900"
            >
              <FiFileText className="h-4.5 w-4.5 text-slate-400" />
              <span className="text-[14px]">Terms of Service</span>
            </Link>
            <Link
              href="/privacy-policy"
              className="flex items-center gap-3 transition-colors hover:text-slate-900"
            >
              <FiFileText className="h-4.5 w-4.5 text-slate-400" />
              <span className="text-[14px]">Privacy Policy</span>
            </Link>
            <a
              href="mailto:contact@merchtradetsdb.invalid"
              className="flex items-center gap-3 transition-colors hover:text-slate-900"
            >
              <FiMail className="h-4.5 w-4.5 text-slate-400" />
              <span className="text-[14px]">info @ merchtradetsdb.com</span>
            </a>
          </div>

          {/* Column 3: Corporate Info & Hyperlink Policy */}
          <div className="flex flex-col gap-4">
            <Link
              href="/about"
              className="flex items-center gap-3 transition-colors hover:text-slate-900"
            >
              <FiBell className="h-4.5 w-4.5 text-slate-400" />
              <span className="text-[14px]">About MerchTradetsDb</span>
            </Link>
            
            <div className="flex items-center gap-3 text-slate-600">
              <span className="text-lg font-semibold text-slate-400 select-none leading-none">©</span>
              <span className="text-[14px]">2026 merchtradetsdb.com</span>
            </div>

            <div className="mt-2 text-[12px] leading-relaxed text-slate-400 max-w-xs">
              <p>Any publication or public display shall include the following hyperlink:</p>
              <Link
                href="/"
                className="mt-1 block font-medium text-emerald-600 hover:text-emerald-700 hover:underline"
              >
                © merchtradetsdb.com
              </Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
