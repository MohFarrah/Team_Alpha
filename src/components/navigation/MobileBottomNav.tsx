import { Link, useLocation } from 'react-router-dom'

import type { NavRole } from './Sidebar'

type Item = { to: string; icon: string; label: string }

function itemsForRole(role: NavRole): Item[] {
  if (role === 'employer') {
    return [
      { to: '/m/dashboard/employer', icon: 'dashboard', label: 'Dashboard' },
      { to: '/m/contracts/details', icon: 'description', label: 'Contracts' },
      { to: '/m/payments/escrow', icon: 'payments', label: 'Payments' },
      { to: '/m/auth', icon: 'person', label: 'Profile' },
    ]
  }
  return [
    { to: '/m/landing', icon: 'dashboard', label: 'Home' },
    { to: '/m/withdraw', icon: 'account_balance_wallet', label: 'Withdraw' },
    { to: '/m/payments/escrow', icon: 'payments', label: 'Payments' },
    { to: '/m/auth', icon: 'person', label: 'Profile' },
  ]
}

export function MobileBottomNav({ role }: { role: NavRole }) {
  const location = useLocation()
  const items = itemsForRole(role)

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t border-slate-200 bg-white py-3">
      {items.map((item) => {
        const active = location.pathname === item.to
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center gap-1 ${
              active ? 'text-[#2E3192]' : 'text-slate-400'
            }`}
          >
            <i className="material-icons text-xl">{item.icon}</i>
            <span className="text-[10px] font-semibold">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
