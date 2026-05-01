import { useCallback, useEffect, useState } from 'react'
import { useProfile } from '../../lib/context/ProfileContext'
import { supabase } from '../../lib/supabase/client'

// ─── Types ───────────────────────────────────────────────────────────────────

type WorkerContract = {
  id: string
  title: string
  job_role: string | null
  jurisdiction: string | null
  currency: string
  rate_minor: number
  payment_frequency: string
  status: string
  created_at: string
  employer_id: string
  worker_invite_email: string | null
  employer_name: string | null
  latest_version_markdown: string | null
  latest_version_id: string | null
  signed_by_worker_at: string | null
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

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

// ─── Status Styles ───────────────────────────────────────────────────────────

const STATUS_STYLE: Record<string, string> = {
  pending_worker:
    'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 ring-amber-200 dark:ring-amber-800',
  active:
    'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 ring-emerald-200 dark:ring-emerald-800',
  completed:
    'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 ring-blue-200 dark:ring-blue-800',
  cancelled:
    'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 ring-red-200 dark:ring-red-800',
  draft: 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 ring-slate-200 dark:ring-slate-700',
}

const STATUS_LABEL: Record<string, string> = {
  pending_worker: 'Awaiting Your Signature',
  active: 'Active',
  completed: 'Completed',
  cancelled: 'Cancelled',
  draft: 'Draft',
}

function ContractStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wide ring-1 ring-inset ${STATUS_STYLE[status] ?? STATUS_STYLE.draft}`}
    >
      {STATUS_LABEL[status] ?? status}
    </span>
  )
}

// ─── Review & Sign Modal ──────────────────────────────────────────────────────

function ReviewModal({
  contract,
  onClose,
  onSigned,
}: {
  contract: WorkerContract
  onClose: () => void
  onSigned: () => void
}) {
  const [signing, setSigning] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSign = async () => {
    if (!agreed) {
      setError('Please confirm you have read and agree to the contract.')
      return
    }
    setSigning(true)
    setError(null)
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated.')

      const now = new Date().toISOString()

      // Update contract: set worker_id + activate
      const { error: contractErr } = await supabase
        .from('contracts')
        .update({ worker_id: user.id, status: 'active' })
        .eq('id', contract.id)

      if (contractErr) throw contractErr

      // Update latest contract version: mark worker signature
      if (contract.latest_version_id) {
        await supabase
          .from('contract_versions')
          .update({ signed_by_worker_at: now })
          .eq('id', contract.latest_version_id)
      }

      onSigned()
      onClose()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to sign contract. Please try again.')
    } finally {
      setSigning(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm">
      <div className="my-8 w-full max-w-2xl animate-in fade-in zoom-in-95 duration-200 rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 p-6 dark:border-slate-800">
          <div className="space-y-1">
            <h3 className="text-xl font-black text-slate-900 dark:text-white">Review Contract</h3>
            <p className="text-sm font-medium text-slate-400 line-clamp-1">{contract.title}</p>
          </div>
          <button
            onClick={onClose}
            className="ml-4 shrink-0 rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <span className="material-icons text-xl">close</span>
          </button>
        </div>

        {/* Meta */}
        <div className="grid grid-cols-2 gap-4 border-b border-slate-100 p-6 dark:border-slate-800 sm:grid-cols-4">
          {[
            { label: 'Rate', value: `${fmt(contract.rate_minor, contract.currency)} / ${contract.payment_frequency === 'one_time' ? 'total' : contract.payment_frequency === 'milestone' ? 'milestone' : 'month'}` },
            { label: 'Currency', value: contract.currency },
            { label: 'Jurisdiction', value: contract.jurisdiction ?? '—' },
            { label: 'Issued', value: fmtDate(contract.created_at) },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</p>
              <p className="mt-0.5 text-sm font-bold text-slate-800 dark:text-slate-200">{value}</p>
            </div>
          ))}
        </div>

        {/* Contract body */}
        <div className="max-h-96 overflow-y-auto p-6">
          {contract.latest_version_markdown ? (
            <div className="prose prose-sm prose-slate dark:prose-invert max-w-none">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {contract.latest_version_markdown}
              </pre>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-slate-400">
              <span className="material-icons mb-2 text-3xl">description</span>
              <p className="text-sm font-bold">No contract document available</p>
              <p className="text-xs mt-1">The employer has not generated a document yet.</p>
            </div>
          )}
        </div>

        {/* Agreement + Action */}
        <div className="border-t border-slate-100 p-6 dark:border-slate-800 space-y-4">
          {contract.status === 'pending_worker' && !contract.signed_by_worker_at ? (
            <>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => { setAgreed(e.target.checked); setError(null) }}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-primary"
                />
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  I have carefully read and understood the terms of this contract and agree to be bound by them.
                </span>
              </label>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-bold text-red-600 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 rounded-2xl border-2 border-slate-200 py-3 text-sm font-black text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Close
                </button>
                <button
                  onClick={handleSign}
                  disabled={signing || !agreed}
                  className="flex-1 rounded-2xl bg-primary py-3 text-sm font-black text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover active:scale-95 disabled:opacity-50"
                >
                  {signing ? 'Signing…' : 'Sign & Accept Contract'}
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <span className="material-icons text-lg">verified</span>
                <span className="text-sm font-bold">
                  {contract.signed_by_worker_at
                    ? `Signed on ${fmtDate(contract.signed_by_worker_at)}`
                    : 'Contract is active'}
                </span>
              </div>
              <button
                onClick={onClose}
                className="rounded-2xl border-2 border-slate-200 px-5 py-2.5 text-sm font-black text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Main View ────────────────────────────────────────────────────────────────

export function WorkerContractsView() {
  const { profile } = useProfile()
  const [contracts, setContracts] = useState<WorkerContract[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reviewTarget, setReviewTarget] = useState<WorkerContract | null>(null)

  const loadContracts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated.')

      // Fetch contracts assigned to this worker by worker_id
      const { data: assigned, error: assignedErr } = await supabase
        .from('contracts')
        .select('id, title, job_role, jurisdiction, currency, rate_minor, payment_frequency, status, created_at, employer_id, worker_invite_email')
        .eq('worker_id', user.id)
        .not('status', 'eq', 'draft')
        .order('created_at', { ascending: false })

      if (assignedErr) throw assignedErr

      // Also fetch contracts where worker was invited by email (worker_id not yet set)
      let invitedContracts: typeof assigned = []
      if (profile?.email) {
        const { data: invited } = await supabase
          .from('contracts')
          .select('id, title, job_role, jurisdiction, currency, rate_minor, payment_frequency, status, created_at, employer_id, worker_invite_email')
          .eq('worker_invite_email', profile.email)
          .is('worker_id', null)
          .not('status', 'eq', 'draft')
          .not('status', 'eq', 'cancelled')
          .order('created_at', { ascending: false })
        invitedContracts = invited ?? []
      }

      const allContracts = [
        ...(assigned ?? []),
        ...invitedContracts.filter((inv) => !(assigned ?? []).some((a) => a.id === inv.id)),
      ]

      if (allContracts.length === 0) {
        setContracts([])
        setLoading(false)
        return
      }

      // Fetch employer profiles
      const employerIds = [...new Set(allContracts.map((c) => c.employer_id))]
      const { data: employerProfiles } = await supabase
        .from('profiles')
        .select('id, full_name, display_name')
        .in('id', employerIds)

      // Fetch latest contract versions
      const contractIds = allContracts.map((c) => c.id)
      const { data: versions } = await supabase
        .from('contract_versions')
        .select('id, contract_id, body_markdown, version_no, signed_by_worker_at')
        .in('contract_id', contractIds)
        .order('version_no', { ascending: false })

      const latestVersionByContract = new Map<string, { id: string; body_markdown: string; signed_by_worker_at: string | null }>()
      for (const v of versions ?? []) {
        if (!latestVersionByContract.has(v.contract_id)) {
          latestVersionByContract.set(v.contract_id, {
            id: v.id,
            body_markdown: v.body_markdown,
            signed_by_worker_at: v.signed_by_worker_at,
          })
        }
      }

      const mapped: WorkerContract[] = allContracts.map((c) => {
        const employer = (employerProfiles ?? []).find((p) => p.id === c.employer_id)
        const version = latestVersionByContract.get(c.id) ?? null
        return {
          id: c.id,
          title: c.title,
          job_role: c.job_role,
          jurisdiction: c.jurisdiction,
          currency: c.currency ?? 'USD',
          rate_minor: c.rate_minor,
          payment_frequency: c.payment_frequency,
          status: c.status ?? 'pending_worker',
          created_at: c.created_at,
          employer_id: c.employer_id,
          worker_invite_email: c.worker_invite_email,
          employer_name:
            employer?.full_name || employer?.display_name || 'Employer',
          latest_version_markdown: version?.body_markdown ?? null,
          latest_version_id: version?.id ?? null,
          signed_by_worker_at: version?.signed_by_worker_at ?? null,
        }
      })

      setContracts(mapped)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load contracts.')
    } finally {
      setLoading(false)
    }
  }, [profile?.email])

  useEffect(() => {
    loadContracts()
  }, [loadContracts])

  const pending = contracts.filter((c) => c.status === 'pending_worker')
  const active = contracts.filter((c) => c.status === 'active')
  const others = contracts.filter((c) => c.status !== 'pending_worker' && c.status !== 'active')

  const handleSigned = () => {
    loadContracts()
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 p-4 lg:p-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900 dark:text-white">
            My Contracts
          </h2>
          <p className="font-medium text-slate-500 dark:text-slate-400">
            Review, sign, and manage your employment contracts
          </p>
        </div>
        <button
          onClick={loadContracts}
          disabled={loading}
          className="flex items-center gap-2 self-start rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200 shadow-sm transition-all hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95 disabled:opacity-50"
        >
          <span className={`material-icons text-base text-slate-400 ${loading ? 'animate-spin' : ''}`}>
            refresh
          </span>
          {loading ? 'Loading…' : 'Refresh'}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
          <span className="material-icons mt-0.5 text-lg text-red-500">error_outline</span>
          <p className="text-sm font-bold text-red-700 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Stats bar */}
      {!loading && contracts.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Awaiting Signature', value: pending.length, icon: 'pending_actions', color: 'text-amber-500' },
            { label: 'Active', value: active.length, icon: 'verified', color: 'text-emerald-500' },
            { label: 'Total', value: contracts.length, icon: 'description', color: 'text-primary' },
          ].map(({ label, value, icon, color }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <span className={`material-icons text-xl ${color}`}>{icon}</span>
              <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white tabular-nums">{value}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
          ))}
        </div>
      ) : contracts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white py-20 text-center dark:border-slate-800 dark:bg-slate-900">
          <span className="material-icons mb-3 text-5xl text-slate-300 dark:text-slate-600">description</span>
          <p className="text-lg font-black text-slate-500 dark:text-slate-400">No contracts yet</p>
          <p className="mt-1 text-sm font-medium text-slate-400 dark:text-slate-500">
            Your employer will send you a contract invite to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Pending contracts - highlighted */}
          {pending.length > 0 && (
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-400">
                <span className="material-icons text-sm">pending_actions</span>
                Awaiting Your Signature ({pending.length})
              </h3>
              {pending.map((c) => (
                <ContractCard key={c.id} contract={c} onReview={() => setReviewTarget(c)} highlight />
              ))}
            </div>
          )}

          {/* Active contracts */}
          {active.length > 0 && (
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                <span className="material-icons text-sm">verified</span>
                Active Contracts ({active.length})
              </h3>
              {active.map((c) => (
                <ContractCard key={c.id} contract={c} onReview={() => setReviewTarget(c)} />
              ))}
            </div>
          )}

          {/* Other contracts */}
          {others.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400">
                Other ({others.length})
              </h3>
              {others.map((c) => (
                <ContractCard key={c.id} contract={c} onReview={() => setReviewTarget(c)} />
              ))}
            </div>
          )}
        </div>
      )}

      {reviewTarget && (
        <ReviewModal
          contract={reviewTarget}
          onClose={() => setReviewTarget(null)}
          onSigned={handleSigned}
        />
      )}
    </div>
  )
}

// ─── Contract Card ─────────────────────────────────────────────────────────────

function ContractCard({
  contract,
  onReview,
  highlight,
}: {
  contract: WorkerContract
  onReview: () => void
  highlight?: boolean
}) {
  const rateLabel = `${fmt(contract.rate_minor, contract.currency)} / ${
    contract.payment_frequency === 'one_time'
      ? 'total'
      : contract.payment_frequency === 'milestone'
      ? 'milestone'
      : 'month'
  }`

  return (
    <div
      className={`flex flex-col gap-4 rounded-2xl border p-5 transition-all sm:flex-row sm:items-center sm:justify-between ${
        highlight
          ? 'border-amber-200 bg-amber-50/40 dark:border-amber-800 dark:bg-amber-900/10'
          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
      }`}
    >
      <div className="flex flex-1 items-start gap-4 min-w-0">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            highlight
              ? 'bg-amber-100 dark:bg-amber-900/30'
              : 'bg-slate-100 dark:bg-slate-800'
          }`}
        >
          <span className={`material-icons text-lg ${highlight ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400'}`}>
            description
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-black text-slate-900 dark:text-white">{contract.title}</p>
            <ContractStatusBadge status={contract.status} />
          </div>
          <p className="mt-0.5 text-[11px] font-medium text-slate-400 dark:text-slate-500">
            {contract.employer_name} · {contract.job_role ?? 'Worker'} · {fmtDate(contract.created_at)}
          </p>
          <p className="mt-1 text-sm font-bold text-slate-700 dark:text-slate-300">{rateLabel}</p>
        </div>
      </div>

      <div className="shrink-0">
        <button
          onClick={onReview}
          className={`w-full rounded-xl px-5 py-2.5 text-sm font-black transition-all active:scale-95 sm:w-auto ${
            contract.status === 'pending_worker' && !contract.signed_by_worker_at
              ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary-hover'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          {contract.status === 'pending_worker' && !contract.signed_by_worker_at
            ? 'Review & Sign'
            : 'View Contract'}
        </button>
      </div>
    </div>
  )
}
