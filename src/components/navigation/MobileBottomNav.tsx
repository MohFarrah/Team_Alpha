import { Link, useLocation } from 'react-router-dom'
import { isEmployerNavActive, type NavRole } from './Sidebar'

type Item = { to: string; icon: string; label: string }

function itemsForRole(role: NavRole): Item[] {
  if (role === 'employer') {
    return [
      { to: '/desktop/dashboard/employer', icon: 'dashboard', label: 'Dashboard' },
      { to: '/desktop/contracts', icon: 'description', label: 'Contracts' },
      { to: '/desktop/payments', icon: 'payments', label: 'Payments' },
      { to: '/desktop/profile', icon: 'person', label: 'Profile' },
    ]
  }
  return [
    { to: '/m/landing', icon: 'dashboard', label: 'Home' },
    { to: '/m/withdraw', icon: 'account_balance_wallet', label: 'Withdraw' },
    { to: '/m/payments/escrow', icon: 'payments', label: 'Payments' },
    { to: '/profile', icon: 'person', label: 'Profile' },
  ]
}

export function MobileBottomNav({ role }: { role: NavRole }) {
  const location = useLocation()
  const items = itemsForRole(role)

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t border-slate-100 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      {/* - pb-[env(safe-area-inset-bottom)]: حماية لأجهزة iPhone الجديدة
          - max-w-md mx-auto: لضمان شكل جميل حتى لو فُتح الرابط من تابلت
      */}
      <div className="flex justify-around items-center pt-3 pb-[env(safe-area-inset-bottom,1.25rem)] px-2 max-w-md mx-auto">
        {items.map((item) => {
          const active =
            role === 'employer' ? isEmployerNavActive(location.pathname, item.to) : location.pathname === item.to
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`relative flex flex-col items-center gap-1.5 transition-all duration-300 active:scale-90 ${
                active ? 'text-primary' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {/* مؤشر خلفية خفيف للأيقونة النشطة */}
              <div className={`flex items-center justify-center rounded-2xl px-5 py-1.5 transition-all duration-300 ${
                active ? 'bg-primary-fixed/80 shadow-inner' : 'bg-transparent'
              }`}>
                <i className={`material-icons text-2xl transition-transform ${active ? 'scale-110' : 'scale-100'}`}>
                  {item.icon}
                </i>
              </div>
              
              <span className={`text-[10px] font-black uppercase tracking-tighter transition-all ${
                active ? 'opacity-100 translate-y-0' : 'opacity-60'
              }`}>
                {item.label}
              </span>

              {/* نقطة صغيرة أسفل العنصر النشط */}
              {active && (
                <span className="absolute -top-1 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_var(--color-primary)]" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}