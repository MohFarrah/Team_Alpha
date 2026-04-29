import { Link, useLocation } from 'react-router-dom'

import { GLOBAL_WORK_WORDMARK_CLASS, GlobalTopNavThemeToggle } from './GlobalTopNav'

export type NavRole = 'employer' | 'worker'

type NavItem = { to: string; label: string; icon: string }

/** Active state for employer sidebar / mobile nav (nested routes). */
export function isEmployerNavActive(pathname: string, href: string): boolean {
  if (href === '/desktop/dashboard/employer') return pathname === href
  if (href === '/desktop/contracts')
    return pathname.startsWith('/desktop/contracts') || pathname.startsWith('/desktop/workers')
  if (href === '/desktop/payments')
    return pathname.startsWith('/desktop/payments') || pathname === '/desktop/history'
  if (href === '/desktop/profile') return pathname === '/desktop/profile' || pathname === '/profile'
  return pathname === href
}

const employerItems: NavItem[] = [
  { to: '/desktop/dashboard/employer', label: 'Dashboard', icon: 'dashboard' },
  { to: '/desktop/contracts', label: 'Contracts', icon: 'description' },
  { to: '/desktop/payments', label: 'Payments', icon: 'payments' },
  { to: '/desktop/profile', label: 'Profile', icon: 'person' },
]

const workerItems: NavItem[] = [
  { to: '/desktop/dashboard/worker', label: 'Dashboard', icon: 'dashboard' },
  { to: '/desktop/withdraw', label: 'Withdraw', icon: 'account_balance_wallet' },
  { to: '/desktop/worker/payments/escrow', label: 'Escrow', icon: 'verified' },
  { to: '/desktop/worker/history', label: 'History', icon: 'receipt_long' },
  { to: '/profile', label: 'Profile', icon: 'person' },
]

export function Sidebar({
  role,
  isDarkMode,
  toggleDarkMode,
}: {
  role: NavRole
  isDarkMode: boolean
  toggleDarkMode: () => void
}) {
  const location = useLocation()
  const items = role === 'employer' ? employerItems : workerItems

  return (
    <>
      {/* --- DESKTOP SIDEBAR --- */}
      <aside className="hidden md:flex sticky top-0 h-screen w-64 flex-col gap-2 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 transition-colors duration-300">
        <div className="mb-6 shrink-0 px-2">
          <Link
            to={role === 'employer' ? '/desktop/dashboard/employer' : '/desktop/dashboard/worker'}
            className="block"
          >
            <span className={GLOBAL_WORK_WORDMARK_CLASS}>GlobalWork</span>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Enterprise Finance
            </p>
          </Link>
        </div>

        <nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto">
          {items.map((item) => {
            const active =
              role === 'employer' ? isEmployerNavActive(location.pathname, item.to) : location.pathname === item.to
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all duration-200 ${
                  active
                    ? 'bg-white dark:bg-slate-800 font-bold text-primary dark:text-white shadow-sm ring-1 ring-slate-200 dark:ring-slate-700'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                }`}
              >
                <i className={`material-icons text-xl ${active ? 'text-primary dark:text-primary-fixed-dim' : 'text-slate-400 dark:text-slate-500'}`}>
                  {item.icon}
                </i>
                <span className="text-sm">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto flex shrink-0 justify-center border-t border-slate-200 pt-4 dark:border-slate-800">
          <GlobalTopNavThemeToggle isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
        </div>
      </aside>

      {/* --- MOBILE BOTTOM NAVIGATION --- */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom,0px))] transition-colors duration-300">
        {items.map((item) => {
          const active =
            role === 'employer' ? isEmployerNavActive(location.pathname, item.to) : location.pathname === item.to
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center gap-1 px-3 py-1 transition-all duration-300 ${
                active ? 'text-primary dark:text-primary-fixed-dim' : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              <div className={`rounded-full px-4 py-1 transition-all ${active ? 'bg-primary-fixed dark:bg-on-primary-fixed/40' : 'bg-transparent'}`}>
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
