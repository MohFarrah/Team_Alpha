import { useMemo, useState } from "react";

import { GlobalTopNavThemeToggle } from "../components/navigation/GlobalTopNav";

// --- Types ---

interface ProfilePageProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

type CurrencyCode = "USD" | "EGP" | "ILS";

type PaymentMethodRow = {
  id: string;
  bankName: string;
  lastFour: string;
  accountLabel: string;
  settlementCurrency: CurrencyCode;
};

// Mock spot rates: units of quote currency per 1 USD (for display strip).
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
    <span className={`text-xs md:text-sm px-3 py-1 rounded-full font-semibold shadow-sm ${styles[status] ?? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"}`}>
      {status}
    </span>
  );
}

function MetricCard({
  label,
  value,
  badge,
  badgeColor,
}: {
  label: string;
  value: string;
  badge: string;
  badgeColor: string;
}) {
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

function SectionTitle({ children, className = "mt-10" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`text-sm font-bold text-slate-400 uppercase tracking-widest mb-5 px-1 ${className}`}>{children}</h2>;
}

function ContentCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 md:p-8 mb-6 ${className}`}>
      {children}
    </div>
  );
}

function MarketLiveStrip({ displayCurrency }: { displayCurrency: CurrencyCode }) {
  const line = useMemo(() => {
    if (displayCurrency === "USD") {
      return (
        <>
          <span className="font-bold text-white">USD</span>
          <span className="text-slate-400"> · </span>
          <span className="text-slate-300">Your display currency matches USD — rates shown elsewhere use USD as reference.</span>
        </>
      );
    }
    const rate = USD_QUOTE_PER_UNIT[displayCurrency];
    const sym = currencySymbol(displayCurrency);
    return (
      <>
        <span className="font-bold text-white">
          USD → {displayCurrency}
        </span>
        <span className="text-slate-400"> · </span>
        <span className="font-semibold text-teal-400">
          1 USD = {rate.toLocaleString(undefined, { maximumFractionDigits: 2 })} {sym}
        </span>
        <span className="text-slate-500 text-xs ml-2">(indicative)</span>
      </>
    );
  }, [displayCurrency]);

  return (
    <div className="mb-6 flex items-center gap-6 overflow-x-auto rounded-3xl bg-slate-900 px-6 py-4 text-white shadow-xl no-scrollbar dark:bg-black md:px-8">
      <div className="flex shrink-0 items-center gap-2 border-r border-slate-700 pr-6">
        <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
        <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">Market Live</span>
      </div>
      <div className="min-w-0 text-sm leading-snug">{line}</div>
    </div>
  );
}

function ProfileIdentityCard() {
  return (
    <ContentCard className="flex flex-col md:flex-row items-center md:items-start gap-8 text-center md:text-left">
      <div className="w-28 h-28 rounded-full bg-primary text-on-primary flex items-center justify-center text-4xl font-bold border-4 border-white dark:border-slate-800 shadow-xl flex-shrink-0">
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
  );
}

function FreelancerFinancialSection() {
  return (
    <>
      <SectionTitle className="mt-8">Financial Overview</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <MetricCard
          label="Available Funds"
          value="$5,420.00"
          badge="Ready to Withdraw"
          badgeColor="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300"
        />
        <MetricCard
          label="Escrow Balance"
          value="$2,150.00"
          badge="🔒 Secured"
          badgeColor="bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
        />
        <MetricCard
          label="Total Earnings"
          value="$42,900.00"
          badge="Top 5% Earner"
          badgeColor="bg-primary-fixed text-primary-hover dark:bg-on-primary-fixed/40 dark:text-primary-fixed-dim"
        />
      </div>

      <ContentCard>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Compliance Status</h3>
        <div className="space-y-5">
          <div className="flex justify-between items-center">
            <span className="text-slate-700 dark:text-slate-300 font-semibold">Identity Verification</span>
            <span className="text-green-600 dark:text-green-400 font-bold flex items-center gap-1 text-sm">✓ Approved</span>
          </div>
        </div>
      </ContentCard>
    </>
  );
}

function PaymentMethodsSection({
  displayCurrency,
  setDisplayCurrency,
}: {
  displayCurrency: CurrencyCode;
  setDisplayCurrency: (c: CurrencyCode) => void;
}) {
  const [methods, setMethods] = useState<PaymentMethodRow[]>([
    { id: "1", bankName: "Bank of Palestine", lastFour: "8821", accountLabel: "Savings", settlementCurrency: "ILS" },
  ]);
  const [draft, setDraft] = useState({
    bankName: "",
    routingOrIban: "",
    lastFour: "",
    accountLabel: "",
    settlementCurrency: "USD" as CurrencyCode,
  });
  const [editingId, setEditingId] = useState<string | null>(null);

  const addOrSave = () => {
    if (!draft.bankName.trim() || !draft.lastFour.trim()) return;
    if (editingId) {
      setMethods((prev) =>
        prev.map((m) =>
          m.id === editingId
            ? {
                ...m,
                bankName: draft.bankName.trim(),
                lastFour: draft.lastFour.trim().slice(-4),
                accountLabel: draft.accountLabel.trim() || "Account",
                settlementCurrency: draft.settlementCurrency,
              }
            : m,
        ),
      );
      setEditingId(null);
    } else {
      const id = crypto.randomUUID();
      setMethods((prev) => [
        ...prev,
        {
          id,
          bankName: draft.bankName.trim(),
          lastFour: draft.lastFour.trim().slice(-4),
          accountLabel: draft.accountLabel.trim() || "Account",
          settlementCurrency: draft.settlementCurrency,
        },
      ]);
    }
    setDraft({
      bankName: "",
      routingOrIban: "",
      lastFour: "",
      accountLabel: "",
      settlementCurrency: "USD",
    });
  };

  const startEdit = (m: PaymentMethodRow) => {
    setEditingId(m.id);
    setDraft({
      bankName: m.bankName,
      routingOrIban: "",
      lastFour: m.lastFour,
      accountLabel: m.accountLabel,
      settlementCurrency: m.settlementCurrency,
    });
  };

  const remove = (id: string) => {
    setMethods((prev) => prev.filter((x) => x.id !== id));
    if (editingId === id) setEditingId(null);
  };

  return (
    <div className="mb-12">
      <SectionTitle>Payment methods</SectionTitle>
      <ContentCard>
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between mb-8 pb-6 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Wallets & payout destinations</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Add bank accounts or cards. Choose which currency funds settle into for each method.
            </p>
          </div>
          <div className="shrink-0 w-full md:w-auto md:min-w-[220px]">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Preferred display currency</label>
            <select
              value={displayCurrency}
              onChange={(e) => setDisplayCurrency(e.target.value as CurrencyCode)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-base font-bold px-4 py-2.5 rounded-2xl outline-none cursor-pointer"
            >
              {CURRENCY_OPTIONS.map((o) => (
                <option key={o.code} value={o.code}>
                  {o.label}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-slate-500">Balances and summaries convert using this choice. Market Live uses USD → this currency.</p>
          </div>
        </div>

        <div className="space-y-4">
          {methods.map((m) => (
            <div
              key={m.id}
              className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-14 h-10 bg-on-primary-fixed rounded-lg flex items-center justify-center text-xs text-white font-bold shrink-0">
                  BANK
                </div>
                <div className="min-w-0">
                  <p className="text-lg font-bold text-slate-800 dark:text-slate-200 truncate">{m.bankName}</p>
                  <p className="text-sm text-slate-500 font-medium">
                    **** {m.lastFour} · {m.accountLabel}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Settlement currency:{" "}
                    <span className="font-bold text-primary dark:text-primary-fixed-dim">{m.settlementCurrency}</span>
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(m)}
                  className="px-4 py-2 rounded-xl text-sm font-bold border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 transition-colors"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => remove(m.id)}
                  className="px-4 py-2 rounded-xl text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
          <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">{editingId ? "Edit payment method" : "Add payment method"}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-semibold text-slate-500">Bank name</span>
              <input
                value={draft.bankName}
                onChange={(e) => setDraft((d) => ({ ...d, bankName: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white"
                placeholder="e.g. Bank of Palestine"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-500">Routing / IBAN (stored securely)</span>
              <input
                value={draft.routingOrIban}
                onChange={(e) => setDraft((d) => ({ ...d, routingOrIban: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white"
                placeholder="IBAN or routing number"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-500">Last 4 digits (reference)</span>
              <input
                value={draft.lastFour}
                onChange={(e) => setDraft((d) => ({ ...d, lastFour: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white"
                placeholder="8821"
                maxLength={4}
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-500">Account label</span>
              <input
                value={draft.accountLabel}
                onChange={(e) => setDraft((d) => ({ ...d, accountLabel: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white"
                placeholder="Savings, Payroll card…"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="text-xs font-semibold text-slate-500">Settlement currency for this method</span>
              <select
                value={draft.settlementCurrency}
                onChange={(e) => setDraft((d) => ({ ...d, settlementCurrency: e.target.value as CurrencyCode }))}
                className="mt-1 w-full md:max-w-xs rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 font-semibold text-slate-900 dark:text-white"
              >
                {CURRENCY_OPTIONS.map((o) => (
                  <option key={o.code} value={o.code}>
                    Funds settle in {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={addOrSave}
              className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-on-primary shadow-sm hover:opacity-95 transition-opacity"
            >
              {editingId ? "Save changes" : "Save payment method"}
            </button>
            {editingId ? (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setDraft({
                    bankName: "",
                    routingOrIban: "",
                    lastFour: "",
                    accountLabel: "",
                    settlementCurrency: "USD",
                  });
                }}
                className="rounded-xl border border-slate-200 dark:border-slate-600 px-6 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-300"
              >
                Cancel edit
              </button>
            ) : null}
          </div>
        </div>
      </ContentCard>
    </div>
  );
}

export default function ProfilePage({ isDarkMode, toggleDarkMode }: ProfilePageProps) {
  const [displayCurrency, setDisplayCurrency] = useState<CurrencyCode>("USD");

  return (
    <div className="relative w-full max-w-7xl">
      <div className="px-0 pb-16 md:px-0">
        <main className="pb-12">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <ProfileIdentityCard />
            <MarketLiveStrip displayCurrency={displayCurrency} />
            <FreelancerFinancialSection />
          </div>

          <PaymentMethodsSection displayCurrency={displayCurrency} setDisplayCurrency={setDisplayCurrency} />

          <div className="mt-10 border-t border-slate-200 pt-8 dark:border-slate-800 md:hidden">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Appearance</p>
            <div className="flex justify-start">
              <GlobalTopNavThemeToggle isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
