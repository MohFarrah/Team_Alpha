import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { MobileBottomNav } from '../navigation/MobileBottomNav'
import type { NavRole } from '../navigation/Sidebar'
import { Sidebar } from '../navigation/Sidebar'
import { TopBar } from '../navigation/TopBar'

type Device = 'desktop' | 'mobile'

type AppLayoutProps = {
  children: ReactNode
  device?: Device
  role?: NavRole
}

export function AppLayout({ children, device = 'desktop', role = 'employer' }: AppLayoutProps) {
  if (device === 'mobile') {
    const homeTo = role === 'employer' ? '/m/dashboard/employer' : '/m/landing'
    return (
      <div className="min-h-screen bg-[#F7F9FB] pb-20">
        <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur-md">
          <Link to={homeTo} className="text-xl font-bold text-[#2E3192]">
            GlobalWork
          </Link>
          <div className="flex gap-4">
            <i className="material-icons text-slate-500">search</i>
            <i className="material-icons text-slate-500">notifications</i>
          </div>
        </header>
        <main className="p-4">{children}</main>
        <MobileBottomNav role={role} />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#F7F9FB]">
      <Sidebar role={role} />
      <div className="min-w-0 flex-1">
        <TopBar />
        <main className="mx-auto max-w-[1400px] p-8">{children}</main>
      </div>
    </div>
  )
}
