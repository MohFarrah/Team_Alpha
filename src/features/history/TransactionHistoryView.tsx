import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyTransactions } from '../../lib/services/escrow';

// --- Types ---
type TxStatus = 'Completed' | 'Processing' | 'Failed' | 'Pending';
type TxRow = {
  id: string;
  date: string;
  time: string;
  typeLabel: string;
  payeePrimary: string;
  payeeSecondary: string;
  status: TxStatus;
  amount: string;
  amountRaw: number;
};

const EVENT_TYPE_LABELS: Record<string, string> = {
  escrow_fund: 'Escrow Funding',
  payment_release: 'Payment Release',
  withdrawal_hold: 'Withdrawal',
  withdrawal_settle: 'Withdrawal Settled',
  platform_fee: 'Platform Fee',
};

function mapLedgerTx(txs: Awaited<ReturnType<typeof getMyTransactions>>): TxRow[] {
  return (txs ?? []).map((tx) => {
    const dt = new Date(tx.created_at ?? Date.now());
    const date = dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const time = dt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) + ' UTC';
    const entries: { direction: string; amount_minor: number; currency: string }[] =
      Array.isArray(tx.ledger_entries) ? tx.ledger_entries as { direction: string; amount_minor: number; currency: string }[] : [];
    const debit = entries.find((e) => e.direction === 'D');
    const amountMinor = debit?.amount_minor ?? 0;
    const currency = debit?.currency ?? 'USD';
    const amountRaw = amountMinor / 100;
    const amount = new Intl.NumberFormat('en-US', {
      style: 'currency', currency, minimumFractionDigits: 2,
    }).format(amountRaw);
    const label = EVENT_TYPE_LABELS[tx.event_type ?? ''] ?? (tx.event_type ?? 'Transaction');
    const shortId = tx.id ? tx.id.slice(0, 8).toUpperCase() : '—';
    const meta = tx.metadata as { notes?: string } | null | undefined
    const notes = meta?.notes?.trim()
    return {
      id: shortId,
      date,
      time,
      typeLabel: label,
      payeePrimary: notes || label,
      payeeSecondary: `ID: ${shortId}`,
      status: 'Completed' as TxStatus,
      amount,
      amountRaw,
    };
  });
}

// --- Sub-Components ---
function StatusBadge({ status }: { status: TxStatus }) {
  const styles = {
    Completed: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 ring-emerald-200/50 dark:ring-emerald-800/50',
    Processing: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 ring-amber-200/50 dark:ring-amber-800/50',
    Failed: 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 ring-red-200/50 dark:ring-red-800/50',
    Pending: 'bg-primary-fixed dark:bg-on-primary-fixed/20 text-primary-hover dark:text-primary-fixed-dim ring-primary-fixed/50 dark:ring-primary/30',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${styles[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${status === 'Completed' ? 'bg-emerald-500' : status === 'Failed' ? 'bg-red-500' : 'bg-current animate-pulse'}`} />
      {status}
    </span>
  );
}

type TransactionHistoryViewProps = {
  backTo?: string
  backLabel?: string
}

export function TransactionHistoryView({
  backTo = '/desktop/payments',
  backLabel = 'Back to payments',
}: TransactionHistoryViewProps) {
  // State
  const [allRows, setAllRows] = useState<TxRow[]>([]);
  const [txLoading, setTxLoading] = useState(true);

  useEffect(() => {
    getMyTransactions()
      .then((data) => setAllRows(mapLedgerTx(data)))
      .catch(() => setAllRows([]))
      .finally(() => setTxLoading(false));
  }, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPayment, setNewPayment] = useState({ payee: '', amount: '', type: 'Invoice Payment' });
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  // Handlers
  const handleAddNewPayment = () => {
    if (!newPayment.payee || !newPayment.amount) return;

    const newEntry: TxRow = {
      id: `TRN-${Math.floor(1000 + Math.random() * 9000)}-NEW`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) + ' UTC',
      typeLabel: newPayment.type,
      payeePrimary: newPayment.payee,
      payeeSecondary: 'ID: PENDING-AUTH',
      status: 'Pending',
      amount: `$${parseFloat(newPayment.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      amountRaw: parseFloat(newPayment.amount)
    };

    setAllRows([newEntry, ...allRows]);
    setIsModalOpen(false);
    setNewPayment({ payee: '', amount: '', type: 'Invoice Payment' });
  };

  // Logic
  const filteredRows = useMemo(() => {
    return allRows.filter((row) => {
      const matchesSearch = row.payeePrimary.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            row.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'All' || row.typeLabel === filterType;
      const matchesStatus = filterStatus === 'All' || row.status === filterStatus;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [searchTerm, filterType, filterStatus, allRows]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterType, filterStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / itemsPerPage));
  
  const paginatedRows = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * itemsPerPage;
    const lastPageIndex = firstPageIndex + itemsPerPage;
    return filteredRows.slice(firstPageIndex, lastPageIndex);
  }, [filteredRows, currentPage]);

  const handleExport = () => {
    // 1. تحديد العناوين (Headers)
    const headers = ["ID,Date,Type,Recipient,Status,Amount\n"];
    
    // 2. تحويل البيانات الحالية (المفلترة) إلى أسطر نصية
    const csvRows = filteredRows.map(row => 
      `${row.id},${row.date},${row.typeLabel},${row.payeePrimary},${row.status},${row.amountRaw}`
    ).join("\n");

    // 3. إنشاء الملف وتحميله
    const blob = new Blob([headers + csvRows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `GlobalWork_Transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 p-4 lg:p-8 animate-in fade-in duration-700">
      <Link
        to={backTo}
        className="inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary-hover dark:text-primary-fixed-dim dark:hover:text-primary-fixed-dim"
      >
        <span className="material-icons text-base leading-none">arrow_back</span>
        {backLabel}
      </Link>

      {/* Header Section */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Transaction History</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Manage and track your global enterprise payments</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200 shadow-sm transition-all hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95"
          >
            <span className="material-symbols-outlined text-lg text-slate-400">download</span> Export
          </button>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 dark:shadow-primary/25 transition-all hover:bg-primary-hover active:scale-95"
          >
            <span className="material-symbols-outlined text-lg">add</span> New Payment
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: 'Total Volume',
            val: txLoading ? '—' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(allRows.reduce((s, r) => s + r.amountRaw, 0)),
            sub: `${allRows.length} transaction(s)`,
            iconClass: 'text-emerald-500 dark:text-emerald-400',
            icon: 'trending_up',
          },
          {
            label: 'Pending',
            val: txLoading ? '—' : String(allRows.filter((r) => r.status === 'Pending').length),
            sub: 'Awaiting confirmation',
            iconClass: 'text-amber-500 dark:text-amber-400',
            icon: 'schedule',
          },
          {
            label: 'Completed',
            val: txLoading ? '—' : String(allRows.filter((r) => r.status === 'Completed').length),
            sub: 'Successfully settled',
            iconClass: 'text-sky-500 dark:text-sky-400',
            icon: 'check_circle',
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="cursor-default rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary-container/50"
          >
            <div className="mb-3 flex justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</span>
              <span className={`material-symbols-outlined ${stat.iconClass}`}>{stat.icon}</span>
            </div>
            <p className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">{stat.val}</p>
            <p
              className={`mt-1 text-[11px] font-bold ${
                i === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              {stat.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Filters & Search Bar */}
      <div className="grid grid-cols-1 gap-4 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5 shadow-sm lg:grid-cols-12 lg:items-center backdrop-blur-sm">
        <div className="relative lg:col-span-4">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input 
            type="text"
            placeholder="Search by payee or transaction ID..."
            className="w-full rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 py-3 pl-12 pr-4 text-sm font-medium focus:border-primary-container focus:bg-white dark:focus:bg-slate-800 focus:ring-4 focus:ring-primary-container/10 transition-all outline-none dark:text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-4 lg:col-span-8 lg:justify-end">
          <select 
            value={filterType}
            className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 outline-none focus:ring-2 focus:ring-primary-container"
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Invoice Payment">Invoice</option>
            <option value="Withdrawal">Withdrawal</option>
            <option value="Contract Fee">Contract Fee</option>
          </select>

          <select 
            value={filterStatus}
            className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 outline-none focus:ring-2 focus:ring-primary-container"
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Processing">Processing</option>
            <option value="Failed">Failed</option>
            <option value="Pending">Pending</option>
          </select>

          <button 
            onClick={() => {setSearchTerm(''); setFilterType('All'); setFilterStatus('All');}}
            className="text-xs font-bold text-primary dark:text-primary-fixed-dim hover:text-primary-hover dark:hover:text-primary-fixed-dim"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* History list */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
        {txLoading && (
          <div className="space-y-2 p-4 md:hidden">
            {[1, 2, 3].map((i) => <div key={i} className="h-20 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />)}
          </div>
        )}
        <ul className="divide-y divide-slate-100 dark:divide-slate-800 md:hidden">
          {!txLoading && paginatedRows.length > 0 ? (
            paginatedRows.map((row) => (
              <li key={row.id} className="bg-white p-4 dark:bg-slate-900">
                <div className="flex items-start gap-3">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{row.date}</p>
                        <p className="text-[11px] font-medium uppercase tracking-tighter text-slate-400">{row.time}</p>
                      </div>
                      <span className="shrink-0 text-sm font-black tabular-nums text-slate-900 dark:text-white">{row.amount}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{row.typeLabel}</p>
                    <div className="leading-tight">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{row.payeePrimary}</p>
                      <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">{row.payeeSecondary}</p>
                    </div>
                    <StatusBadge status={row.status} />
                  </div>
                  <button
                    type="button"
                    className="mt-0.5 shrink-0 rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-slate-100 hover:text-primary dark:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-primary-fixed-dim"
                    aria-label="Row actions"
                  >
                    <span className="material-symbols-outlined text-xl leading-none">more_horiz</span>
                  </button>
                </div>
              </li>
            ))
          ) : (
            <li className="px-4 py-16 text-center text-sm font-bold italic text-slate-500 dark:text-slate-400">
              No transactions found.
            </li>
          )}
        </ul>

        <div className="hidden md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/50">
                <th className="px-4 py-4 text-[11px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 lg:px-6">
                  Date & Time
                </th>
                <th className="px-4 py-4 text-[11px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 lg:px-6">
                  Type
                </th>
                <th className="px-4 py-4 text-[11px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 lg:px-6">
                  Recipient
                </th>
                <th className="px-4 py-4 text-[11px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 lg:px-6">
                  Status
                </th>
                <th className="px-4 py-4 text-right text-[11px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 lg:px-6">
                  Amount
                </th>
                <th className="w-px px-4 py-4 lg:px-6" aria-hidden />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {paginatedRows.length > 0 ? (
                paginatedRows.map((row) => (
                  <tr key={row.id} className="group bg-white transition-colors hover:bg-slate-50/80 dark:bg-slate-900 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-5 lg:px-6">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{row.date}</span>
                        <span className="text-[11px] font-medium uppercase tracking-tighter text-slate-400">{row.time}</span>
                      </div>
                    </td>
                    <td className="px-4 py-5 lg:px-6">
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{row.typeLabel}</span>
                    </td>
                    <td className="max-w-[14rem] px-4 py-5 lg:max-w-none lg:px-6">
                      <div className="flex flex-col leading-tight">
                        <span className="line-clamp-2 text-sm font-bold text-slate-900 transition-colors group-hover:text-primary dark:text-white dark:group-hover:text-primary-fixed-dim">
                          {row.payeePrimary}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">{row.payeeSecondary}</span>
                      </div>
                    </td>
                    <td className="px-4 py-5 lg:px-6">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-4 py-5 text-right lg:px-6">
                      <span className="text-sm font-black tabular-nums text-slate-900 dark:text-white">{row.amount}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-5 text-right lg:px-6">
                      <button
                        type="button"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-all hover:bg-white hover:text-primary hover:shadow-sm dark:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-primary-fixed-dim"
                        aria-label="Row actions"
                      >
                        <span className="material-symbols-outlined">more_horiz</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center font-bold italic text-slate-500 dark:text-slate-400">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="flex flex-col gap-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 px-6 py-5 md:flex-row md:items-center md:justify-between">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500">
            Showing <span className="text-slate-900 dark:text-white">{paginatedRows.length}</span> of <span className="text-slate-900 dark:text-white">{filteredRows.length}</span> results
          </p>
          <div className="flex items-center gap-1.5">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400 hover:text-primary disabled:opacity-30 transition-all active:scale-90 shadow-sm"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button 
                key={page} 
                onClick={() => setCurrentPage(page)}
                className={`h-9 w-9 rounded-xl text-xs font-black transition-all ${
                  currentPage === page 
                  ? 'bg-primary text-white shadow-lg shadow-primary/15 dark:shadow-none' 
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {page}
              </button>
            ))}

            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400 hover:text-primary disabled:opacity-30 transition-all active:scale-90 shadow-sm"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* --- NEW PAYMENT MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Create New Payment</h3>
                <p className="text-sm text-slate-500 font-medium">Enter transaction details below</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-[11px] font-black uppercase text-slate-400 mb-1.5 ml-1">Recipient Name</label>
                <input 
                  type="text" 
                  value={newPayment.payee}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3.5 text-sm focus:ring-4 focus:ring-primary-container/10 focus:border-primary-container outline-none dark:text-white transition-all"
                  placeholder="e.g. Acme Corp"
                  onChange={(e) => setNewPayment({...newPayment, payee: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-[11px] font-black uppercase text-slate-400 mb-1.5 ml-1">Amount (USD)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input 
                    type="number" 
                    value={newPayment.amount}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3.5 pl-8 text-sm focus:ring-4 focus:ring-primary-container/10 focus:border-primary-container outline-none dark:text-white font-mono transition-all"
                    placeholder="0.00"
                    onChange={(e) => setNewPayment({...newPayment, amount: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-slate-400 mb-1.5 ml-1">Payment Type</label>
                <select 
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3.5 text-sm focus:ring-4 focus:ring-primary-container/10 focus:border-primary-container outline-none dark:text-white transition-all"
                  onChange={(e) => setNewPayment({...newPayment, type: e.target.value})}
                >
                  <option value="Invoice Payment">Invoice Payment</option>
                  <option value="Contract Fee">Contract Fee</option>
                  <option value="Withdrawal">Withdrawal</option>
                </select>
              </div>
            </div>

            <button 
              onClick={handleAddNewPayment}
              disabled={!newPayment.payee || !newPayment.amount}
              className="w-full mt-8 rounded-xl bg-primary py-4 text-sm font-black text-white shadow-lg shadow-primary/20 dark:shadow-none hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              Confirm & Send Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}