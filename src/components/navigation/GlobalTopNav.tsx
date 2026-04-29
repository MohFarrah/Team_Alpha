import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

/** Standard top bar height — use `pt-16` under fixed navs */
export const GLOBAL_TOP_NAV_PT_MAIN = 'pt-16'

const shellRowClasses =
  'flex h-16 w-full shrink-0 items-center justify-between gap-3 border-b border-outline-variant/80 dark:border-dark-outline-variant/80 bg-surface-container-lowest/90 dark:bg-dark-surface/90 px-4 md:px-8 shadow-sm backdrop-blur-md transition-colors duration-300'

type GlobalTopNavProps = {
  children: ReactNode
  position?: 'sticky' | 'fixed' | 'relative'
  zIndexClass?: string
  className?: string
  /** Extra classes on the outer header (e.g. relative for dropdowns) */
  headerClassName?: string
}

export function GlobalTopNav({
  children,
  position = 'sticky',
  zIndexClass = 'z-40',
  className = '',
  headerClassName = '',
}: GlobalTopNavProps) {
  const positionCls =
    position === 'fixed'
      ? 'fixed top-0 right-0 left-0'
      : position === 'sticky'
        ? 'sticky top-0'
        : 'relative'
  const zCls = zIndexClass.length > 0 ? `${zIndexClass} ` : ''
  return (
    <header className={`${zCls}${positionCls} ${shellRowClasses} ${headerClassName} ${className}`}>{children}</header>
  )
}

type ThemeToggleProps = {
  isDarkMode: boolean
  toggleDarkMode: () => void
  className?: string
}

export function GlobalTopNavThemeToggle({ isDarkMode, toggleDarkMode, className = '' }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-transparent text-on-surface-variant transition-colors hover:bg-surface-container-low dark:text-primary-fixed-dim dark:hover:bg-dark-surface-container-low ${className}`}
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className="material-icons text-[22px] leading-none">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
    </button>
  )
}

/** Text-only mark — primary gradient (frost accent on dark) */
export const GLOBAL_WORK_WORDMARK_CLASS =
  'bg-gradient-to-r from-primary via-primary-container to-primary-hover bg-clip-text font-black tracking-tight text-transparent transition-opacity hover:opacity-90 text-xl sm:text-2xl dark:from-primary-fixed-dim dark:via-primary-container dark:to-primary-fixed-dim'

type BrandLinkProps = {
  to?: string
  onClick?: () => void
}

/** Wordmark only — “GlobalWork” in primary gradient */
export function GlobalTopNavBrandLink({ to = '/', onClick }: BrandLinkProps) {
  const wordmark = <span className={GLOBAL_WORK_WORDMARK_CLASS}>GlobalWork</span>

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="min-w-0 shrink-0 cursor-pointer text-left">
        {wordmark}
      </button>
    )
  }

  return (
    <Link to={to} className="min-w-0 shrink-0">
      {wordmark}
    </Link>
  )
}
