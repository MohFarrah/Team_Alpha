const AVA_1 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB8XhlvjRNqvxJDx4xuL2-WncahS8X0e6VWW8QNDU90IIXNQDfbBfNxz6A26loEw4ghY40J18ElCktRQAfGV1g_c1LUyqZMPg64XKz7VKVuGJlgpoAp157PLhkzn7g0gGDsGXbQKTa4jS06l1L5vEJHnwwgoya-b-yDvmNFmA8DLKKaizNYE3ZmHwe_iJllvDvZtZE7Aibm1uKZKvp88o3waN-qdPHxuX-hl5DKJANzVrKuU3CxH9W2O0erAUv1sl0rJQsJLQb9hAE'

const AVA_2 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA5ScmwkkMC4haaHjQd5AIa0Mw4mjlgFiwNpVLa1ehnezp6KlyPGSj6nehgui4aOoMvQ0rYKyYG4vbAxwKj96vDe9Sk20kSQfIDjuyAKXffdJDe5kd9q-7PgZYvNkdnQLDmrveGAXzXWDhwDktPrQKZUFx7Lhz6WbpHiGMSWO3vx9wKJNthJLHGuMqeqcwWC1ybTKoDjzyydYr5PT2iC-tioM4fRRWYNdQoAWIpm1kyvm2Z72h8QhWzsK3HkQfuKP-Sj3btyyDYo8g'

const AVA_3 =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBs4gTGlj96q4J-cW3AXB3d4Zc8JAW707oeBrm_iK21AHvQw9DqKEhSqKtgnGuWnpkBJMcXg_KsI8o1kLGT12rACskYh9mjed4Yf8dscJsx-lFsy2nf1YjYiOMfuGvEdWGWC1bw6r2ynwTNxlcsYN_XOkJgeWoLU4MSl7Y8kk_C6b4HP97iKbDF3az4p8Ifo_IMexhCs9yS8qUI4mCkpfGRJ1m7EO321v110YtXlJ36xyd9ifmgev7CfIqaj7aZWdEf7eWrARpGkis'

type PayeeVisual =
  | { kind: 'img'; src: string; alt: string }
  | { kind: 'initials'; text: string; className: string }
  | { kind: 'icon'; icon: string; wrapClass: string }

type TxStatus = 'Completed' | 'Processing' | 'Failed' | 'Pending'

type TxRow = {
  date: string
  time: string
  typeLabel: string
  typeIcon: string
  typeIconWrap: string
  payeePrimary: string
  payeeSecondary: string
  payee: PayeeVisual
  status: TxStatus
  amount: string
}

const ROWS: TxRow[] = [
  {
    date: 'Oct 24, 2023',
    time: '14:32 UTC',
    typeLabel: 'Invoice Payment',
    typeIcon: 'account_balance_wallet',
    typeIconWrap: 'rounded-full bg-blue-50 text-blue-600',
    payeePrimary: 'Nova Digital Ltd.',
    payeeSecondary: 'ID: TRN-9921-X',
    payee: { kind: 'img', src: AVA_1, alt: 'Payee' },
    status: 'Completed',
    amount: '$12,450.00',
  },
  {
    date: 'Oct 23, 2023',
    time: '09:15 UTC',
    typeLabel: 'Withdrawal',
    typeIcon: 'outbound',
    typeIconWrap: 'rounded-full bg-amber-50 text-amber-600',
    payeePrimary: 'Internal Wallet',
    payeeSecondary: 'to Chase *4421',
    payee: {
      kind: 'initials',
      text: 'GW',
      className: 'bg-indigo-50 text-indigo-600',
    },
    status: 'Processing',
    amount: '$4,200.00',
  },
  {
    date: 'Oct 22, 2023',
    time: '18:45 UTC',
    typeLabel: 'Contract Fee',
    typeIcon: 'account_balance_wallet',
    typeIconWrap: 'rounded-full bg-blue-50 text-blue-600',
    payeePrimary: 'Marcus Wright',
    payeeSecondary: 'ID: TRN-8812-Y',
    payee: { kind: 'img', src: AVA_2, alt: 'Payee' },
    status: 'Completed',
    amount: '$850.00',
  },
  {
    date: 'Oct 21, 2023',
    time: '11:02 UTC',
    typeLabel: 'Invoice Payment',
    typeIcon: 'account_balance_wallet',
    typeIconWrap: 'rounded-full bg-blue-50 text-blue-600',
    payeePrimary: 'Zenith Solutions',
    payeeSecondary: 'ID: TRN-7734-P',
    payee: { kind: 'img', src: AVA_3, alt: 'Payee' },
    status: 'Failed',
    amount: '$2,900.00',
  },
  {
    date: 'Oct 20, 2023',
    time: '15:55 UTC',
    typeLabel: 'Invoice Payment',
    typeIcon: 'account_balance_wallet',
    typeIconWrap: 'rounded-full bg-blue-50 text-blue-600',
    payeePrimary: 'Alpha Systems',
    payeeSecondary: 'ID: TRN-1123-Z',
    payee: {
      kind: 'icon',
      icon: 'business',
      wrapClass: 'bg-slate-100 text-slate-400',
    },
    status: 'Pending',
    amount: '$18,200.00',
  },
]

function statusBadgeClass(status: TxStatus) {
  switch (status) {
    case 'Completed':
      return 'bg-emerald-50 text-emerald-700 ring-emerald-100'
    case 'Processing':
      return 'bg-amber-50 text-amber-700 ring-amber-100'
    case 'Failed':
      return 'bg-red-50 text-red-700 ring-red-100'
    case 'Pending':
      return 'bg-blue-50 text-blue-700 ring-blue-100'
    default:
      return 'bg-slate-50 text-slate-700 ring-slate-100'
  }
}

function PayeeCell({ payee }: { payee: PayeeVisual }) {
  if (payee.kind === 'img') {
    return (
      <div className="h-8 w-8 overflow-hidden rounded-full bg-slate-100">
        <img src={payee.src} alt={payee.alt} className="h-full w-full object-cover" />
      </div>
    )
  }
  if (payee.kind === 'initials') {
    return (
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold ${payee.className}`}
      >
        {payee.text}
      </div>
    )
  }
  return (
    <div
      className={`flex h-8 w-8 items-center justify-center rounded-full ${payee.wrapClass}`}
    >
      <span className="material-symbols-outlined">{payee.icon}</span>
    </div>
  )
}

export function TransactionHistoryView() {
  return (
    <div className="mx-auto w-full max-w-container-max space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h2 className="font-display text-display text-on-surface">Transaction History</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Review and manage all enterprise cross-border transfers.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            className="font-label-md text-label-md flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-900 shadow-sm transition-colors hover:bg-slate-50"
          >
            <span className="material-symbols-outlined text-[20px]">filter_list</span>
            Advanced Filters
          </button>
          <button
            type="button"
            className="font-label-md text-label-md flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-900 shadow-sm transition-colors hover:bg-slate-50"
          >
            <span className="material-symbols-outlined text-[20px]">download</span>
            Export CSV
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex min-w-[180px] flex-col gap-1">
          <label className="font-label-sm text-label-sm text-slate-500">Date Range</label>
          <select className="font-body-md text-body-md rounded-lg border border-slate-200 bg-slate-50 p-2 focus:border-primary focus:ring-2 focus:ring-primary">
            <option>Last 30 Days</option>
            <option>Last Quarter</option>
            <option>Year to Date</option>
            <option>Custom Range</option>
          </select>
        </div>
        <div className="flex min-w-[150px] flex-col gap-1">
          <label className="font-label-sm text-label-sm text-slate-500">Type</label>
          <select className="font-body-md text-body-md rounded-lg border border-slate-200 bg-slate-50 p-2 focus:border-primary focus:ring-2 focus:ring-primary">
            <option>All Types</option>
            <option>Invoice Payment</option>
            <option>Contract Fee</option>
            <option>Withdrawal</option>
          </select>
        </div>
        <div className="flex min-w-[150px] flex-col gap-1">
          <label className="font-label-sm text-label-sm text-slate-500">Status</label>
          <select className="font-body-md text-body-md rounded-lg border border-slate-200 bg-slate-50 p-2 focus:border-primary focus:ring-2 focus:ring-primary">
            <option>All Statuses</option>
            <option>Completed</option>
            <option>Pending</option>
            <option>Processing</option>
            <option>Failed</option>
          </select>
        </div>
        <div className="flex min-w-[150px] flex-col gap-1">
          <label className="font-label-sm text-label-sm text-slate-500">Currency</label>
          <select className="font-body-md text-body-md rounded-lg border border-slate-200 bg-slate-50 p-2 focus:border-primary focus:ring-2 focus:ring-primary">
            <option>USD ($)</option>
            <option>EUR (€)</option>
            <option>GBP (£)</option>
            <option>JPY (¥)</option>
          </select>
        </div>
        <div className="ml-auto self-end">
          <button type="button" className="font-label-md text-label-md px-4 text-primary hover:underline">
            Clear All
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="scrollbar-hide overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="font-label-md text-label-md px-6 py-4 uppercase tracking-wider text-slate-500">
                  Date
                </th>
                <th className="font-label-md text-label-md px-6 py-4 uppercase tracking-wider text-slate-500">
                  Transaction Type
                </th>
                <th className="font-label-md text-label-md px-6 py-4 uppercase tracking-wider text-slate-500">
                  Payee/Payer
                </th>
                <th className="font-label-md text-label-md px-6 py-4 uppercase tracking-wider text-slate-500">
                  Status
                </th>
                <th className="font-label-md text-label-md px-6 py-4 text-right uppercase tracking-wider text-slate-500">
                  Amount
                </th>
                <th className="px-6 py-4" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ROWS.map((row, i) => (
                <tr key={i} className="transition-colors hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-body-md text-body-md text-slate-900">{row.date}</span>
                      <span className="text-[12px] text-slate-400">{row.time}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center ${row.typeIconWrap}`}
                      >
                        <span className="material-symbols-outlined text-[18px]">{row.typeIcon}</span>
                      </div>
                      <span className="font-body-md text-body-md font-medium text-slate-900">
                        {row.typeLabel}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <PayeeCell payee={row.payee} />
                      <div className="flex flex-col">
                        <span className="font-body-md text-body-md text-slate-900">
                          {row.payeePrimary}
                        </span>
                        <span className="text-[12px] text-slate-400">{row.payeeSecondary}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-semibold ring-1 ${statusBadgeClass(row.status)}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-body-md text-body-md font-bold text-slate-900">
                      {row.amount}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                      aria-label="Row actions"
                    >
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-label-sm text-label-sm text-slate-500">
            Showing 1 to 5 of 124 results
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-400 hover:text-slate-600"
              aria-label="Previous page"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            <div className="flex gap-1">
              <button
                type="button"
                className="font-label-sm text-label-sm h-8 w-8 rounded-lg bg-primary text-on-primary"
              >
                1
              </button>
              <button
                type="button"
                className="font-label-sm text-label-sm h-8 w-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              >
                2
              </button>
              <button
                type="button"
                className="font-label-sm text-label-sm h-8 w-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              >
                3
              </button>
              <span className="flex h-8 w-8 items-center justify-center text-slate-400">...</span>
              <button
                type="button"
                className="font-label-sm text-label-sm h-8 w-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              >
                25
              </button>
            </div>
            <button
              type="button"
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-400 hover:text-slate-600"
              aria-label="Next page"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase text-slate-500">Monthly Volume</span>
            <span className="material-symbols-outlined text-emerald-500">trending_up</span>
          </div>
          <p className="font-display text-h1 text-slate-900">$248,590.00</p>
          <p className="mt-1 text-[12px] font-medium text-emerald-600">+12.5% from last month</p>
        </div>
        <div className="col-span-12 rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-label-sm text-label-sm uppercase text-slate-500">Pending Approval</span>
            <span className="material-symbols-outlined text-amber-500">schedule</span>
          </div>
          <p className="font-display text-h1 text-slate-900">14</p>
          <p className="mt-1 text-[12px] font-medium text-slate-500">Totaling $42,100.00</p>
        </div>
        <div className="group relative col-span-12 overflow-hidden rounded-xl border border-indigo-950 bg-indigo-900 p-6 shadow-sm lg:col-span-4">
          <div className="relative z-10">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase text-indigo-300">
                Total Wallets Balance
              </span>
              <span className="material-symbols-outlined text-indigo-400">account_balance_wallet</span>
            </div>
            <p className="font-display text-h1 text-white">$1,420,900.55</p>
            <div className="mt-4">
              <button
                type="button"
                className="font-label-md text-label-md rounded-lg bg-white/10 px-4 py-2 text-white transition-colors hover:bg-white/20"
              >
                Manage Funds
              </button>
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl transition-transform group-hover:scale-110" />
        </div>
      </div>

      <footer className="mt-4 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 text-[12px] text-slate-400 sm:flex-row sm:items-center">
        <p>© 2026 GlobalWork Enterprise Finance Inc. All rights reserved.</p>
        <div className="flex flex-wrap gap-4">
          <a className="hover:text-primary" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-primary" href="#">
            Terms of Service
          </a>
          <a className="hover:text-primary" href="#">
            System Status
          </a>
        </div>
      </footer>
    </div>
  )
}
