import { useNavigate } from 'react-router-dom';

interface TopBarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function TopBar({ isDarkMode, toggleDarkMode }: TopBarProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 px-4 md:px-8 py-3 shadow-sm backdrop-blur-md transition-colors duration-300">
      
      {/* --- Left Side (Empty/Logo Space) --- */}
      {/* تركنا هذا القسم فارغاً مع flex-1 ليدفع بقية العناصر لجهة اليمين بشكل متناسق */}
      <div className="flex-1 hidden sm:block">
        {/* يمكنكِ وضع عنوان الصفحة هنا مستقبلاً إذا أردتِ */}
      </div>

      {/* --- Right Side: Action Icons & Profile --- */}
      <div className="flex items-center gap-2 md:gap-4 ml-auto">
        
        {/* Dark Mode Toggle Button */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-xl text-slate-500 dark:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all active:scale-90"
          aria-label="Toggle Dark Mode"
        >
          <i className="material-icons text-[22px]">
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </i>
        </button>

        {/* Notifications */}
        <button
          type="button"
          className="rounded-xl p-2 text-slate-500 dark:text-slate-400 transition-all hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-90"
          aria-label="Notifications"
        >
          <div className="relative">
             <i className="material-icons text-[22px]">notifications</i>
             <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500 border-2 border-white dark:border-slate-900"></span>
          </div>
        </button>

        {/* Help (Visible on md+) */}
        <button
          type="button"
          className="hidden md:flex rounded-xl p-2 text-slate-500 dark:text-slate-400 transition-all hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Help"
        >
          <i className="material-icons text-[22px]">help_outline</i>
        </button>

        {/* Vertical Divider */}
        <div className="mx-1 h-6 w-px bg-slate-200 dark:bg-slate-800" />

        {/* Profile/Account Button */}
        <div 
          className="flex cursor-pointer items-center gap-3 rounded-xl p-1.5 pr-3 transition-all hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
          onClick={() => navigate('/profile')} 
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#2E3192] to-[#4F52C4] text-white shadow-md flex-shrink-0 font-black text-xs">
            YA
          </div>
          
          <div className="hidden sm:flex flex-col items-start leading-none">
            <span className="text-xs font-black text-slate-800 dark:text-slate-200">Account</span>
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-tighter mt-1">Verified</span>
          </div>
          <i className="material-icons text-slate-400 text-sm hidden md:block">expand_more</i>
        </div>

      </div>
    </header>
  )
}