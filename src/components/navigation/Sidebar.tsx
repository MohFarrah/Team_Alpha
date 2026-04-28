import { Link, useLocation } from 'react-router-dom'

export type NavRole = 'employer' | 'worker'

type NavItem = { to: string; label: string; icon: string }

const employerItems: NavItem[] = [
  { to: '/desktop/dashboard/employer', label: 'Dashboard', icon: 'dashboard' },
  { to: '/desktop/contracts/create', label: 'Contracts', icon: 'description' },
  { to: '/desktop/payments/escrow', label: 'Payments', icon: 'payments' },
  { to: '/desktop/history', label: 'History', icon: 'receipt_long' },
  { to: '/desktop/landing', label: 'Home', icon: 'home' },
]

const workerItems: NavItem[] = [
  { to: '/desktop/dashboard/worker', label: 'Dashboard', icon: 'dashboard' },
  { to: '/desktop/withdraw', label: 'Withdraw', icon: 'account_balance_wallet' },
  { to: '/desktop/worker/payments/escrow', label: 'Escrow', icon: 'verified' },
  { to: '/desktop/worker/history', label: 'History', icon: 'receipt_long' },
  { to: '/desktop/landing', label: 'Home', icon: 'home' },
]

export function Sidebar({ role }: { role: NavRole }) {
  const location = useLocation()
  const items = role === 'employer' ? employerItems : workerItems

  return (
    <aside className="sticky top-0 flex h-screen w-64 flex-col gap-2 border-r border-slate-200 bg-slate-50 p-4">
      <div className="mb-6 px-2">
        <Link to="/desktop/landing" className="block">
          <div className="text-lg font-black leading-none text-[#2E3192]">GlobalWork</div>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-slate-500">
            Enterprise Finance
          </p>
        </Link>
      </div>
      <nav className="flex flex-1 flex-col gap-1">
        {items.map((item) => {
          const active = location.pathname === item.to
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
                active
                  ? 'bg-white font-medium text-indigo-700 shadow-sm ring-1 ring-slate-200'
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              <i className="material-icons text-xl">{item.icon}</i>
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>
      <div className="mt-auto border-t border-slate-200 pt-4">
        <Link
          to="/desktop/auth"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-500 hover:bg-slate-100"
        >
          <i className="material-icons text-xl">settings</i>
          <span className="text-sm">Settings</span>
        </Link>
      </div>
    </aside>
  )
}
