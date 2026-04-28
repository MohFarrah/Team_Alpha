import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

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
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950 transition-colors duration-500">
      
      {/* Header - متجاوب بشكل أفضل */}
      <header className="sticky top-0 z-40 flex h-16 md:h-20 w-full items-center justify-between border-b border-slate-100 dark:border-slate-800/50 bg-white/80 dark:bg-slate-950/80 px-4 md:px-12 backdrop-blur-xl">
        <Link to="/" className="flex items-center gap-2 md:gap-3 group">
          <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-lg md:rounded-xl bg-indigo-600 shadow-indigo-200 dark:shadow-none">
            <span className="material-symbols-outlined text-sm md:text-xl text-white">account_balance_wallet</span>
          </div>
          <span className="text-sm md:text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase">GlobalWork</span>
        </Link>
        
        <div className="flex items-center gap-2 md:gap-6">
          <button
            onClick={toggleDarkMode}
            className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-400 hover:ring-2 ring-indigo-500 transition-all"
          >
            <span className="material-symbols-outlined text-[18px] md:text-[20px]">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <Link
            to={headerActionTo}
            className="rounded-xl bg-slate-900 dark:bg-white px-4 py-2 md:px-5 md:py-2.5 text-[10px] md:text-xs font-black uppercase tracking-wider text-white dark:text-slate-900 transition-all active:scale-95"
          >
            {headerActionLabel}
          </Link>
        </div>
      </header>

      {/* Main Content - إلغاء الـ Padding الكبير على الموبايل */}
      <main className="relative flex flex-grow items-center justify-center p-0 md:p-8">
        {/* Ambient Glow - خفيف جداً على الموبايل */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-50 md:opacity-100">
          <div className="absolute -top-[5%] -left-[5%] h-[30%] w-[50%] rounded-full bg-indigo-500/10 blur-[80px]" />
          <div className="absolute -right-[5%] -bottom-[5%] h-[30%] w-[50%] rounded-full bg-blue-500/10 blur-[80px]" />
        </div>

        {/* Content Wrapper - ملء الشاشة على الموبايل */}
        <div className="relative z-10 w-full md:max-w-[480px] h-full md:h-auto">
          {children}
        </div>
      </main>
    </div>
  )
}