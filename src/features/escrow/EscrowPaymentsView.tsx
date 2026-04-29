import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';

// --- Types ---
type EscrowStatus = 'ESCROWED' | 'RELEASED' | 'PROCESSING';
type TxStatus = 'Completed' | 'Processing' | 'Failed' | 'Pending';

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

// --- Mock Data ---
const INITIAL_ESCROW_ROWS: EscrowRow[] = [
  { title: 'AI Infrastructure Dev', entity: 'Nexus Solutions', trxId: '#TRX-8291', icon: 'handshake', status: 'ESCROWED', amount: '$45,000.00', subline: 'ETA: Oct 24', actionLabel: 'Manage' },
  { title: 'Q3 Backend Scaling', entity: 'CloudSync Ltd', trxId: '#TRX-7455', icon: 'code', status: 'RELEASED', amount: '$12,800.00', subline: 'Released: Oct 18', actionLabel: 'Invoice' },
  { title: 'UI/UX Brand Refresh', entity: 'DesignFlow Studio', trxId: '#TRX-9001', icon: 'palette', status: 'PROCESSING', amount: '$8,500.00', subline: 'Est. 24h', actionLabel: 'Details' },
  { title: 'Global Localization', entity: 'LinguaLink', trxId: '#TRX-1234', icon: 'public', status: 'ESCROWED', amount: '$24,350.00', subline: 'Milestone: Alpha', actionLabel: 'Approve' },
];

const INITIAL_TX_ROWS: TxRow[] = [
  { id: 'TRN-9921-X', date: 'Oct 24', time: '14:32', typeLabel: 'Invoice', payeePrimary: 'Nova Digital Ltd.', payeeSecondary: 'ID: TRN-9921-X', status: 'Completed', amount: '$12,450.00', amountRaw: 12450 },
  { id: 'TRN-4421-W', date: 'Oct 23', time: '09:15', typeLabel: 'Withdrawal', payeePrimary: 'Internal Wallet', payeeSecondary: 'to Chase *4421', status: 'Processing', amount: '$4,200.00', amountRaw: 4200 },
  { id: 'TRN-8812-Y', date: 'Oct 22', time: '18:45', typeLabel: 'Contract', payeePrimary: 'Marcus Wright', payeeSecondary: 'ID: TRN-8812-Y', status: 'Completed', amount: '$850.00', amountRaw: 850 },
  { id: 'TRN-7734-P', date: 'Oct 21', time: '11:02', typeLabel: 'Invoice', payeePrimary: 'Zenith Solutions', payeeSecondary: 'ID: TRN-7734-P', status: 'Failed', amount: '$2,900.00', amountRaw: 2900 },
  { id: 'TRN-1123-Z', date: 'Oct 20', time: '15:55', typeLabel: 'Invoice', payeePrimary: 'Alpha Systems', payeeSecondary: 'ID: TRN-1123-Z', status: 'Pending', amount: '$18,200.00', amountRaw: 18200 },
];

// --- Helpers ---
function getStatusConfig(status: EscrowStatus) {
  const configs = {
    ESCROWED: { label: 'HOLD', color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' },
    RELEASED: { label: 'RELEASED', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' },
    PROCESSING: { label: 'PROCESS', color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400' },
  };
  return configs[status];
}

function StatusBadge({ status }: { status: TxStatus }) {
  const styles = {
    Completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
    Processing: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400',
    Failed: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400',
    Pending: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
  };
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold ${styles[status]}`}>
      {status}
    </span>
  );
}

// Transaction Details Modal Component
function TransactionDetailsModal({ 
  transaction, 
  onClose 
}: { 
  transaction: TxRow | null; 
  onClose: () => void;
}) {
  if (!transaction) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-md transform rounded-2xl bg-white p-6 shadow-2xl transition-all dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Transaction Details</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <span className="material-icons">close</span>
          </button>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-slate-500">Transaction ID</span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">{transaction.id}</span>
            </div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-slate-500">Date</span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">{transaction.date}</span>
            </div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-slate-500">Time</span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">{transaction.time}</span>
            </div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-slate-500">Type</span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">{transaction.typeLabel}</span>
            </div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-slate-500">Recipient</span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">{transaction.payeePrimary}</span>
            </div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-slate-500">Amount</span>
              <span className="text-lg font-bold text-blue-600 dark:text-blue-400">{transaction.amount}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-500">Status</span>
              <StatusBadge status={transaction.status} />
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Main Component ---
interface PaymentsDashboardProps {
  backTo?: string;
  backLabel?: string;
}

export function PaymentsDashboard({
  backTo = '/desktop/payments',
  backLabel = 'Back',
}: PaymentsDashboardProps) {
  // State
  const [activeTab, setActiveTab] = useState<'escrow' | 'history'>('escrow');
  const [escrows] = useState<EscrowRow[]>(INITIAL_ESCROW_ROWS);
  const [transactions, setTransactions] = useState<TxRow[]>(INITIAL_TX_ROWS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<TxRow | null>(null);
  const [newPayment, setNewPayment] = useState({ payee: '', amount: '', type: 'Invoice' });
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  // Filtered data
  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      const matchesSearch = tx.payeePrimary.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            tx.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'All' || tx.typeLabel === filterType;
      const matchesStatus = filterStatus === 'All' || tx.status === filterStatus;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [searchTerm, filterType, filterStatus, transactions]);

  // Add new payment
  const handleAddPayment = () => {
    if (!newPayment.payee || !newPayment.amount) {
      alert('Please fill all fields');
      return;
    }

    const newTransaction: TxRow = {
      id: `TRN-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-4)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      typeLabel: newPayment.type,
      payeePrimary: newPayment.payee,
      payeeSecondary: `ID: PENDING`,
      status: 'Pending',
      amount: `$${parseFloat(newPayment.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      amountRaw: parseFloat(newPayment.amount)
    };

    setTransactions([newTransaction, ...transactions]);
    setIsModalOpen(false);
    setNewPayment({ payee: '', amount: '', type: 'Invoice' });
    
    // Show success message
    alert('Payment sent successfully!');
  };

  const handleExport = () => {
    // Create CSV content
    const headers = ['ID,Date,Type,Recipient,Status,Amount\n'];
    const csvRows = filteredTransactions.map(tx => 
      `${tx.id},${tx.date},${tx.typeLabel},${tx.payeePrimary},${tx.status},${tx.amountRaw}`
    ).join('\n');
    
    const blob = new Blob([headers + csvRows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    
    alert('Transactions exported successfully!');
  };

  const handleReleaseAll = () => {
    if (confirm('Are you sure you want to release all eligible funds?')) {
      alert('All eligible funds have been released!');
    }
  };

  const resetFilters = () => {
    setSearchTerm('');
    setFilterType('All');
    setFilterStatus('All');
  };

  // Calculate stats
  const totalValue = transactions.reduce((sum, tx) => sum + tx.amountRaw, 0);
  const totalPending = transactions.filter(tx => tx.status === 'Pending').length;
  const pendingAmount = transactions
    .filter(tx => tx.status === 'Pending')
    .reduce((sum, tx) => sum + tx.amountRaw, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-6 md:py-8">
        
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link 
              to={backTo} 
              className="inline-flex items-center gap-1 text-sm text-slate-500 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              <span className="material-icons text-base">arrow_back</span>
              <span>{backLabel}</span>
            </Link>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:mt-4 sm:text-3xl">
              Payments
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              Manage escrow contracts and track transactions
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-xl hover:scale-105 active:scale-95"
          >
            <span className="material-icons text-base">add</span>
            New Payment
          </button>
        </div>

        {/* Stats Cards - Dynamic */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:gap-4 md:grid-cols-4">
          {[
            { label: 'Total Value', value: `$${(totalValue / 1000).toFixed(1)}K`, change: '+12%', color: 'text-blue-600 dark:text-blue-400', bg: 'from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20' },
            { label: 'In Escrow', value: '$584K', change: '41%', color: 'text-amber-600 dark:text-amber-400', bg: 'from-amber-50 to-amber-100 dark:from-amber-950/30 dark:to-amber-900/20' },
            { label: 'Released', value: '$836K', change: '+8%', color: 'text-emerald-600 dark:text-emerald-400', bg: 'from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/20' },
            { label: 'Pending', value: totalPending.toString(), change: `$${(pendingAmount / 1000).toFixed(1)}K`, color: 'text-purple-600 dark:text-purple-400', bg: 'from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/20' },
          ].map((stat) => (
            <div 
              key={stat.label} 
              className={`rounded-2xl bg-gradient-to-br ${stat.bg} p-3 sm:p-4 backdrop-blur-sm transition-all hover:scale-[1.02]`}
            >
              <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 sm:text-[10px]">
                {stat.label}
              </p>
              <p className="mt-1 text-base font-bold text-slate-900 dark:text-white sm:text-xl">{stat.value}</p>
              <p className={`mt-1 text-[9px] font-semibold sm:text-[11px] ${stat.color}`}>{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-5 flex gap-1 border-b border-slate-200 dark:border-slate-800 sm:mb-6">
          <button
            onClick={() => setActiveTab('escrow')}
            className={`relative px-3 py-2 text-xs font-semibold transition-all sm:px-4 sm:py-2.5 sm:text-sm ${
              activeTab === 'escrow'
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
            }`}
          >
            Escrow Contracts
            {activeTab === 'escrow' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-blue-400" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`relative px-3 py-2 text-xs font-semibold transition-all sm:px-4 sm:py-2.5 sm:text-sm ${
              activeTab === 'history'
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
            }`}
          >
            Transaction History ({transactions.length})
            {activeTab === 'history' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-blue-400" />
            )}
          </button>
        </div>

        {/* ESCROW SECTION */}
        {activeTab === 'escrow' && (
          <div className="space-y-3">
            {escrows.map((escrow) => {
              const status = getStatusConfig(escrow.status);
              return (
                <div
                  key={escrow.trxId}
                  className="group rounded-2xl border border-slate-200 bg-white/80 p-3 backdrop-blur-sm transition-all hover:shadow-lg hover:scale-[1.01] dark:border-slate-800 dark:bg-slate-900/80 sm:p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 sm:h-11 sm:w-11">
                        <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">
                          {escrow.icon}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
                          {escrow.title}
                        </h3>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 sm:text-xs">{escrow.entity}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 sm:text-xs">{escrow.subline}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:block sm:text-right">
                      <p className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">{escrow.amount}</p>
                      <p className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold sm:text-[10px] ${status.color}`}>
                        {status.label}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
            
            <button
              onClick={handleReleaseAll}
              className="group w-full rounded-2xl border-2 border-dashed border-slate-300 bg-white/50 py-3 text-sm font-semibold text-blue-600 transition-all hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-700 dark:bg-slate-900/50 dark:text-blue-400 dark:hover:border-blue-500 dark:hover:bg-blue-950/20 sm:py-3.5"
            >
              <span className="flex items-center justify-center gap-2">
                <span className="material-icons text-base">lock_open</span>
                Release All Eligible Funds
              </span>
            </button>
          </div>
        )}

        {/* TRANSACTION HISTORY SECTION */}
        {activeTab === 'history' && (
          <>
            {/* Filters Bar */}
            <div className="mb-4 space-y-3 rounded-2xl border border-slate-200 bg-white/50 p-3 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/50 sm:p-4">
              {/* Search */}
              <div className="relative">
                <span className="material-icons absolute left-3 top-1/2 text-base -translate-y-1/2 text-slate-400">
                  search
                </span>
                <input
                  type="text"
                  placeholder="Search by name or transaction ID..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:py-2.5"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Filters Row */}
              <div className="flex flex-wrap gap-2">
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:flex-none sm:px-3"
                >
                  <option value="All">All Types</option>
                  <option value="Invoice">Invoice</option>
                  <option value="Contract">Contract</option>
                  <option value="Withdrawal">Withdrawal</option>
                </select>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white sm:flex-none sm:px-3"
                >
                  <option value="All">All Status</option>
                  <option value="Completed">Completed</option>
                  <option value="Processing">Processing</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
                </select>

                {(searchTerm || filterType !== 'All' || filterStatus !== 'All') && (
                  <button
                    onClick={resetFilters}
                    className="rounded-xl px-2 py-1.5 text-xs font-medium text-blue-600 transition-all hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/30 sm:px-3"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Transactions List */}
            <div className="space-y-3">
              {filteredTransactions.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white/80 p-8 text-center backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-12">
                  <span className="material-icons text-3xl text-slate-400 sm:text-4xl">inbox</span>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">No transactions found</p>
                </div>
              ) : (
                filteredTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="group rounded-2xl border border-slate-200 bg-white/80 p-3 backdrop-blur-sm transition-all hover:shadow-lg hover:scale-[1.01] dark:border-slate-800 dark:bg-slate-900/80 sm:p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">
                            {tx.payeePrimary}
                          </span>
                          <StatusBadge status={tx.status} />
                        </div>
                        <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400 sm:text-xs">
                          {tx.date} • {tx.typeLabel} • {tx.id}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-3 sm:block sm:text-right">
                        <p className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">{tx.amount}</p>
                        <button 
                          onClick={() => setSelectedTransaction(tx)}
                          className="text-[10px] text-blue-600 transition-all hover:underline dark:text-blue-400 sm:text-xs"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
              
              {filteredTransactions.length > 0 && (
                <button
                  onClick={handleExport}
                  className="group mt-2 w-full rounded-2xl border border-slate-200 bg-white/50 py-3 text-sm font-semibold text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:bg-slate-800/30 sm:py-3.5"
                >
                  <span className="flex items-center justify-center gap-2">
                    <span className="material-icons text-base">download</span>
                    Export Transactions
                  </span>
                </button>
              )}
            </div>
          </>
        )}

        {/* New Payment Modal */}
        {isModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
            onClick={(e) => e.target === e.currentTarget && setIsModalOpen(false)}
          >
            <div className="w-full max-w-md transform rounded-2xl bg-white p-5 shadow-2xl transition-all dark:bg-slate-900 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">Send Payment</h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <span className="material-icons">close</span>
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter recipient name"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    value={newPayment.payee}
                    onChange={(e) => setNewPayment({ ...newPayment, payee: e.target.value })}
                  />
                </div>
                
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Amount (USD)
                  </label>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    value={newPayment.amount}
                    onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
                  />
                </div>
                
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Payment Type
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    value={newPayment.type}
                    onChange={(e) => setNewPayment({ ...newPayment, type: e.target.value })}
                  >
                    <option>Invoice</option>
                    <option>Contract</option>
                    <option>Withdrawal</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold transition-all hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddPayment}
                  className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-lg hover:scale-105 active:scale-95"
                >
                  Send Payment
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Transaction Details Modal */}
        <TransactionDetailsModal 
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      </div>
    </div>
  );
}

// Export for compatibility
export const EscrowPaymentsView = PaymentsDashboard;
export const EscrowPaymentsDashboard = PaymentsDashboard;