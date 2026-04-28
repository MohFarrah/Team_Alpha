import React, { useState, useMemo, useEffect } from 'react';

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
interface EscrowPaymentsViewProps {
  isDarkMode?: boolean;
}

export function EscrowPaymentsView({ isDarkMode }: EscrowPaymentsViewProps) {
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
    <div className="mx-auto w-full max-w-7xl p-4 md:p-6 space-y-8 bg-slate-50 dark:bg-[#0B0E14] min-h-screen text-slate-600 dark:text-slate-300 transition-colors duration-300">
      
      {/* Breadcrumbs */}
      <nav className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest">
        <span>Enterprise Finance</span>
        <span className="material-symbols-outlined text-[10px]">chevron_right</span>
        <span className="text-indigo-600 dark:text-indigo-400">Escrow & Payments</span>
      </nav>

      {/* Header */}
      <header className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Escrow Control Center</h2>
          <p className="text-slate-500 dark:text-slate-400">Monitor locked assets and release cycles across global contracts.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={() => alert('Exporting...')} className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] px-5 py-2.5 text-sm font-bold text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm">
            <span className="material-symbols-outlined text-lg text-slate-400">file_download</span>
            Export Report
          </button>
          <button onClick={handleReleaseAll} className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-black text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all">
            <span className="material-symbols-outlined text-lg">account_balance</span>
            Release All Eligible
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: 'Total Value Managed', val: '$1,420,850.00', change: '+12%', icon: 'show_chart', color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-500/10' },
          { label: 'Locked in Escrow', val: '$584,200.00', sub: '41% of total', icon: 'lock', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10', bar: '41%' },
          { label: 'Released Funds (MTD)', val: '$836,650.00', sub: 'ON TRACK', icon: 'verified', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10' }
        ].map((stat, i) => (
          <div key={i} className="p-6 bg-white dark:bg-[#161B22] rounded-2xl border border-slate-200 dark:border-slate-800/50 shadow-sm dark:shadow-xl">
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
          <div className="bg-white dark:bg-[#161B22] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-2xl overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800/50 flex items-center justify-between">
              <h3 className="font-black text-slate-900 dark:text-white uppercase text-sm tracking-tight">Recent Transactions</h3>
              <div className="flex items-center gap-2">
                {showSearch && (
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search..."
                    className="text-xs bg-slate-50 dark:bg-[#0B0E14] border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 outline-none text-slate-900 dark:text-white focus:border-indigo-500 transition-all"
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                )}
                <button onClick={() => setShowSearch(!showSearch)} className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-white transition-colors">
                  <span className="material-symbols-outlined">search</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full hidden sm:table text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-[#1C2128] text-[10px] uppercase tracking-widest text-slate-500 font-black">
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
                            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-all">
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
                          <button className="text-[11px] font-black text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors uppercase tracking-widest">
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
            <div className="px-6 py-4 bg-slate-50 dark:bg-[#1C2128] flex justify-between items-center border-t border-slate-100 dark:border-slate-800">
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Showing {currentTableData.length} of {filteredRows.length} results
              </p>
              <div className="flex gap-2">
                <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <span className="px-3 py-1 bg-indigo-600 text-white rounded text-xs font-black">{currentPage}</span>
                <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-30">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <aside className="lg:col-span-4 space-y-6">
          {/* Currency Distribution Card */}
          <div className="bg-white dark:bg-[#161B22] rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm dark:shadow-2xl">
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
                  <circle cx="18" cy="18" r="16" fill="none" className="stroke-slate-100 dark:stroke-[#1C2128]" strokeWidth="4"></circle>
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#4F46E5" strokeWidth="4" strokeDasharray="76, 100" strokeLinecap="round"></circle>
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
                { color: 'bg-indigo-500', label: 'USD', percent: '76%', amount: '$1.08M' },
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
          <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden">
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
              className="w-full bg-white text-indigo-900 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all flex items-center justify-center gap-2"
            >
              {isVerifying ? 'Verifying...' : <><span className="material-symbols-outlined text-sm">verified_user</span> Verify Milestones</>}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}