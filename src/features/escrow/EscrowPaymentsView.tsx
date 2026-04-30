import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getMyBalances, getContractPayments, releasePayment } from '../../lib/services/escrow'
import { supabase } from '../../lib/supabase/client'

// ─── Types ──────────────────────────────────────────────────────────────────

type ContractRow = {
  id: string
  title: string
  currency: string
  status: string
  escrow_balance: number
  worker_invite_email: string | null
}

type PaymentRow = {
  id: string
  contract_id: string
  amount_minor: number
  currency: string
  status: string
  created_at: string
  released_at: string | null
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function fmt(minor: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(minor / 100)
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

// ─── Status Badge ────────────────────────────────────────────────────────────

type PaymentStatus = 'released' | 'processing' | 'pending' | 'failed' | 'reversed'

const STATUS_STYLES: Record<string, string> = {
  released:   'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 ring-emerald-200/50 dark:ring-emerald-800/50',
  processing: 'bg-amber-50  dark:bg-amber-900/20  text-amber-700  dark:text-amber-400  ring-amber-200/50  dark:ring-amber-800/50',
  pending:    'bg-blue-50   dark:bg-blue-900/20   text-blue-700   dark:text-blue-400   ring-blue-200/50   dark:ring-blue-800/50',
  failed:     'bg-red-50    dark:bg-red-900/20    text-red-700    dark:text-red-400    ring-red-200/50    dark:ring-red-800/50',
  reversed:   'bg-slate-100 dark:bg-slate-800     text-slate-600  dark:text-slate-300  ring-slate-200/50  dark:ring-slate-700/50',
}

const STATUS_DOT: Record<string, string> = {
  released:   'bg-emerald-500',
  processing: 'bg-amber-500 animate-pulse',
  pending:    'bg-blue-500 animate-pulse',
  failed:     'bg-red-500',
  reversed:   'bg-slate-400',
}

function PayStatusBadge({ status }: { status: string }) {
  const s = status.toLowerCase() as PaymentStatus
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${STATUS_STYLES[s] ?? STATUS_STYLES.pending}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[s] ?? 'bg-blue-500 animate-pulse'}`} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

function ContractStatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    active:         'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400',
    pending_worker: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400',
    draft:          'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400',
    cancelled:      'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
    completed:      'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
  }
  const label: Record<string, string> = {
    active: 'Active', pending_worker: 'Pending', draft: 'Draft',
    cancelled: 'Cancelled', completed: 'Completed',
  }
  return (
    <span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wide ${styles[status] ?? styles.draft}`}>
      {label[status] ?? status}
    </span>
  )
}

// ─── Stat Card ───────────────────────────────────────────────────────────────

function StatCard({
  label, value, sub, icon, iconClass, loading,
}: {
  label: string; value: string | number; sub: string; icon: string; iconClass: string; loading?: boolean
}) {
  return (
    <div className="cursor-default rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary-container/50">
      <div className="mb-3 flex justify-between">
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</span>
        <span className={`material-symbols-outlined ${iconClass}`}>{icon}</span>
      </div>
      {loading ? (
        <div className="h-8 w-28 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
      ) : (
        <p className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">{value}</p>
      )}
      <p className="mt-1 text-[11px] font-bold text-slate-400 dark:text-slate-500">{sub}</p>
    </div>
  )
}

// ─── Release Modal ────────────────────────────────────────────────────────────

function ReleaseModal({
  contract,
  onClose,
  onSuccess,
}: {
  contract: ContractRow
  onClose: () => void
  onSuccess: () => void
}) {
  const [amount, setAmount] = useState('')
  const [releasing, setReleasing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const maxAmount = contract.escrow_balance / 100

  const handleRelease = async () => {
    const amountMinor = Math.round(parseFloat(amount) * 100)
    if (isNaN(amountMinor) || amountMinor <= 0) {
      setError('Enter a valid amount greater than zero.')
      return
    }
    if (amountMinor > contract.escrow_balance) {
      setError(`Amount exceeds available escrow balance (${fmt(contract.escrow_balance, contract.currency)}).`)
      return
    }
    setReleasing(true)
    setError(null)
    try {
      await releasePayment({ contractId: contract.id, amountMinor })
      onSuccess()
      onClose()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Release failed. Please try again.')
    } finally {
      setReleasing(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-200 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">Release Payment</h3>
            <p className="text-xs font-medium text-slate-400 mt-0.5 truncate max-w-[260px]">{contract.title}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <span className="material-icons text-xl leading-none">close</span>
          </button>
        </div>

        {/* Escrow Balance Info */}
        <div className="mb-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Available in Escrow</p>
          <p className="mt-1 text-2xl font-black text-slate-900 dark:text-white">
            {fmt(contract.escrow_balance, contract.currency)}
          </p>
          <p className="mt-1 text-[11px] font-medium text-slate-400">A 1% platform fee applies to the released amount.</p>
        </div>

        {/* Amount Input */}
        <div className="mb-4 space-y-1.5">
          <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Release Amount ({contract.currency})
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-400">$</span>
            <input
              type="number"
              min="0.01"
              step="0.01"
              max={maxAmount}
              value={amount}
              onChange={(e) => { setAmount(e.target.value); setError(null) }}
              placeholder="0.00"
              className="w-full rounded-2xl border-2 border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 pl-8 text-sm font-bold text-slate-900 dark:text-white outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
            />
          </div>
          <button
            type="button"
            onClick={() => setAmount((maxAmount).toFixed(2))}
            className="text-[11px] font-bold text-primary dark:text-primary-fixed-dim hover:underline"
          >
            Use full balance
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20 p-3 text-xs font-bold text-red-600 dark:text-red-400">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-2xl border-2 border-slate-200 dark:border-slate-700 py-3 text-sm font-black text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            onClick={handleRelease}
            disabled={releasing || !amount}
            className="flex-1 rounded-2xl bg-primary py-3 text-sm font-black text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover disabled:opacity-50 active:scale-95"
          >
            {releasing ? 'Releasing…' : 'Confirm Release'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Main View ────────────────────────────────────────────────────────────────

type Props = { backTo?: string; backLabel?: string }

export function EscrowPaymentsView({ backTo = '/desktop/dashboard/employer', backLabel = 'Back to dashboard' }: Props) {
  const [contracts, setContracts] = useState<ContractRow[]>([])
  const [payments, setPayments] = useState<PaymentRow[]>([])
  const [totalEscrow, setTotalEscrow] = useState(0)
  const [escrowCurrency, setEscrowCurrency] = useState('USD')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [releaseTarget, setReleaseTarget] = useState<ContractRow | null>(null)

  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      // Get the current user first
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated. Please sign in again.')

      // Simple contracts query — no joins to avoid PostgREST FK-path ambiguity
      const [{ data: contractList, error: contractErr }, balances] = await Promise.all([
        supabase
          .from('contracts')
          .select('id, title, currency, status, worker_invite_email')
          .eq('employer_id', user.id)
          .order('created_at', { ascending: false }),
        getMyBalances().catch(() => [] as Awaited<ReturnType<typeof getMyBalances>>),
      ])

      if (contractErr) throw contractErr

      // Build a map of contract_id → escrow balance
      const escrowMap: Record<string, number> = {}
      for (const b of balances ?? []) {
        if (b.type === 'contract_escrow' && b.contract_id) {
          escrowMap[b.contract_id] = (escrowMap[b.contract_id] ?? 0) + Number(b.balance_minor ?? 0)
        }
      }

      const rows: ContractRow[] = (contractList ?? []).map((c) => ({
        id: c.id,
        title: c.title,
        currency: c.currency ?? 'USD',
        status: c.status ?? 'draft',
        escrow_balance: escrowMap[c.id] ?? 0,
        worker_invite_email: c.worker_invite_email ?? null,
      }))

      setContracts(rows)
      const total = rows.reduce((s, r) => s + r.escrow_balance, 0)
      setTotalEscrow(total)
      if (rows[0]?.currency) setEscrowCurrency(rows[0].currency)

      // Fetch payments for all contracts in parallel; swallow per-contract errors
      if (rows.length > 0) {
        const allPay = await Promise.all(
          rows.map((r) => getContractPayments(r.id).catch(() => [] as PaymentRow[]))
        )
        setPayments(allPay.flat())
      } else {
        setPayments([])
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load payment data.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadData() }, [loadData])

  const activeContracts = contracts.filter((c) => c.status === 'active')
  const releasedPayments = payments.filter((p) => p.status === 'released')

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 p-4 lg:p-8 animate-in fade-in duration-700">

      {/* Back link */}
      <Link
        to={backTo}
        className="inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary-hover dark:text-primary-fixed-dim"
      >
        <span className="material-icons text-base leading-none">arrow_back</span>
        {backLabel}
      </Link>

      {/* Page header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-1">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
            Payments Center
          </h2>
          <p className="font-medium text-slate-500 dark:text-slate-400">
            Manage escrow accounts and release funds to your global team
          </p>
        </div>
        <button
          type="button"
          onClick={loadData}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200 shadow-sm transition-all hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95 disabled:opacity-50"
        >
          <span className={`material-symbols-outlined text-lg text-slate-400 ${loading ? 'animate-spin' : ''}`}>refresh</span>
          {loading ? 'Loading…' : 'Refresh'}
        </button>
      </div>

      {/* Error banner */}
      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20 p-4">
          <span className="material-icons text-lg text-red-500 mt-0.5">error_outline</span>
          <div>
            <p className="text-sm font-bold text-red-700 dark:text-red-400">Failed to load data</p>
            <p className="text-xs font-medium text-red-500 dark:text-red-500 mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total in Escrow"
          value={fmt(totalEscrow, escrowCurrency)}
          sub={`Across ${contracts.length} contract(s)`}
          icon="account_balance_wallet"
          iconClass="text-primary dark:text-primary-fixed-dim"
          loading={loading}
        />
        <StatCard
          label="Active Contracts"
          value={activeContracts.length}
          sub={`${contracts.filter(c => c.status === 'pending_worker').length} pending acceptance`}
          icon="description"
          iconClass="text-emerald-500 dark:text-emerald-400"
          loading={loading}
        />
        <StatCard
          label="Payments Released"
          value={releasedPayments.length}
          sub={releasedPayments.length > 0 ? `Latest: ${fmtDate(releasedPayments[0].created_at)}` : 'None yet'}
          icon="check_circle"
          iconClass="text-sky-500 dark:text-sky-400"
          loading={loading}
        />
      </div>

      {/* ── Escrow Accounts ─────────────────────────────────────────────────── */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
        {/* Section header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-6 py-4">
          <div className="space-y-0.5">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Escrow Accounts</p>
            <p className="text-sm font-black text-slate-900 dark:text-white">Active contracts with held funds</p>
          </div>
          {activeContracts.length > 0 && (
            <span className="rounded-full bg-primary/10 dark:bg-primary/20 px-3 py-1 text-xs font-black text-primary dark:text-primary-fixed-dim">
              {activeContracts.length} active
            </span>
          )}
        </div>

        {loading ? (
          <div className="space-y-3 p-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
            ))}
          </div>
        ) : contracts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center text-slate-400 dark:text-slate-500">
            <span className="material-icons mb-3 text-4xl opacity-40">account_balance</span>
            <p className="text-sm font-bold">No contracts yet</p>
            <p className="mt-1 text-xs font-medium">Create a contract and fund escrow to get started.</p>
          </div>
        ) : (
          <>
            {/* Mobile: cards */}
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 md:hidden">
              {contracts.map((c) => (
                <li key={c.id} className="p-4">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <p className="font-black text-sm text-slate-900 dark:text-white leading-snug">{c.title}</p>
                    <ContractStatusBadge status={c.status} />
                  </div>
                  <p className="text-xs font-medium text-slate-400 mb-3">
                    {c.worker_invite_email ?? 'Worker pending'}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">In Escrow</p>
                      <p className="text-base font-black text-slate-900 dark:text-white">{fmt(c.escrow_balance, c.currency)}</p>
                    </div>
                    {c.status === 'active' && c.escrow_balance > 0 && (
                      <button
                        onClick={() => setReleaseTarget(c)}
                        className="rounded-xl bg-primary px-4 py-2 text-xs font-black text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover active:scale-95"
                      >
                        Release
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Desktop: table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
                    {['Contract', 'Worker', 'Status', 'Escrow Balance', ''].map((h) => (
                      <th
                        key={h}
                        className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {contracts.map((c) => (
                    <tr key={c.id} className="group bg-white dark:bg-slate-900 transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                      <td className="max-w-[16rem] px-6 py-4">
                        <p className="line-clamp-2 text-sm font-black text-slate-900 dark:text-white">{c.title}</p>
                        <p className="text-[11px] font-medium text-slate-400 mt-0.5">ID: {c.id.slice(0, 8).toUpperCase()}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                          {c.worker_invite_email ?? <span className="italic text-slate-400">Pending</span>}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <ContractStatusBadge status={c.status} />
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                          {fmt(c.escrow_balance, c.currency)}
                        </p>
                        {c.escrow_balance === 0 && (
                          <p className="text-[10px] font-medium text-slate-400 mt-0.5">Not funded</p>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {c.status === 'active' && c.escrow_balance > 0 && (
                          <button
                            onClick={() => setReleaseTarget(c)}
                            className="rounded-xl bg-primary/10 dark:bg-primary/20 px-4 py-1.5 text-xs font-black text-primary dark:text-primary-fixed-dim transition-all hover:bg-primary hover:text-white active:scale-95"
                          >
                            Release
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* ── Payment History ──────────────────────────────────────────────────── */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-6 py-4">
          <div className="space-y-0.5">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Payment History</p>
            <p className="text-sm font-black text-slate-900 dark:text-white">Released payments across all contracts</p>
          </div>
          {payments.length > 0 && (
            <span className="text-xs font-bold text-slate-400">{payments.length} record(s)</span>
          )}
        </div>

        {loading ? (
          <div className="space-y-3 p-6">
            {[1, 2].map((i) => (
              <div key={i} className="h-14 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
            ))}
          </div>
        ) : payments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center text-slate-400 dark:text-slate-500">
            <span className="material-icons mb-3 text-4xl opacity-40">receipt_long</span>
            <p className="text-sm font-bold">No payments released yet</p>
            <p className="mt-1 text-xs font-medium">Released payments will appear here.</p>
          </div>
        ) : (
          <>
            {/* Mobile: cards */}
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 md:hidden">
              {payments.map((p) => (
                <li key={p.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                        {fmt(p.amount_minor, p.currency)}
                      </p>
                      <p className="text-[11px] font-medium text-slate-400">{fmtDate(p.created_at)}</p>
                    </div>
                    <PayStatusBadge status={p.status} />
                  </div>
                </li>
              ))}
            </ul>

            {/* Desktop: table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
                    {['Date', 'Contract', 'Amount', 'Status', 'Released At'].map((h) => (
                      <th key={h} className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {payments.map((p) => {
                    const contract = contracts.find((c) => c.id === p.contract_id)
                    return (
                      <tr key={p.id} className="bg-white dark:bg-slate-900 transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-slate-900 dark:text-white">{fmtDate(p.created_at)}</p>
                        </td>
                        <td className="max-w-[14rem] px-6 py-4">
                          <p className="line-clamp-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
                            {contract?.title ?? p.contract_id.slice(0, 8).toUpperCase()}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm font-black text-slate-900 dark:text-white tabular-nums">
                            {fmt(p.amount_minor, p.currency)}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <PayStatusBadge status={p.status} />
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            {p.released_at ? fmtDate(p.released_at) : '—'}
                          </p>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Release modal */}
      {releaseTarget && (
        <ReleaseModal
          contract={releaseTarget}
          onClose={() => setReleaseTarget(null)}
          onSuccess={loadData}
        />
      )}
    </div>
  )
}

// Alias kept for backwards-compat with existing page imports
export const EscrowPaymentsDashboard = EscrowPaymentsView
