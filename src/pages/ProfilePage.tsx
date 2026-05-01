import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { GlobalTopNavThemeToggle } from "../components/navigation/GlobalTopNav";
import { useProfile, getInitials } from "../lib/context/ProfileContext";
import { updateProfile, signOut } from "../lib/services/auth";
import { getWalletBalance, getMyBalances } from "../lib/services/escrow";
import { getMyPayoutMethods, addPayoutMethod, type PayoutMethod, type PayoutMethodKind } from "../lib/services/withdrawals";
import { getMyVerificationStatus } from "../lib/services/profile";
import { supabase } from "../lib/supabase/client";

// --- Types ---
export type ProfilePageProps = {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
};

type CurrencyCode = "USD" | "EGP" | "ILS";

const USD_QUOTE_PER_UNIT: Record<CurrencyCode, number> = {
  USD: 1,
  ILS: 3.72,
  EGP: 47.85,
};

const CURRENCY_OPTIONS: { code: CurrencyCode; label: string }[] = [
  { code: "USD", label: "USD ($)" },
  { code: "EGP", label: "EGP (ج.م)" },
  { code: "ILS", label: "ILS (₪)" },
];

function currencySymbol(code: CurrencyCode): string {
  if (code === "USD") return "$";
  if (code === "EGP") return "ج.م";
  return "₪";
}

function fmt(minor: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(minor / 100);
}

// --- Shared UI ---

function StatusPill({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Active: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    Verified: "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400",
    Signed: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    Pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    Enterprise: "bg-primary text-white",
  };
  return (
    <span className={`text-[10px] sm:text-xs md:text-sm px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-semibold shadow-sm ${styles[status] ?? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"}`}>
      {status}
    </span>
  );
}

function MetricCard({ label, value, badge, badgeColor, icon }: {
  label: string; value: string; badge: string; badgeColor: string; icon: string;
}) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-all group">
      <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
        <div className={`p-1.5 sm:p-2 rounded-lg ${badgeColor.replace('text', 'bg').replace('-800', '-100').replace('-300', '-100')} dark:bg-opacity-20`}>
          <i className={`material-icons text-base sm:text-xl ${badgeColor}`}>{icon}</i>
        </div>
        <p className="text-[10px] sm:text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
      </div>
      <p className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
      <div className="mt-3 sm:mt-4">
        <span className={`inline-block text-[9px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg font-bold ${badgeColor}`}>{badge}</span>
      </div>
    </div>
  );
}

function SectionTitle({ children, className = "mt-6 sm:mt-10" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 sm:mb-5 px-1 ${className}`}>{children}</h2>;
}

function ContentCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 sm:p-6 md:p-8 mb-4 sm:mb-6 ${className}`}>
      {children}
    </div>
  );
}

function MarketLiveStrip({ displayCurrency }: { displayCurrency: CurrencyCode }) {
  const line = useMemo(() => {
    if (displayCurrency === "USD") {
      return (
        <>
          <span className="font-bold text-white text-xs sm:text-sm">USD</span>
          <span className="text-slate-400 text-xs sm:text-sm"> · </span>
          <span className="text-slate-300 text-[10px] sm:text-sm">Your display currency matches USD — rates shown elsewhere use USD as reference.</span>
        </>
      );
    }
    const rate = USD_QUOTE_PER_UNIT[displayCurrency];
    const sym = currencySymbol(displayCurrency);
    return (
      <>
        <span className="font-bold text-white text-xs sm:text-sm">USD → {displayCurrency}</span>
        <span className="text-slate-400 text-xs sm:text-sm"> · </span>
        <span className="font-semibold text-teal-400 text-xs sm:text-sm">
          1 USD = {rate.toLocaleString(undefined, { maximumFractionDigits: 2 })} {sym}
        </span>
        <span className="text-slate-500 text-[8px] sm:text-xs ml-1 sm:ml-2">(indicative)</span>
      </>
    );
  }, [displayCurrency]);

  return (
    <div className="mb-4 sm:mb-6 flex items-center gap-3 sm:gap-6 overflow-x-auto rounded-xl sm:rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 px-3 sm:px-6 py-2.5 sm:py-4 text-white shadow-xl no-scrollbar dark:from-black dark:to-slate-900">
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 border-r border-slate-700 pr-3 sm:pr-6">
        <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 animate-pulse rounded-full bg-green-500" />
        <span className="text-[9px] sm:text-[11px] font-black uppercase tracking-widest text-slate-400">Market Live</span>
      </div>
      <div className="min-w-0 text-[10px] sm:text-sm leading-snug">{line}</div>
    </div>
  );
}

function ProfileSettingsMenu({
  isDarkMode, toggleDarkMode, displayCurrency, setDisplayCurrency,
}: {
  isDarkMode: boolean; toggleDarkMode: () => void;
  displayCurrency: CurrencyCode; setDisplayCurrency: (c: CurrencyCode) => void;
}) {
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut();
      navigate("/");
    } catch (error) {
      console.error("Sign out error:", error);
    } finally {
      setSigningOut(false);
      setOpen(false);
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Profile settings"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-50 hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-primary-fixed-dim"
      >
        <span className="material-icons text-[22px] leading-none">settings</span>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-[min(calc(100vw-2rem),18rem)] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900"
        >
          <p className="mb-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Appearance</p>
          <div className="flex items-center justify-between gap-3 pb-4">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Theme</span>
            <GlobalTopNavThemeToggle isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} showTooltip={false} variant="default" />
          </div>
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <p className="mb-2 text-[10px] font-black uppercase tracking-widest text-slate-400">Display</p>
            <label htmlFor="profile-display-currency" className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Preferred display currency
            </label>
            <select
              id="profile-display-currency"
              value={displayCurrency}
              onChange={(e) => setDisplayCurrency(e.target.value as CurrencyCode)}
              className="mt-1.5 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-900 outline-none transition-colors hover:border-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {CURRENCY_OPTIONS.map((o) => (
                <option key={o.code} value={o.code}>{o.label}</option>
              ))}
            </select>
          </div>
          <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
            >
              <span className="material-icons text-base">logout</span>
              {signingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Profile Identity Card ---
function ProfileIdentityCard({
  isDarkMode, toggleDarkMode, displayCurrency, setDisplayCurrency,
}: ProfilePageProps & { displayCurrency: CurrencyCode; setDisplayCurrency: (c: CurrencyCode) => void }) {
  const { profile, loading, refetch } = useProfile();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [draft, setDraft] = useState({ full_name: "", bio: "", country: "", timezone: "" });

  useEffect(() => {
    if (profile) {
      setDraft({
        full_name: profile.full_name ?? "",
        bio: profile.bio ?? "",
        country: profile.country ?? "",
        timezone: profile.timezone ?? "",
      });
    }
  }, [profile]);

  const scrollToFinancial = () => {
    document.getElementById("profile-financial")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);
    try {
      await updateProfile({ full_name: draft.full_name, bio: draft.bio, country: draft.country, timezone: draft.timezone });
      await refetch();
      setEditing(false);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const initials = getInitials(profile?.full_name ?? profile?.display_name);
  const displayName = profile?.full_name ?? profile?.display_name ?? "—";
  const bio = profile?.bio ?? "No bio yet.";
  const location = profile?.country ?? "";
  const timezone = profile?.timezone ?? "";
  const email = profile?.email ?? "";

  const verifiedStatus = profile ? "Verified" : "Pending";

  const actions = (
    <>
      {editing ? (
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary-hover disabled:opacity-60 md:min-h-0 md:py-2"
        >
          {saving ? "Saving…" : "Save"}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => { scrollToFinancial(); setEditing(true); }}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition-colors hover:border-primary hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-primary/60 dark:hover:bg-slate-700 md:min-h-0 md:justify-start md:py-2"
        >
          <span className="material-icons text-lg leading-none text-primary dark:text-primary-fixed-dim">edit</span>
          Edit profile
        </button>
      )}
      <ProfileSettingsMenu isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} displayCurrency={displayCurrency} setDisplayCurrency={setDisplayCurrency} />
    </>
  );

  if (loading) {
    return (
      <ContentCard className="!overflow-visible">
        <div className="h-24 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
      </ContentCard>
    );
  }

  return (
    <ContentCard className="!overflow-visible">
      {saveError && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20 p-3 text-sm font-bold text-red-600 dark:text-red-400">
          {saveError}
        </div>
      )}

      {editing ? (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-800 dark:text-white" id="profile-financial">Edit Profile</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { label: "Full Name", key: "full_name" as const },
              { label: "Country / Location", key: "country" as const },
              { label: "Timezone", key: "timezone" as const },
            ].map(({ label, key }) => (
              <label key={key} className="block">
                <span className="text-xs font-semibold text-slate-500">{label}</span>
                <input
                  value={draft[key]}
                  onChange={(e) => setDraft((d) => ({ ...d, [key]: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2.5 text-sm text-slate-900 dark:text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </label>
            ))}
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-slate-500">Bio / Job Title</span>
              <input
                value={draft.bio}
                onChange={(e) => setDraft((d) => ({ ...d, bio: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2.5 text-sm text-slate-900 dark:text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="Your job title or short description"
              />
            </label>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {actions}
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Mobile layout */}
          <div className="flex flex-col gap-6 md:hidden">
            <div className="flex flex-col items-center gap-5">
              <div className="relative shrink-0">
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt={displayName} className="h-24 w-24 rounded-full object-cover shadow-xl ring-4 ring-white dark:ring-slate-800" />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-3xl font-bold text-white shadow-xl ring-4 ring-white dark:ring-slate-800">
                    {initials}
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 rounded-full bg-green-500 p-1 ring-2 ring-white dark:ring-slate-800">
                  <i className="material-icons text-[10px] text-white">verified</i>
                </div>
              </div>
              <div className="w-full min-w-0 space-y-3 text-center">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{displayName}</h1>
                  <StatusPill status={verifiedStatus} />
                </div>
                {bio && <p className="text-base font-medium leading-snug text-slate-600 dark:text-slate-400">{bio}</p>}
                <div className="mx-auto w-full max-w-md space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                  {location && (
                    <div className="flex items-start justify-center gap-3 text-left">
                      <i className="material-icons mt-0.5 shrink-0 text-lg text-slate-400">location_on</i>
                      <span className="text-sm leading-snug text-slate-600 dark:text-slate-400">{location}</span>
                    </div>
                  )}
                  {timezone && (
                    <div className="flex items-start justify-center gap-3 text-left">
                      <i className="material-icons mt-0.5 shrink-0 text-lg text-slate-400">schedule</i>
                      <span className="text-sm leading-snug text-slate-600 dark:text-slate-400">{timezone}</span>
                    </div>
                  )}
                  {email && (
                    <div className="flex items-start justify-center gap-3 text-left">
                      <i className="material-icons mt-0.5 shrink-0 text-lg text-slate-400">email</i>
                      <span className="break-all text-sm leading-snug text-slate-600 dark:text-slate-400">{email}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="grid w-full grid-cols-[1fr_auto] items-center gap-3">{actions}</div>
          </div>

          {/* Desktop layout */}
          <div className="hidden md:flex md:flex-row md:items-start md:justify-between md:gap-8">
            <div className="flex min-w-0 flex-1 items-start gap-6">
              <div className="relative shrink-0">
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt={displayName} className="h-28 w-28 rounded-full object-cover shadow-xl ring-4 ring-white dark:ring-slate-800" />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-3xl font-bold text-white shadow-xl ring-4 ring-white dark:ring-slate-800">
                    {initials}
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 rounded-full bg-green-500 p-1 ring-2 ring-white dark:ring-slate-800">
                  <i className="material-icons text-xs text-white">verified</i>
                </div>
              </div>
              <div className="min-w-0 flex-1 text-left">
                <div className="mb-2 flex flex-row flex-wrap items-center gap-3">
                  <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">{displayName}</h1>
                  <StatusPill status={verifiedStatus} />
                </div>
                {bio && <p className="text-xl font-medium text-slate-600 dark:text-slate-400">{bio}</p>}
                <div className="mt-6 flex flex-row flex-wrap gap-x-8 gap-y-2 text-base text-slate-500">
                  {location && (
                    <span className="flex items-center gap-2">
                      <i className="material-icons shrink-0 text-sm">location_on</i>
                      <span>{location}</span>
                    </span>
                  )}
                  {timezone && (
                    <span className="flex items-center gap-2">
                      <i className="material-icons shrink-0 text-sm">schedule</i>
                      <span>{timezone}</span>
                    </span>
                  )}
                  {email && (
                    <span className="flex min-w-0 items-center gap-2">
                      <i className="material-icons shrink-0 text-sm">email</i>
                      <span className="truncate">{email}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex shrink-0 flex-row items-start gap-2">{actions}</div>
          </div>
        </>
      )}
    </ContentCard>
  );
}

// --- Financial Section ---
function FreelancerFinancialSection() {
  const [walletMinor, setWalletMinor] = useState<number | null>(null);
  const [escrowMinor, setEscrowMinor] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getWalletBalance("USD"),
      getMyBalances(),
    ]).then(([wallet, balances]) => {
      setWalletMinor(wallet);
      const totalEscrow = (balances ?? [])
        .filter((b) => b.type === "contract_escrow")
        .reduce((s, b) => s + Number(b.balance_minor), 0);
      setEscrowMinor(totalEscrow);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div id="profile-financial">
      <SectionTitle className="mt-6 sm:mt-8">Financial Overview</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 mb-6 sm:mb-8">
        {loading ? (
          [1, 2].map((i) => (
            <div key={i} className="h-28 sm:h-32 animate-pulse bg-slate-100 dark:bg-slate-800 rounded-xl sm:rounded-2xl" />
          ))
        ) : (
          <>
            <MetricCard
              label="Available Funds"
              value={fmt(walletMinor ?? 0)}
              badge="Ready to Withdraw"
              badgeColor="text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/40"
              icon="account_balance_wallet"
            />
            <MetricCard
              label="Escrow Balance"
              value={fmt(escrowMinor ?? 0)}
              badge="🔒 Secured"
              badgeColor="text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/40"
              icon="lock"
            />
          </>
        )}
      </div>

      <ContentCard>
        <VerificationStatusSection />
      </ContentCard>
    </div>
  );
}

function VerificationStatusSection() {
  const [status, setStatus] = useState<{ identity_verified?: boolean; business_verified?: boolean } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyVerificationStatus()
      .then((s) => setStatus(s as { identity_verified?: boolean; business_verified?: boolean } | null))
      .catch(() => setStatus(null))
      .finally(() => setLoading(false));
  }, []);

  const checks = [
    { label: "Identity Verification", icon: "badge", ok: status?.identity_verified },
    { label: "Business Verification", icon: "business", ok: status?.business_verified },
  ];

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Compliance Status</h3>
        {!loading && (
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <i className="material-icons text-xs sm:text-sm">verified</i>
            <span className="text-[10px] sm:text-xs font-bold">KYC Active</span>
          </div>
        )}
      </div>
      <div className="space-y-3">
        {loading ? (
          [1, 2].map((i) => <div key={i} className="h-12 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />)
        ) : (
          checks.map(({ label, icon, ok }) => (
            <div key={label} className="flex justify-between items-center p-2.5 sm:p-3 bg-slate-50 dark:bg-slate-800/30 rounded-lg sm:rounded-xl">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <i className="material-icons text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm">{icon}</i>
                </div>
                <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-semibold">{label}</span>
              </div>
              {ok ? (
                <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1 text-[10px] sm:text-sm">
                  <i className="material-icons text-[10px] sm:text-sm">check_circle</i> Approved
                </span>
              ) : (
                <span className="text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1 text-[10px] sm:text-sm">
                  <i className="material-icons text-[10px] sm:text-sm">pending</i> Pending
                </span>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
}

// --- Payment Methods Section ---
function PaymentMethodsSection() {
  const [methods, setMethods] = useState<PayoutMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const blankDraft = { bankName: "", routingOrIban: "", lastFour: "", accountLabel: "", settlementCurrency: "USD" as CurrencyCode, kind: "bank" as PayoutMethodKind };
  const [draft, setDraft] = useState(blankDraft);

  useEffect(() => {
    getMyPayoutMethods()
      .then((data) => setMethods(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!draft.bankName.trim()) return;
    setSaving(true);
    setSaveError(null);
    try {
      await addPayoutMethod({
        kind: draft.kind,
        label: draft.accountLabel.trim() || draft.bankName.trim(),
        lastFour: draft.lastFour.trim().slice(-4) || undefined,
        bankName: draft.bankName.trim(),
        accountCurrency: draft.settlementCurrency,
        routingOrIban: draft.routingOrIban.trim() || undefined,
        setDefault: methods.length === 0,
      });
      const fresh = await getMyPayoutMethods();
      setMethods(fresh);
      setDraft(blankDraft);
      setEditingId(null);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (m: PayoutMethod) => {
    setEditingId(m.id);
    setDraft({
      bankName: m.bank_name ?? "",
      routingOrIban: "",
      lastFour: m.last_four ?? "",
      accountLabel: m.label ?? "",
      settlementCurrency: (m.account_currency as CurrencyCode) ?? "USD",
      kind: m.kind,
    });
  };

  const remove = (id: string) => setMethods((prev) => prev.filter((x) => x.id !== id));

  return (
    <div className="mb-8 sm:mb-12">
      <SectionTitle>Payment methods</SectionTitle>
      <ContentCard>
        <div className="mb-6 md:mb-8 pb-4 md:pb-6 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-white">Wallets & payout destinations</h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Add bank accounts or cards. Choose which currency funds settle into for each method.
          </p>
        </div>

        {saveError && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20 p-3 text-sm font-bold text-red-600 dark:text-red-400">
            {saveError}
          </div>
        )}

        {loading ? (
          <div className="space-y-2 sm:space-y-3">
            {[1, 2].map((i) => <div key={i} className="h-16 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />)}
          </div>
        ) : (
          <div className="space-y-2 sm:space-y-3">
            {methods.map((m) => (
              <div key={m.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 bg-white dark:bg-slate-800 rounded-lg sm:rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-md flex-shrink-0">
                    <i className="material-icons text-base sm:text-xl">account_balance</i>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">{m.label}</p>
                    {m.last_four && (
                      <p className="text-[10px] sm:text-xs text-slate-500 font-medium">•••• {m.last_four}</p>
                    )}
                    <p className="text-[9px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1">
                      Settles in{" "}
                      <span className="font-bold text-primary dark:text-primary-fixed-dim">{m.account_currency}</span>
                      {m.is_default && <span className="ml-2 text-green-600 dark:text-green-400 font-bold">• Default</span>}
                    </p>
                    <p className="text-[8px] sm:text-[9px] text-slate-400 mt-0.5">
                      Type: <span className="font-medium">{m.kind}</span>
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(m)}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-sm font-bold border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(m.id)}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-slate-100 dark:border-slate-800">
          <h4 className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 sm:mb-4 flex items-center gap-2">
            <i className="material-icons text-sm sm:text-base">add_circle</i>
            {editingId ? "Edit payment method" : "Add payment method"}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {[
              { label: "Bank name", key: "bankName" as const, placeholder: "e.g. Bank of Palestine" },
              { label: "Routing / IBAN", key: "routingOrIban" as const, placeholder: "IBAN or routing number" },
              { label: "Last 4 digits", key: "lastFour" as const, placeholder: "8821" },
              { label: "Account label", key: "accountLabel" as const, placeholder: "Savings, Payroll card…" },
            ].map(({ label, key, placeholder }) => (
              <label key={key} className="block">
                <span className="text-[10px] sm:text-xs font-semibold text-slate-500">{label}</span>
                <input
                  value={draft[key]}
                  onChange={(e) => setDraft((d) => ({ ...d, [key]: e.target.value }))}
                  className="mt-1 w-full rounded-lg sm:rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-2.5 sm:px-3 py-2 sm:py-2.5 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                  placeholder={placeholder}
                  maxLength={key === "lastFour" ? 4 : undefined}
                />
              </label>
            ))}
            <label className="block md:col-span-2">
              <span className="text-[10px] sm:text-xs font-semibold text-slate-500">Payment Type</span>
              <select
                value={draft.kind}
                onChange={(e) => setDraft((d) => ({ ...d, kind: e.target.value as PayoutMethodKind }))}
                className="mt-1 w-full md:max-w-xs rounded-lg sm:rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-2.5 sm:px-3 py-2 sm:py-2.5 font-semibold text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
              >
                <option value="bank">🏦 Bank Transfer</option>
                <option value="wise">🌐 Wise / Payoneer</option>
                <option value="paypal">📧 PayPal</option>
                <option value="crypto">₿ Crypto Wallet</option>
                <option value="card">💳 Credit / Debit Card</option>
                <option value="mobile">📱 Apple Pay / Google Pay</option>
                <option value="cash">💵 Cash / Check</option>
              </select>
              <p className="text-[9px] text-slate-400 mt-1">Choose how you want to receive funds</p>
            </label>
            <label className="block md:col-span-2">
              <span className="text-[10px] sm:text-xs font-semibold text-slate-500">Settlement currency</span>
              <select
                value={draft.settlementCurrency}
                onChange={(e) => setDraft((d) => ({ ...d, settlementCurrency: e.target.value as CurrencyCode }))}
                className="mt-1 w-full md:max-w-xs rounded-lg sm:rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-2.5 sm:px-3 py-2 sm:py-2.5 font-semibold text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
              >
                {CURRENCY_OPTIONS.map((o) => (
                  <option key={o.code} value={o.code}>Funds settle in {o.label}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-5 sm:mt-6 flex flex-wrap gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving || !draft.bankName.trim()}
              className="rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-60"
            >
              {saving ? "Saving…" : editingId ? "Save changes" : "Save payment method"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => { setEditingId(null); setDraft(blankDraft); }}
                className="rounded-lg sm:rounded-xl border border-slate-200 dark:border-slate-600 px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
              >
                Cancel edit
              </button>
            )}
          </div>
        </div>
      </ContentCard>
    </div>
  );
}

// --- Main Export ---
export default function ProfilePage({ isDarkMode, toggleDarkMode }: ProfilePageProps) {
  const [displayCurrency, setDisplayCurrency] = useState<CurrencyCode>("USD");
  // Keep supabase import alive (used by auth service under the hood)
  void supabase;

  return (
    <div className="relative w-full max-w-7xl mx-auto">
      <div className="px-3 sm:px-6 pb-20 sm:pb-16 md:px-8">
        <main className="pb-8 sm:pb-12">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <ProfileIdentityCard
              isDarkMode={isDarkMode}
              toggleDarkMode={toggleDarkMode}
              displayCurrency={displayCurrency}
              setDisplayCurrency={setDisplayCurrency}
            />
            <MarketLiveStrip displayCurrency={displayCurrency} />
            <FreelancerFinancialSection />
          </div>
          <PaymentMethodsSection />
        </main>
      </div>
    </div>
  );
}