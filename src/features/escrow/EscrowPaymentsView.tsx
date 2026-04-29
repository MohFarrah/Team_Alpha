import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';

type EscrowStatus = 'ESCROWED' | 'RELEASED' | 'PROCESSING';

type EscrowRow = {
  title: string;
  entity: string;
  trxId: string;
  icon: string;
  status: EscrowStatus;
  amount: string;
  subline: string;
  actionLabel: string;
};

const INITIAL_ROWS: EscrowRow[] = [
  { title: 'AI Infrastructure Dev', entity: 'Nexus Solutions', trxId: '#TRX-8291', icon: 'handshake', status: 'ESCROWED', amount: '$45,000.00', subline: 'ETA Release: Oct 24', actionLabel: 'Manage' },
  { title: 'Q3 Backend Scaling', entity: 'CloudSync Ltd', trxId: '#TRX-7455', icon: 'code', status: 'RELEASED', amount: '$12,800.00', subline: 'Released: Oct 18', actionLabel: 'Invoice' },
  { title: 'UI/UX Brand Refresh', entity: 'DesignFlow Studio', trxId: '#TRX-9001', icon: 'palette', status: 'PROCESSING', amount: '$8,500.00', subline: 'Est. 24-48 hours', actionLabel: 'Details' },
  { title: 'Global Localization', entity: 'LinguaLink', trxId: '#TRX-1234', icon: 'public', status: 'ESCROWED', amount: '$24,350.00', subline: 'Milestone: Alpha', actionLabel: 'Approve' },
];

function statusBadge(status: EscrowStatus) {
  const configs = {
    ESCROWED: { label: 'ESCROWED', wrap: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-amber-500/20', dot: 'bg-amber-500' },
    RELEASED: { label: 'RELEASED', wrap: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/20', dot: 'bg-emerald-500' },
    PROCESSING: { label: 'PROCESSING', wrap: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 ring-blue-500/20', dot: 'bg-blue-500' },
  };
  return configs[status];
}
type EscrowPaymentsViewProps = {
  /** Parent hub when leaving escrow (employer: Payments hub; worker: dashboard). */
  backTo?: string
  backLabel?: string
}

export function EscrowPaymentsView({
  backTo = '/desktop/payments',
  backLabel = 'Back to payments',
}: EscrowPaymentsViewProps) {
    const [rows, setRows] = useState<EscrowRow[]>(INITIAL_ROWS);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isVerifying, setIsVerifying] = useState(false);
  const rowsPerPage = 3;

  const filteredRows = useMemo(() => {
    return rows.filter(row =>
      row.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.entity.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, rows]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * rowsPerPage;
    return filteredRows.slice(firstPageIndex, firstPageIndex + rowsPerPage);
  }, [currentPage, filteredRows]);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const handleReleaseAll = () => {
    if (confirm('Are you sure?')) {
      setRows(prev => prev.map(r => r.status === 'ESCROWED' ? { ...r, status: 'RELEASED', subline: 'Released Just Now' } : r));
    }
  };

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      alert('Verified! ✅');
    }, 2000);
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 p-4 text-slate-600 transition-colors duration-300 animate-in fade-in duration-500 md:p-6 dark:text-slate-300">
      <Link
        to={backTo}
        className="inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary-hover dark:text-primary-fixed-dim dark:hover:text-primary-fixed-dim"
      >
        <span className="material-icons text-base leading-none">arrow_back</span>
        {backLabel}
      </Link>

      {/* Breadcrumbs */}
      <nav className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest">
        <span>Enterprise Finance</span>
        <span className="material-symbols-outlined text-[10px]">chevron_right</span>
        <span className="text-primary dark:text-primary-fixed-dim">Escrow & Payments</span>
      </nav>

      {/* Header */}
      <header className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Escrow Control Center</h2>
          <p className="text-slate-500 dark:text-slate-400">Monitor locked assets and release cycles across global contracts.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={() => alert('Exporting...')} className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition-all hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800">
            <span className="material-symbols-outlined text-lg text-slate-400">file_download</span>
            Export Report
          </button>
          <button onClick={handleReleaseAll} className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-black text-white shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all">
            <span className="material-symbols-outlined text-lg">account_balance</span>
            Release All Eligible
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: 'Total Value Managed', val: '$1,420,850.00', change: '+12%', icon: 'show_chart', color: 'text-primary dark:text-primary-fixed-dim', bg: 'bg-primary-container/10' },
          { label: 'Locked in Escrow', val: '$584,200.00', sub: '41% of total', icon: 'lock', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10', bar: '41%' },
          { label: 'Released Funds (MTD)', val: '$836,650.00', sub: 'ON TRACK', icon: 'verified', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10' }
        ].map((stat, i) => (
          <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 ${stat.bg} rounded-lg ${stat.color}`}>
                <span className="material-symbols-outlined">{stat.icon}</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-[10px] font-black uppercase ${stat.color} bg-slate-100 dark:bg-slate-800/50`}>
                {stat.change || stat.sub}
              </span>
            </div>
            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1 tracking-tight">{stat.val}</h3>
            {stat.bar && (
              <div className="mt-4 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500" style={{ width: stat.bar }}></div>
              </div>
            )}
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-8 space-y-4">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-sm">
            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800/50 flex items-center justify-between">
              <h3 className="font-black text-slate-900 dark:text-white uppercase text-sm tracking-tight">Recent Transactions</h3>
              <div className="flex items-center gap-2">
                {showSearch && (
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search..."
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 outline-none transition-all focus:border-primary-container dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                )}
                <button onClick={() => setShowSearch(!showSearch)} className="p-2 text-slate-400 hover:text-primary dark:hover:text-white transition-colors">
                  <span className="material-symbols-outlined">search</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full hidden sm:table text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    <th className="px-6 py-4">Contract / Entity</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Amount</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                  {currentTableData.map((row) => {
                    const b = statusBadge(row.status);
                    return (
                      <tr key={row.trxId} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-4">
                            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:text-primary dark:group-hover:text-primary-fixed-dim transition-all">
                              <span className="material-symbols-outlined">{row.icon}</span>
                            </div>
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white text-sm">{row.title}</p>
                              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase">{row.entity} • {row.trxId}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-black border ${b.wrap}`}>
                            <span className={`h-1 w-1 rounded-full ${b.dot}`} />
                            {b.label}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <p className="font-black text-slate-900 dark:text-white text-sm tracking-tight">{row.amount}</p>
                          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">{row.subline}</p>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <button className="text-[11px] font-black text-primary dark:text-primary-fixed-dim hover:text-primary-hover dark:hover:text-primary-fixed-dim transition-colors uppercase tracking-widest">
                            {row.actionLabel}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-800/80">
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Showing {currentTableData.length} of {filteredRows.length} results
              </p>
              <div className="flex gap-2">
                <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <span className="px-3 py-1 bg-primary text-white rounded text-xs font-black">{currentPage}</span>
                <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <aside className="lg:col-span-4 space-y-6">
          {/* Currency Distribution Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-black text-slate-900 dark:text-white uppercase text-sm tracking-tight">Currency Distribution</h3>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase mt-1">Portfolio breakdown</p>
              </div>
              <button className="text-slate-400 hover:text-slate-900 dark:hover:text-white"><span className="material-symbols-outlined">more_vert</span></button>
            </div>

            <div className="flex justify-center mb-10">
              <div className="w-40 h-40 relative">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="16" fill="none" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="4"></circle>
                  <circle cx="18" cy="18" r="16" fill="none" stroke="var(--color-primary)" strokeWidth="4" strokeDasharray="76, 100" strokeLinecap="round"></circle>
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#FBBF24" strokeWidth="4" strokeDasharray="15, 100" strokeDashoffset="-76" strokeLinecap="round"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">4</span>
                  <span className="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Assets</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { color: 'bg-primary-container', label: 'USD', percent: '76%', amount: '$1.08M' },
                { color: 'bg-amber-400', label: 'EUR', percent: '15%', amount: '$213K' }
              ].map((cur) => (
                <div key={cur.label}>
                  <div className="flex justify-between text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${cur.color}`}></span>
                      <span>{cur.label}</span>
                    </div>
                    <span>{cur.percent} <span className="text-slate-300 dark:text-slate-600 ml-2">{cur.amount}</span></span>
                  </div>
                  <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full ${cur.color}`} style={{ width: cur.percent }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payout Window */}
          <div className="bg-primary rounded-2xl p-6 text-white shadow-xl shadow-primary/25 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 opacity-80">Next Payout Window</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-[9px] font-bold uppercase opacity-60">Est. Date</p>
                <p className="text-lg font-black tracking-tighter">Oct 26, 2023</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] font-bold uppercase opacity-60">Total Release</p>
                <p className="text-lg font-black tracking-tighter">$142,500</p>
              </div>
            </div>

            <button
              onClick={handleVerify}
              disabled={isVerifying}
              className="w-full bg-white text-on-primary-fixed py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-primary-fixed transition-all flex items-center justify-center gap-2"
            >
              {isVerifying ? 'Verifying...' : <><span className="material-symbols-outlined text-sm">verified_user</span> Verify Milestones</>}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}