import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { AppLayout } from '../layout/AppLayout'
import { useProfile } from '../../lib/context/ProfileContext'

type RequiredRole = 'employer' | 'worker'

type Props = {
  children: ReactNode
  requiredRole: RequiredRole
  device?: 'desktop' | 'mobile'
}

const ROLE_HOME: Record<string, string> = {
  employer: '/desktop/dashboard/employer',
  worker: '/desktop/dashboard/worker',
  admin: '/desktop/dashboard/employer',
}

// ─── Loading skeleton ─────────────────────────────────────────────────────────

function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#0B0E14]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-primary dark:border-slate-700 dark:border-t-primary" />
        <p className="text-sm font-bold text-slate-400 dark:text-slate-500">Loading…</p>
      </div>
    </div>
  )
}

// ─── Access denied screen ─────────────────────────────────────────────────────

function AccessDeniedScreen({
  actualRole,
  requiredRole,
}: {
  actualRole: string
  requiredRole: RequiredRole
}) {
  const home = ROLE_HOME[actualRole] ?? '/'

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6 dark:bg-[#0B0E14]">
      <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-300 rounded-3xl border border-red-200 bg-white p-8 text-center shadow-2xl dark:border-red-900/50 dark:bg-slate-900">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 dark:bg-red-900/20">
          <span className="material-icons text-3xl text-red-500">lock</span>
        </div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">Access Denied</h1>
        <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
          This page is only accessible to{' '}
          <span className="font-bold capitalize text-slate-700 dark:text-slate-200">{requiredRole}</span>{' '}
          accounts. You are signed in as a{' '}
          <span className="font-bold capitalize text-red-600 dark:text-red-400">{actualRole}</span>.
        </p>
        <a
          href={home}
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-black text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover active:scale-95"
        >
          <span className="material-icons text-base">home</span>
          Go to my dashboard
        </a>
      </div>
    </div>
  )
}

// ─── Protected Route ──────────────────────────────────────────────────────────

export function ProtectedRoute({ children, requiredRole, device = 'desktop' }: Props) {
  const { profile, loading } = useProfile()
  const location = useLocation()

  // Still resolving the session — show a spinner, not a redirect
  if (loading) return <LoadingScreen />

  // Not authenticated — send to login, preserve intended destination
  if (!profile) {
    return <Navigate to="/desktop/auth" state={{ from: location }} replace />
  }

  // Wrong role — show a clear access-denied screen
  if (profile.role !== requiredRole && profile.role !== 'admin') {
    return <AccessDeniedScreen actualRole={profile.role} requiredRole={requiredRole} />
  }

  return (
    <AppLayout device={device} role={requiredRole}>
      {children}
    </AppLayout>
  )
}
