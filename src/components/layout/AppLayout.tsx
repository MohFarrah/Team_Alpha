import type { ReactNode } from 'react'

import type { NavRole } from '../navigation/Sidebar'
import { Sidebar } from '../navigation/Sidebar'

type Device = 'desktop' | 'mobile'

type AppLayoutProps = {
  children: ReactNode
  device?: Device
  role?: NavRole
}

export function AppLayout({
  children,
  device = 'desktop',
  role = 'employer',
}: AppLayoutProps) {
  if (device === 'mobile') {
    return (
      <div className="min-h-screen bg-background transition-colors duration-300 dark:bg-dark-background">
        <Sidebar role={role} />
        {/* مسافة علوية صغيرة ومسافة سفلية كبيرة للمحتوى */}
        <main className="pt-4 pb-32 text-slate-900 dark:text-slate-100">
          <div className="max-w-6xl mx-auto px-4">
            {children}
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-background transition-colors duration-300 dark:bg-dark-background">
      <Sidebar role={role} />

      <div className="min-w-0 flex-1">
        <main
          className="mx-auto max-w-[1400px] min-w-0 p-8 text-slate-900 dark:text-slate-100"
        >
          {children}
        </main>
      </div>
    </div>
  )
}