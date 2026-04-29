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
  showTooltip?: boolean
  variant?: 'default' | 'floating' | 'mobile-header'
}

export function GlobalTopNavThemeToggle({ 
  isDarkMode, 
  toggleDarkMode, 
  className = '',
  showTooltip = true,
  variant = 'default'
}: ThemeToggleProps) {
  const variants = {
    default: `
      group relative flex h-10 w-10 shrink-0 items-center justify-center 
      rounded-xl border border-slate-200 dark:border-slate-700
      bg-white dark:bg-slate-800 
      text-slate-600 dark:text-slate-300
      transition-all duration-300 ease-out
      hover:scale-110 hover:shadow-md
      active:scale-95
    `,
    floating: `
      group relative flex h-11 w-11 shrink-0 items-center justify-center 
      rounded-2xl
      bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900
      text-slate-600 dark:text-slate-300
      shadow-lg shadow-slate-200/50 dark:shadow-slate-800/50
      transition-all duration-300 ease-out
      hover:scale-110 hover:shadow-xl hover:rotate-6
      active:scale-95
      border border-slate-200/50 dark:border-slate-700/50
      backdrop-blur-sm
    `,
    'mobile-header': `
  group relative flex h-8 w-8 items-center justify-center  // قللنا من 9x9 إلى 8x8
  rounded-full
  bg-slate-100 dark:bg-slate-800
  text-slate-600 dark:text-slate-300
  transition-all duration-300 ease-out
  hover:bg-slate-200 dark:hover:bg-slate-700
  active:scale-95
  shadow-sm
    `
  }

  const iconVariants = {
    default: 'material-icons text-[22px] leading-none transition-all duration-500 ease-out',
    floating: 'material-icons text-2xl leading-none transition-all duration-500 ease-out group-hover:rotate-12',
    'mobile-header': 'material-icons text-[20px] leading-none transition-all duration-500 ease-out'
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={toggleDarkMode}
        className={`theme-toggle ${variants[variant]} ${className}`}  // ← أضف theme-toggle هنا
        aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <span className={`
          ${iconVariants[variant]}
          ${isDarkMode ? 'rotate-12 scale-110' : 'rotate-0 scale-100'}
        `}>
          {isDarkMode ? 'light_mode' : 'dark_mode'}
        </span>

        {/* Ripple effect */}
        <span className="absolute inset-0 rounded-inherit bg-current opacity-0 transition-opacity group-active:opacity-10" />
      </button>

      {/* Tooltip for desktop */}
      {showTooltip && variant !== 'mobile-header' && (
        <span className="
          absolute -top-8 left-1/2 -translate-x-1/2 
          whitespace-nowrap rounded-md 
          bg-slate-800 px-2 py-1 
          text-[10px] font-semibold text-white 
          opacity-0 transition-all duration-200
          pointer-events-none
          group-hover:opacity-100 group-hover:-translate-y-1
          dark:bg-slate-700
        ">
          {isDarkMode ? 'Light mode' : 'Dark mode'}
          <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rotate-45 bg-slate-800 dark:bg-slate-700" />
        </span>
      )}
    </div>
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
      <button type="button" onClick={onClick} className="min-w-0 shrink-0 cursor-pointer text-left transition-transform hover:scale-105 active:scale-95">
        {wordmark}
      </button>
    )
  }

  return (
    <Link to={to} className="min-w-0 shrink-0 transition-transform hover:scale-105 active:scale-95">
      {wordmark}
    </Link>
  )
}

// Additional utility: A standalone version with brand and theme toggle for top navs
type GlobalTopNavStandardProps = {
  isDarkMode: boolean
  toggleDarkMode: () => void
  brandLinkTo?: string
  showThemeToggle?: boolean
  rightContent?: ReactNode
}

export function GlobalTopNavStandard({
  isDarkMode,
  toggleDarkMode,
  brandLinkTo = '/',
  showThemeToggle = true,
  rightContent,
}: GlobalTopNavStandardProps) {
  return (
    <GlobalTopNav>
      <div className="flex items-center gap-4">
        <GlobalTopNavBrandLink to={brandLinkTo} />
      </div>
      <div className="flex items-center gap-3">
        {rightContent}
        {showThemeToggle && (
          <GlobalTopNavThemeToggle 
            isDarkMode={isDarkMode} 
            toggleDarkMode={toggleDarkMode} 
            variant="default"
          />
        )}
      </div>
    </GlobalTopNav>
  )
}