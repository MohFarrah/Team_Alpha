import type { ReactNode } from 'react'

import { MobileBottomNav } from '../navigation/MobileBottomNav'
import type { NavRole } from '../navigation/Sidebar'
import { Sidebar } from '../navigation/Sidebar'

type Device = 'desktop' | 'mobile'

type AppLayoutProps = {
  children: ReactNode
  device?: Device
  role?: NavRole
  isDarkMode: boolean
  toggleDarkMode: () => void
}

/** Scroll padding above fixed bottom nav (< md) + home indicator; restores normal padding at md+. */
const MAIN_MOBILE_NAV_SAFE_PB =
  'pb-[calc(6rem+env(safe-area-inset-bottom,0px))] md:pb-8'

export function AppLayout({
  children,
  device = 'desktop',
  role = 'employer',
  isDarkMode,
  toggleDarkMode,
}: AppLayoutProps) {
  if (device === 'mobile') {
    return (
      <div className="min-h-screen bg-background transition-colors duration-300 dark:bg-dark-background">
        <main className={`p-4 ${MAIN_MOBILE_NAV_SAFE_PB} text-slate-900 dark:text-slate-100`}>{children}</main>
        <MobileBottomNav role={role} />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-background transition-colors duration-300 dark:bg-dark-background">
      <Sidebar role={role} isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

      <div className="min-w-0 flex-1">
        <main
          className={`mx-auto max-w-[1400px] min-w-0 p-8 ${MAIN_MOBILE_NAV_SAFE_PB} text-slate-900 dark:text-slate-100`}
        >
          {children}
        </main>
      </div>
    </div>
  )
}
