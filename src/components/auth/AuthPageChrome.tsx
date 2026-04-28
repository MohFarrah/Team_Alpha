import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const GOOGLE_ICON =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD0UyxMTG6xHhzzvFgNi5uP6IFjfilIhNwHlLFWNl2wBDUVukaua4A4I7fw8mLzc2yF-SUZ2yDc-DWij4SCcf_yeQMJ4eXk1aK3wJMfN4FKN8C9GgG32gY2D6ICXkI7FzhYVNWvzoKDmMCzaUEjWPY_8UtLBs1iqjo6OzvO1CaTSbN2cIXN0YawqzlBQguh02DNPPfTpdKZ-AruL-sX1VW23CW2ieZFhbYZAg0ohCvtSzpysouWLo33npuPL2IVqz5UkXWHp_5Gq8E'

export { GOOGLE_ICON }

type AuthPageChromeProps = {
  children: ReactNode
  /** e.g. "Already have an account?" */
  headerPrompt: string
  /** e.g. "Sign In" */
  headerActionLabel: string
  headerActionTo: string
}

export function AuthPageChrome({
  children,
  headerPrompt,
  headerActionLabel,
  headerActionTo,
}: AuthPageChromeProps) {
  return (
    <div className="auth-page-bg flex min-h-screen flex-col font-body-md antialiased text-on-surface">
      <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between bg-white/80 px-6 py-4 backdrop-blur-md md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="material-symbols-outlined text-lg text-on-primary">account_balance_wallet</span>
          </div>
          <span className="font-display text-h3 tracking-tight text-primary">GlobalWork</span>
        </Link>
        <div className="flex items-center gap-4">
          <span className="hidden font-label-md text-on-surface-variant sm:inline">{headerPrompt}</span>
          <Link
            to={headerActionTo}
            className="rounded-lg border border-outline-variant px-4 py-2 font-label-md text-primary transition-colors hover:bg-surface-container-low"
          >
            {headerActionLabel}
          </Link>
        </div>
      </header>

      <main className="relative flex flex-grow items-center justify-center overflow-hidden p-6 md:p-8">
        <div className="pointer-events-none absolute top-0 left-0 h-full w-full opacity-40">
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-secondary-container/20 blur-3xl" />
        </div>
        <div className="relative z-10 w-full max-w-[480px]">{children}</div>
      </main>

      <footer className="flex w-full flex-col items-center justify-between gap-4 border-t border-surface-variant bg-white px-6 py-6 md:flex-row md:px-8">
        <div className="font-label-sm text-on-surface-variant">
          © 2026 GlobalWork Finance Inc. All rights reserved.
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          <a className="font-label-sm text-on-surface-variant transition-colors hover:text-primary" href="#">
            Privacy Policy
          </a>
          <a className="font-label-sm text-on-surface-variant transition-colors hover:text-primary" href="#">
            Terms of Use
          </a>
          <a className="font-label-sm text-on-surface-variant transition-colors hover:text-primary" href="#">
            Cookies
          </a>
        </div>
        <div className="flex items-center gap-2 text-on-surface-variant">
          <span className="material-symbols-outlined text-[18px]">language</span>
          <span className="font-label-sm">English (US)</span>
        </div>
      </footer>

      <div className="pointer-events-none fixed right-8 bottom-32 hidden flex-col gap-4 xl:flex">
        <div className="flex w-64 items-center gap-4 rounded-xl border border-surface-variant bg-white/90 p-4 shadow-sm backdrop-blur">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-container text-primary">
            <span className="material-symbols-outlined">security</span>
          </div>
          <div>
            <p className="font-label-sm text-on-surface">SOC2 Compliant</p>
            <p className="text-[11px] text-on-surface-variant">Bank-level security standards</p>
          </div>
        </div>
        <div className="flex w-64 items-center gap-4 rounded-xl border border-surface-variant bg-white/90 p-4 shadow-sm backdrop-blur">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant">
            <span className="material-symbols-outlined">public</span>
          </div>
          <div>
            <p className="font-label-sm text-on-surface">150+ Countries</p>
            <p className="text-[11px] text-on-surface-variant">Truly global payroll infrastructure</p>
          </div>
        </div>
      </div>
    </div>
  )
}
