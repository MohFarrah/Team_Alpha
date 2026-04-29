import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { GlobalTopNav, GlobalTopNavBrandLink, GlobalTopNavThemeToggle } from '../navigation/GlobalTopNav'

type AuthPageChromeProps = {
  children: ReactNode
  headerPrompt: string
  headerActionLabel: string
  headerActionTo: string
  isDarkMode: boolean
  toggleDarkMode: () => void
}

export function AuthPageChrome({
  children,
  headerPrompt,
  headerActionLabel,
  headerActionTo,
  isDarkMode,
  toggleDarkMode,
}: AuthPageChromeProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background transition-colors duration-500 dark:bg-dark-background">
      <GlobalTopNav>
        <GlobalTopNavBrandLink to="/" />
        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 md:gap-6">
          <span className="hidden max-w-[200px] truncate text-sm text-on-surface-variant md:inline lg:max-w-none">
            {headerPrompt}
          </span>
          <div className="flex shrink-0 items-center gap-2 md:gap-4">
            <GlobalTopNavThemeToggle isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
            <Link
              to={headerActionTo}
              className="rounded-lg bg-primary px-4 py-2 text-[10px] font-black uppercase tracking-wider text-on-primary transition-all hover:bg-primary-hover active:scale-95 md:px-5 md:py-2.5 md:text-xs"
            >
              {headerActionLabel}
            </Link>
          </div>
        </div>
      </GlobalTopNav>

      <main className="relative flex flex-grow items-center justify-center p-0 md:p-8">
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-50 md:opacity-100">
          <div className="absolute -top-[5%] -left-[5%] h-[30%] w-[50%] rounded-full bg-primary-container/10 blur-[80px]" />
          <div className="absolute -right-[5%] -bottom-[5%] h-[30%] w-[50%] rounded-full bg-blue-500/10 blur-[80px]" />
        </div>

        <div className="relative z-10 w-full md:max-w-[480px] h-full md:h-auto">{children}</div>
      </main>
    </div>
  )
}
