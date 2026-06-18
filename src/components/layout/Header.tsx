"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { FiLayers, FiFileText, FiLogIn, FiUserPlus, FiMenu, FiX, FiDollarSign, FiLogOut, FiUser } from "react-icons/fi";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error(error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
    
    // Setup a small listener if login changes happen on the same window
    const handleAuthChange = () => fetchUser();
    window.addEventListener('auth-change', handleAuthChange);
    return () => window.removeEventListener('auth-change', handleAuthChange);
  }, [pathname]); // Re-fetch occasionally when pathname changes as a fallback

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    window.dispatchEvent(new Event('auth-change'));
    router.push("/");
  };

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left Side: Logo & Main Navigation */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </div>
            <span className="text-[17px] font-bold text-slate-900 tracking-tight">MerchTradetsDb</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/queries" className={`flex items-center gap-1.5 text-[14px] font-medium transition-colors ${isActive("/queries") ? "text-emerald-600 font-semibold" : "text-slate-600 hover:text-slate-950"}`}>
              <FiLayers className="h-4 w-4 text-slate-400" />
              <span>Queries</span>
            </Link>
            <Link href="/trade-data" className={`flex items-center gap-1.5 text-[14px] font-medium transition-colors ${isActive("/trade-data") ? "text-emerald-600 font-semibold" : "text-slate-600 hover:text-slate-950"}`}>
              <FiFileText className="h-4 w-4 text-slate-400" />
              <span>Trade Data</span>
            </Link>
            <Link href="/pricing" className={`flex items-center gap-1.5 text-[14px] font-medium transition-colors ${isActive("/pricing") ? "text-emerald-600 font-semibold" : "text-slate-600 hover:text-slate-950"}`}>
              <FiDollarSign className="h-4 w-4 text-slate-400" />
              <span>Pricing</span>
            </Link>
            {user?.role === 'ADMIN' && (
              <Link href="/admin/dashboard" className={`flex items-center gap-1.5 text-[14px] font-medium transition-colors ${isActive("/admin/dashboard") ? "text-emerald-600 font-semibold" : "text-slate-600 hover:text-slate-950"}`}>
                <FiUser className="h-4 w-4 text-slate-400" />
                <span>Admin Dashboard</span>
              </Link>
            )}
          </nav>
        </div>

        {/* Right Side: Auth Actions / Profile (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          {!loading && (
            user ? (
              <div className="flex items-center gap-3.5">
                {user.role !== 'ADMIN' && (
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    user.plan === "Premium" ? "bg-purple-100 border border-purple-200 text-purple-700" 
                    : user.plan === "Standard" ? "bg-blue-100 border border-blue-200 text-blue-700" 
                    : "bg-emerald-50 border border-emerald-100 text-emerald-700"
                  }`}>
                    {user.plan || "Free"} Plan
                  </span>
                )}

                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                  <FiUser className="h-4 w-4 text-slate-400" />
                  <span className="max-w-[120px] truncate">{user.name || user.email}</span>
                </div>

                <button onClick={handleLogout} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-[13px] font-bold text-slate-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-all cursor-pointer">
                  <FiLogOut className="h-4 w-4" />
                  <span>Log Out</span>
                </button>
              </div>
            ) : (
              <>
                <Link href="/login" className="flex items-center gap-1.5 text-[14px] font-medium transition-colors text-slate-600 hover:text-slate-950">
                  <FiLogIn className="h-4.5 w-4.5 text-slate-400" />
                  <span>Log In</span>
                </Link>
                <Link href="/signup" className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-[13px] font-medium text-white transition-custom hover:bg-emerald-700 hover:shadow-xs active:bg-emerald-800">
                  <FiUserPlus className="h-4 w-4" />
                  <span>Sign Up</span>
                </Link>
              </>
            )
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer" aria-label="Toggle menu">
            {mobileMenuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3 shadow-sm animate-in slide-in-from-top duration-200">
          <Link href="/queries" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
            <FiLayers className="h-4.5 w-4.5 text-slate-400" /><span>Queries</span>
          </Link>
          <Link href="/trade-data" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
            <FiFileText className="h-4.5 w-4.5 text-slate-400" /><span>Trade Data</span>
          </Link>
          <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
            <FiDollarSign className="h-4.5 w-4.5 text-slate-400" /><span>Pricing</span>
          </Link>
          {user?.role === 'ADMIN' && (
            <Link href="/admin/dashboard" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
              <FiUser className="h-4.5 w-4.5 text-slate-400" /><span>Admin Dashboard</span>
            </Link>
          )}
          <hr className="border-slate-100 my-2" />
          {!loading && user ? (
            <div className="space-y-3">
              <div className="px-3 py-1 flex items-center justify-between text-xs font-bold text-slate-600">
                <span>{user.name || user.email}</span>
                {user.role !== 'ADMIN' && (
                  <span className="rounded-full bg-emerald-50 border border-emerald-100 px-2 py-0.5 text-[9px] text-emerald-700 uppercase">
                    {user.plan || "Free"} Plan
                  </span>
                )}
              </div>
              <button onClick={() => { setMobileMenuOpen(false); handleLogout(); }} className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-600 w-full cursor-pointer">
                <FiLogOut className="h-4.5 w-4.5" /><span>Log Out</span>
              </button>
            </div>
          ) : (
            <>
              <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                <FiLogIn className="h-4.5 w-4.5 text-slate-400" /><span>Log In</span>
              </Link>
              <Link href="/signup" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700 active:bg-emerald-800">
                <FiUserPlus className="h-4.5 w-4.5" /><span>Sign Up</span>
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
