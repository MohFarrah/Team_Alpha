import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { MobileBottomNav } from '../navigation/MobileBottomNav'
import type { NavRole } from '../navigation/Sidebar'
import { Sidebar } from '../navigation/Sidebar'
import { TopBar } from '../navigation/TopBar'

type Device = 'desktop' | 'mobile'

// إضافة الخصائص الجديدة هنا ليتعرف عليها TypeScript
type AppLayoutProps = {
  children: ReactNode
  device?: Device
  role?: NavRole
  isDarkMode: boolean      // تم الإضافة
  toggleDarkMode: () => void // تم الإضافة
}

export function AppLayout({ 
  children, 
  device = 'desktop', 
  role = 'employer',
  isDarkMode,
  toggleDarkMode 
}: AppLayoutProps) {
  
  if (device === 'mobile') {
    const homeTo = role === 'employer' ? '/m/dashboard/employer' : '/m/landing'
    return (
      <div className="min-h-screen bg-[#F7F9FB] dark:bg-slate-950 pb-20 transition-colors duration-300">
        <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 px-4 py-3 backdrop-blur-md">
          <Link to={homeTo} className="text-xl font-bold text-[#2E3192] dark:text-indigo-400">
            GlobalWork
          </Link>
          <div className="flex items-center gap-4">
            {/* زر الدارك مود للموبايل */}
            <button onClick={toggleDarkMode} className="text-slate-500 dark:text-yellow-400">
              <i className="material-icons">{isDarkMode ? 'light_mode' : 'dark_mode'}</i>
            </button>
            <i className="material-icons text-slate-500 dark:text-slate-400">search</i>
            <i className="material-icons text-slate-500 dark:text-slate-400">notifications</i>
          </div>
        </header>
        <main className="p-4">{children}</main>
        <MobileBottomNav role={role} />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#F7F9FB] dark:bg-slate-950 transition-colors duration-300">
      {/* تمرير الحالة للسيدبار إذا أردتِ تلوينه أيضاً */}
      <Sidebar role={role} /> 
      
      <div className="min-w-0 flex-1">
        {/* تمرير الخصائص للـ TopBar ليعمل الزر بداخلها */}
        <TopBar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
        
        <main className="mx-auto max-w-[1400px] p-8 text-slate-900 dark:text-slate-100">
          {children}
        </main>
      </div>
    </div>
  )
}