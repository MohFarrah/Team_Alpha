type EscrowStatus = 'ESCROWED' | 'RELEASED' | 'PROCESSING'

type EscrowRow = {
  title: string
  entity: string
  trxId: string
  icon: string
  status: EscrowStatus
  amount: string
  subline: string
  actionLabel: string
}

const ESCROW_ROWS: EscrowRow[] = [
  {
    title: 'AI Infrastructure Dev',
    entity: 'Nexus Solutions',
    trxId: '#TRX-8291',
    icon: 'handshake',
    status: 'ESCROWED',
    amount: '$45,000.00',
    subline: 'ETA Release: Oct 24',
    actionLabel: 'Manage',
  },
  {
    title: 'Q3 Backend Scaling',
    entity: 'CloudSync Ltd',
    trxId: '#TRX-7455',
    icon: 'code',
    status: 'RELEASED',
    amount: '$12,800.00',
    subline: 'Released: Oct 18',
    actionLabel: 'Invoice',
  },
  {
    title: 'UI/UX Brand Refresh',
    entity: 'DesignFlow Studio',
    trxId: '#TRX-9001',
    icon: 'palette',
    status: 'PROCESSING',
    amount: '$8,500.00',
    subline: 'Est. 24-48 hours',
    actionLabel: 'Details',
  },
  {
    title: 'Global Localization',
    entity: 'LinguaLink',
    trxId: '#TRX-1234',
    icon: 'public',
    status: 'ESCROWED',
    amount: '$24,350.00',
    subline: 'Milestone: Alpha',
    actionLabel: 'Approve',
  },
]

function statusBadge(status: EscrowStatus) {
  switch (status) {
    case 'ESCROWED':
      return {
        label: 'ESCROWED',
        wrap: 'bg-amber-50 text-amber-700 ring-amber-200',
        dot: 'bg-amber-500',
      }
    case 'RELEASED':
      return {
        label: 'RELEASED',
        wrap: 'bg-green-50 text-green-700 ring-green-200',
        dot: 'bg-green-500',
      }
    case 'PROCESSING':
      return {
        label: 'PROCESSING',
        wrap: 'bg-blue-50 text-blue-700 ring-blue-200',
        dot: 'bg-blue-500',
      }
  }
}

export function EscrowPaymentsView() {
  return (
    <div className="mx-auto w-full max-w-container-max space-y-6">
      <div className="flex items-center gap-2 font-label-sm font-medium text-slate-500">
        <span>Enterprise Finance</span>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="text-indigo-700">Escrow &amp; Payments</span>
      </div>

      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-h1 text-h1 text-on-background">Escrow Control Center</h2>
          <p className="text-body-lg mt-2 text-on-surface-variant">
            Monitor locked assets and release cycles across global contracts.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            className="font-label-md flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-2 text-slate-900 shadow-sm transition-all hover:bg-slate-50"
          >
            <span className="material-symbols-outlined text-[20px]">file_download</span>
            Export Report
          </button>
          <button
            type="button"
            className="font-label-md flex items-center gap-2 rounded-lg bg-primary px-6 py-2 text-on-primary shadow-lg shadow-primary/20 transition-all hover:opacity-90"
          >
            <span className="material-symbols-outlined text-[20px]">account_balance</span>
            Release All Eligible
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="absolute top-0 right-0 p-4 opacity-5 transition-opacity group-hover:opacity-10">
            <span className="material-symbols-outlined text-6xl">payments</span>
          </div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
              <span className="material-symbols-outlined">show_chart</span>
            </div>
            <span className="font-label-md text-on-surface-variant">Total Value Managed</span>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="font-display text-display text-indigo-900">$1,420,850.00</h3>
            <span className="font-label-sm flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-green-600">
              <span className="material-symbols-outlined text-[14px]">arrow_upward</span>
              12%
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="font-label-sm text-slate-400">Since last billing cycle</span>
            <a className="font-label-sm text-indigo-700 hover:underline" href="#">
              Details
            </a>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="absolute top-0 right-0 p-4 opacity-5 transition-opacity group-hover:opacity-10">
            <span className="material-symbols-outlined text-6xl">lock</span>
          </div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                encrypted
              </span>
            </div>
            <span className="font-label-md text-on-surface-variant">Locked in Escrow</span>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="font-display text-display text-on-background">$584,200.00</h3>
            <span className="font-label-sm font-medium text-slate-400">41% of total</span>
          </div>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[41%] rounded-full bg-amber-400" />
            </div>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="absolute top-0 right-0 p-4 opacity-5 transition-opacity group-hover:opacity-10">
            <span className="material-symbols-outlined text-6xl">check_circle</span>
          </div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-700">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
            </div>
            <span className="font-label-md text-on-surface-variant">Released Funds (MTD)</span>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="font-display text-display text-on-background">$836,650.00</h3>
            <span className="font-label-sm font-medium text-indigo-400">v.s. Prev Month</span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="font-label-sm text-slate-400">Next release: In 2 days</span>
            <span className="font-label-sm font-bold text-green-600">ON TRACK</span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-6">
        <section className="col-span-12 space-y-4 lg:col-span-8">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h3 className="font-h3 text-h3 text-on-background">Recent Transactions</h3>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="rounded-lg p-2 text-slate-400 transition-all hover:bg-slate-50 hover:text-slate-600"
                  aria-label="Filter"
                >
                  <span className="material-symbols-outlined">filter_list</span>
                </button>
                <button
                  type="button"
                  className="rounded-lg p-2 text-slate-400 transition-all hover:bg-slate-50 hover:text-slate-600"
                  aria-label="Search"
                >
                  <span className="material-symbols-outlined">search</span>
                </button>
              </div>
            </div>
            <div className="scrollbar-hide overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="font-label-sm px-6 py-4 uppercase tracking-wider text-on-surface-variant">
                      Contract / Entity
                    </th>
                    <th className="font-label-sm px-6 py-4 uppercase tracking-wider text-on-surface-variant">
                      Status
                    </th>
                    <th className="font-label-sm px-6 py-4 text-right uppercase tracking-wider text-on-surface-variant">
                      Amount
                    </th>
                    <th className="font-label-sm px-6 py-4 text-right uppercase tracking-wider text-on-surface-variant">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ESCROW_ROWS.map((row) => {
                    const b = statusBadge(row.status)
                    return (
                      <tr key={row.trxId} className="transition-colors hover:bg-slate-50/80">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded bg-slate-100 text-slate-400">
                              <span className="material-symbols-outlined text-[20px]">{row.icon}</span>
                            </div>
                            <div>
                              <p className="font-bold text-on-background">{row.title}</p>
                              <p className="text-xs text-slate-400">
                                {row.entity} • ID: {row.trxId}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1 ${b.wrap}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${b.dot}`} />
                            {b.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <p className="font-bold text-on-background">{row.amount}</p>
                          <p className="text-xs text-slate-400">{row.subline}</p>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            type="button"
                            className="font-label-md text-indigo-700 transition-colors hover:text-indigo-900"
                          >
                            {row.actionLabel}
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col justify-between gap-4 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center">
              <p className="font-label-sm text-slate-500">Showing 1-4 of 124 transactions</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-slate-400 transition-all hover:bg-white"
                  aria-label="Previous"
                >
                  <span className="material-symbols-outlined text-sm">chevron_left</span>
                </button>
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 bg-white font-bold text-indigo-700"
                >
                  1
                </button>
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 transition-all hover:bg-white"
                >
                  2
                </button>
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-slate-400 transition-all hover:bg-white"
                  aria-label="Next"
                >
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <aside className="col-span-12 space-y-6 lg:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-h3 text-h3 text-on-background">Currency Distribution</h3>
              <span className="material-symbols-outlined text-slate-400">pie_chart</span>
            </div>
            <div className="relative flex justify-center py-4">
              <svg className="h-48 w-48 -rotate-90 transform" viewBox="0 0 192 192">
                <circle cx="96" cy="96" r="80" fill="transparent" stroke="#f1f5f9" strokeWidth="24" />
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  fill="transparent"
                  stroke="#2e3192"
                  strokeWidth="24"
                  strokeDasharray="502"
                  strokeDashoffset="120"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  fill="transparent"
                  stroke="#fbbf24"
                  strokeWidth="24"
                  strokeDasharray="502"
                  strokeDashoffset="400"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  fill="transparent"
                  stroke="#10b981"
                  strokeWidth="24"
                  strokeDasharray="502"
                  strokeDashoffset="460"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-h3 font-bold text-on-background">4</span>
                <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                  Currencies
                </span>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              {[
                { color: 'bg-indigo-700', label: 'US Dollar (USD)', pct: '76%' },
                { color: 'bg-amber-400', label: 'Euro (EUR)', pct: '15%' },
                { color: 'bg-green-500', label: 'British Pound (GBP)', pct: '6%' },
                { color: 'bg-slate-200', label: 'Other', pct: '3%' },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`h-3 w-3 rounded-full ${row.color}`} />
                    <span className="font-label-md text-on-background">{row.label}</span>
                  </div>
                  <span className="font-bold text-on-background">{row.pct}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl bg-indigo-900 p-6 text-white shadow-lg">
            <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/5 blur-3xl" />
            <h3 className="relative z-10 mb-4 font-h3 text-h3">Next Payout Window</h3>
            <div className="relative z-10 space-y-4">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs font-bold tracking-widest text-white/60 uppercase">
                    Estimated Date
                  </p>
                  <p className="text-h2 mt-1 font-bold">Oct 26, 2023</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold tracking-widest text-white/60 uppercase">
                    Total Release
                  </p>
                  <p className="text-h2 mt-1 font-bold">$142k</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-white/10 p-4">
                <span className="material-symbols-outlined text-amber-400">bolt</span>
                <p className="text-sm font-medium">
                  Verify 2 remaining milestones to increase this release by $12k.
                </p>
              </div>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-3 font-bold text-indigo-900 transition-all hover:bg-slate-100"
              >
                <span className="material-symbols-outlined">verified_user</span>
                Verify Milestones
              </button>
            </div>
          </div>
        </aside>
      </div>

      <button
        type="button"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-700 text-white shadow-2xl transition-all hover:scale-110 active:scale-95"
        aria-label="Add"
      >
        <span
          className="material-symbols-outlined text-2xl"
          style={{ fontVariationSettings: "'wght' 600" }}
        >
          add
        </span>
      </button>
    </div>
  )
}
