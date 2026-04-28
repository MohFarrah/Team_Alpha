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
    <>
      {/* --- DESKTOP SIDEBAR --- */}
      <aside className="hidden md:flex sticky top-0 h-screen w-64 flex-col gap-2 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 transition-colors duration-300">
        <div className="mb-6 px-2">
          <Link to="/desktop/landing" className="block">
            <div className="text-lg font-black leading-none text-[#2E3192] dark:text-indigo-400">GlobalWork</div>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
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
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all duration-200 ${
                  active
                    ? 'bg-white dark:bg-slate-800 font-bold text-[#2E3192] dark:text-white shadow-sm ring-1 ring-slate-200 dark:ring-slate-700'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                }`}
              >
                <i className={`material-icons text-xl ${active ? 'text-[#2E3192] dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}>
                  {item.icon}
                </i>
                <span className="text-sm">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto border-t border-slate-200 dark:border-slate-800 pt-4">
          <Link
            to="/desktop/auth"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <i className="material-icons text-xl">settings</i>
            <span className="text-sm font-medium">Settings</span>
          </Link>
        </div>
      </aside>

      {/* --- MOBILE BOTTOM NAVIGATION --- */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg px-2 pb-safe-area-inset-bottom pt-2 transition-colors duration-300">
        {items.map((item) => {
          const active = location.pathname === item.to
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center gap-1 px-3 py-1 transition-all duration-300 ${
                active ? 'text-[#2E3192] dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              <div className={`rounded-full px-4 py-1 transition-all ${active ? 'bg-indigo-50 dark:bg-indigo-900/40' : 'bg-transparent'}`}>
                <i className={`material-icons text-2xl ${active ? 'scale-110' : 'scale-100'}`}>
                  {item.icon}
                </i>
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-tighter ${active ? 'opacity-100' : 'opacity-60'}`}>
                {item.label}
              </span>
            </Link>
          )
        })}
      </nav>
    </>
  )
}