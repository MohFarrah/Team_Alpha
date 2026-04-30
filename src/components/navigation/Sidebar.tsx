import { Link, useLocation } from 'react-router-dom'

import { GLOBAL_WORK_WORDMARK_CLASS } from './GlobalTopNav'
import { useProfile, getInitials } from '../../lib/context/ProfileContext'

export type NavRole = 'employer' | 'worker'

export const MOBILE_BOTTOM_NAV_HEIGHT = 'h-16'
export const MOBILE_BOTTOM_NAV_HEIGHT_PX = 64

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
  { to: '/desktop/payments', label: 'Payments Center', icon: 'payments' },
  { to: '/desktop/profile', label: 'Profile', icon: 'person' },
]

const workerItems: NavItem[] = [
  { to: '/desktop/dashboard/worker', label: 'Dashboard', icon: 'dashboard' },
  { to: '/desktop/withdraw', label: 'Withdraw', icon: 'account_balance_wallet' },
  { to: '/desktop/worker/payments/escrow', label: 'Payments Center', icon: 'verified' },
  { to: '/profile', label: 'Profile', icon: 'person' },
]

// Mobile Bottom Navigation
function MobileBottomNav({ role }: { role: NavRole }) {
  const location = useLocation()
  const items = role === 'employer' ? employerItems : workerItems

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
      <div className="border-t border-slate-200 bg-white/95 shadow-lg backdrop-blur-lg dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex items-center justify-around px-2 py-2 pb-[max(0.75rem,env(safe-area-inset-bottom,0.75rem))]">
          {items.map((item) => {
            const active =
              role === 'employer'
                ? isEmployerNavActive(location.pathname, item.to)
                : location.pathname === item.to
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex flex-col items-center gap-0.5 transition-all duration-200 active:scale-95 ${
                  active
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-500 dark:text-slate-500'
                }`}
              >
                <i
                  className={`material-icons text-xl transition-all duration-200 ${
                    active ? 'scale-110' : 'scale-100'
                  }`}
                >
                  {item.icon}
                </i>
                <span
                  className={`text-[9px] font-medium ${
                    active ? 'font-semibold opacity-100' : 'opacity-70'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export function Sidebar({ role }: { role: NavRole }) {
  const location = useLocation()
  const items = role === 'employer' ? employerItems : workerItems
  const { profile } = useProfile()
  const displayName = profile?.display_name || profile?.full_name || (role === 'employer' ? 'Employer' : 'Worker')
  const initials = getInitials(profile?.full_name || profile?.display_name)

  return (
    <>
      <MobileBottomNav role={role} />

      {/* --- DESKTOP SIDEBAR --- */}
      <aside className="sticky top-0 hidden h-screen w-64 flex-col gap-2 border-r border-slate-200 bg-slate-50 p-4 transition-colors duration-300 md:flex dark:border-slate-800 dark:bg-slate-900">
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

        {/* User Info Card in Desktop Sidebar - Bottom */}
        <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
            {profile?.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={displayName}
                className="w-10 h-10 rounded-full object-cover shadow-inner"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-inner">
                {initials}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-black uppercase tracking-wider text-blue-500 dark:text-blue-400">
                {role === 'employer' ? 'Enterprise' : 'Freelancer'}
              </p>
              <p className="text-sm font-bold truncate text-slate-900 dark:text-white">
                {displayName}
              </p>
              {profile?.email && (
                <p className="text-[9px] text-slate-400 dark:text-slate-500 truncate">{profile.email}</p>
              )}
            </div>
            <div className="w-7 h-7 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <span className="material-icons text-blue-500 text-xs">verified</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Spacer for mobile bottom nav */}
      <div className="pb-20 md:pb-0" />
    </>
  )
}