export function TopBar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-6 py-3 shadow-sm backdrop-blur-md">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative w-full max-w-md">
          <i className="material-icons pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            search
          </i>
          <input
            type="search"
            placeholder="Search contracts, workers, or payments…"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm focus:border-[#2E3192] focus:outline-none focus:ring-2 focus:ring-[#2E3192]/20"
            aria-label="Search"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-full p-2 text-slate-500 transition-all hover:bg-slate-50"
          aria-label="Notifications"
        >
          <i className="material-icons">notifications</i>
        </button>
        <button
          type="button"
          className="rounded-full p-2 text-slate-500 transition-all hover:bg-slate-50"
          aria-label="Help"
        >
          <i className="material-icons">help</i>
        </button>
        <div className="mx-2 h-8 w-px bg-slate-200" />
        <div className="flex cursor-pointer items-center gap-2 rounded-lg p-1 hover:bg-slate-50">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-600">
            <i className="material-icons text-lg">person</i>
          </div>
          <span className="text-sm font-medium text-slate-700">Account</span>
        </div>
      </div>
    </header>
  )
}
