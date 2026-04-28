import { useState } from "react";
import { useNavigate } from "react-router-dom";

// --- Types ---
interface ProfilePageProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

type Role = "freelancer" | "employer";

// --- Shared UI Components ---

function Toggle({ defaultOn = false }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      onClick={() => setOn(!on)}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none ${
        on ? "bg-[#2E3192]" : "bg-slate-300 dark:bg-slate-700"
      }`}
    >
      <span
        className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
          on ? "translate-x-5" : ""
        }`}
      />
    </button>
  );
}

function StatusPill({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Active: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    Verified: "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400",
    Signed: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    Pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    Enterprise: "bg-indigo-600 text-white",
  };
  return (
    <span className={`text-xs md:text-sm px-3 py-1 rounded-full font-semibold shadow-sm ${styles[status] ?? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"}`}>
      {status}
    </span>
  );
}

function MetricCard({ label, value, badge, badgeColor }: { label: string; value: string; badge: string; badgeColor: string }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">{label}</p>
        <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
      </div>
      <div className="mt-4">
        <span className={`inline-block text-xs px-3 py-1 rounded-lg font-bold ${badgeColor}`}>{badge}</span>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-10 mb-5 px-1">{children}</h2>;
}

function ContentCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 md:p-8 mb-6 ${className}`}>
      {children}
    </div>
  );
}

// ─── Views ──────────────────────────────────────────────────────────────────

function FreelancerView() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ContentCard className="flex flex-col md:flex-row items-center md:items-start gap-8 text-center md:text-left">
        <div className="w-28 h-28 rounded-full bg-[#2E3192] text-white flex items-center justify-center text-4xl font-bold border-4 border-white dark:border-slate-800 shadow-xl flex-shrink-0">
          YA
        </div>
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-2">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Yafa Naji</h1>
            <StatusPill status="Verified" />
          </div>
          <p className="text-xl text-slate-600 dark:text-slate-400 font-medium">Full-Stack Engineer & Co-Founder</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-6 text-base text-slate-500">
            <span className="flex items-center gap-2">📍 Ramallah, Palestine</span>
            <span className="flex items-center gap-2">🕒 UTC+3 (EEST)</span>
          </div>
        </div>
      </ContentCard>

      <SectionTitle>Financial Overview</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <MetricCard label="Available Funds" value="$5,420.00" badge="Ready to Withdraw" badgeColor="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300" />
        <MetricCard label="Escrow Balance" value="$2,150.00" badge="🔒 Secured" badgeColor="bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300" />
        <MetricCard label="Total Earnings" value="$42,900.00" badge="Top 5% Earner" badgeColor="bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ContentCard>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Payout Method</h3>
          <div className="flex items-center gap-5 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
            <div className="w-14 h-10 bg-indigo-900 rounded-lg flex items-center justify-center text-xs text-white font-bold">VISA</div>
            <div className="flex-1">
              <p className="text-lg font-bold text-slate-800 dark:text-slate-200">Bank of Palestine</p>
              <p className="text-sm text-slate-500 font-medium">**** 8821 · Savings</p>
            </div>
            <StatusPill status="Active" />
          </div>
        </ContentCard>
        <ContentCard>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Compliance Status</h3>
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <span className="text-slate-700 dark:text-slate-300 font-semibold">Identity Verification</span>
              <span className="text-green-600 dark:text-green-400 font-bold flex items-center gap-1 text-sm">✓ Approved</span>
            </div>
          </div>
        </ContentCard>
      </div>
    </div>
  );
}

function SharedSections() {
  return (
    <div className="mb-12">
      <SectionTitle>Account Security & Preferences</SectionTitle>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ContentCard>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Security Suite</h3>
          <div className="space-y-8 divide-y divide-slate-100 dark:divide-slate-800">
            <div className="flex items-center justify-between pt-0">
              <div>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-200">2-Factor Authentication</p>
                <p className="text-sm text-slate-500">Secured via Google Authenticator</p>
              </div>
              <Toggle defaultOn={true} />
            </div>
          </div>
        </ContentCard>
        <ContentCard>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Regional Settings</h3>
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-slate-700 dark:text-slate-300 font-bold text-lg">Display Currency</span>
              <select className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-base font-bold px-4 py-2.5 rounded-2xl outline-none cursor-pointer">
                <option>USD ($)</option>
                <option>EGP (ج.م)</option>
                <option>ILS (₪)</option>
              </select>
            </div>
          </div>
        </ContentCard>
      </div>
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────

export default function ProfilePage({ isDarkMode, toggleDarkMode }: ProfilePageProps) {
  const [role] = useState<Role>("freelancer"); 
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F1F5F9] dark:bg-slate-950 transition-colors duration-300">
      {/* Professional Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 px-8 py-5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          <div className="flex items-center gap-4">
            {/* زر الرجوع */}
            <button 
              onClick={() => navigate(-1)} 
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shadow-sm"
              title="رجوع"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>

            <div className="flex items-center gap-3 group cursor-pointer" onClick={() => navigate("/")}>
              <div className="w-10 h-10 bg-[#2E3192] rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform">
                <div className="w-5 h-5 border-2 border-white rounded-sm"></div>
              </div>
              <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter hidden sm:block">GLOBAL-WORK</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
              <button 
                onClick={toggleDarkMode}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-400 hover:scale-105 transition-all shadow-sm"
              >
                {isDarkMode ? "☀️" : "🌙"}
              </button>

              <div className="hidden md:block text-right">
                <p className="text-sm font-bold text-slate-900 dark:text-white">Yafa Naji</p>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">{role}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-white dark:border-slate-800 shadow-sm overflow-hidden flex items-center justify-center text-[#2E3192] dark:text-white font-bold text-xs">
                 YA
              </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-10">
        {/* Market Data Strip */}
        <div className="flex items-center gap-8 overflow-x-auto no-scrollbar bg-slate-900 dark:bg-black text-white px-8 py-4 rounded-3xl mb-10 shadow-2xl">
          <div className="flex items-center gap-2 shrink-0 border-r border-slate-700 pr-6">
             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
             <span className="text-[11px] font-black uppercase text-slate-400 tracking-widest">Market Live</span>
          </div>
          <div className="flex items-center gap-6 text-sm whitespace-nowrap">
            <span className="font-bold text-slate-400">USD/ILS <span className="text-teal-400">▲ 3.72</span></span>
            <span className="font-bold text-slate-400">USD/EGP <span className="text-red-400">▼ 47.85</span></span>
          </div>
        </div>

        <main className="pb-24">
          <FreelancerView />
          <SharedSections />
        </main>
      </div>

      <footer className="text-center py-12 border-t border-slate-200 dark:border-slate-800 text-slate-500 text-sm font-bold bg-white dark:bg-slate-900">
        © 2026 Global-Work. All rights reserved.
      </footer>
    </div>
  );
}