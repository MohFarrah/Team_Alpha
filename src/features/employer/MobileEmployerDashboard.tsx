import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { WorkerActionsMenu, type EmployerWorkerRow } from './EmployerWorkersView'
import { Button, Card, StatusBadge } from '../../components/ui/UIAtoms'
import { useProfile } from '../../lib/context/ProfileContext'
import { listMyContracts } from '../../lib/services/contracts'
import { getMyBalances } from '../../lib/services/escrow'
import { getMyWorkers } from '../../lib/services/profile'

function fmt(minor: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency,
    minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(minor / 100)
}

function MobileStatCard({ label, value, icon, color }: { label: string; value: string; icon: string; color: string }) {
  return (
    <Card className="flex items-center justify-between border-slate-100 p-5 !shadow-sm !transition-none dark:border-slate-800 dark:bg-slate-900 md:hover:!shadow-sm">
      <div>
        <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">{label}</p>
        <p className={`text-2xl font-black tracking-tight ${color} dark:text-white`}>{value}</p>
      </div>
      <div className="flex-shrink-0 rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800">
        <i className="material-icons leading-none text-primary dark:text-primary-fixed-dim">{icon}</i>
      </div>
    </Card>
  )
}

export function MobileEmployerDashboard() {
  const navigate = useNavigate()
  const { profile } = useProfile()

  const [escrowMinor, setEscrowMinor] = useState(0)
  const [escrowCurrency, setEscrowCurrency] = useState('USD')
  const [activeCount, setActiveCount] = useState(0)
  const [workers, setWorkers] = useState<EmployerWorkerRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    Promise.all([
      listMyContracts('employer').catch(() => []),
      getMyBalances().catch(() => []),
      getMyWorkers().catch(() => []),
    ]).then(([contracts, balances, workersRaw]) => {
      if (!mounted) return
      setActiveCount((contracts ?? []).filter((c) => c.status === 'active').length)

      const escrow = (balances ?? []).filter((b) => b.type === 'contract_escrow')
      setEscrowMinor(escrow.reduce((s, b) => s + Number(b.balance_minor), 0))
      if (escrow[0]?.currency) setEscrowCurrency(escrow[0].currency)

      const mapped: EmployerWorkerRow[] = (workersRaw ?? []).slice(0, 3).map((r) => ({
        id: r.worker_id ?? '',
        name: (r.profiles as { full_name?: string; display_name?: string } | null)?.full_name
          || (r.profiles as { full_name?: string; display_name?: string } | null)?.display_name
          || 'Unknown',
        role: r.job_role ?? 'Worker',
        status: r.status === 'active' ? 'Active' : 'Pending',
      }))
      setWorkers(mapped)
    }).finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  const firstName = profile?.display_name || profile?.full_name?.split(' ')[0] || ''

  return (
    <div className="mx-auto flex max-w-full flex-col space-y-6 overflow-x-hidden px-1 pb-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="space-y-1">
        <h1 className="text-2xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
          {firstName ? `Hi, ${firstName}` : 'Employer Dashboard'}
        </h1>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Monitor your team&apos;s progress today.</p>
      </div>

      <Button
        size="lg"
        type="button"
        className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-base font-bold shadow-xl shadow-primary/15 dark:shadow-none"
        onClick={() => navigate('/m/contracts/create')}
      >
        <i className="material-icons">add_circle</i>
        Create New Contract
      </Button>

      <div className="grid grid-cols-1 gap-4">
        <MobileStatCard
          label="Escrow Balance"
          value={loading ? '—' : fmt(escrowMinor, escrowCurrency)}
          icon="account_balance_wallet"
          color="text-primary"
        />
        <MobileStatCard
          label="Active Contracts"
          value={loading ? '—' : String(activeCount)}
          icon="description"
          color="text-slate-900"
        />
      </div>

      {/* Compliance banner */}
      <div className="rounded-[2rem] bg-gradient-to-r from-primary to-primary-container p-5 text-white shadow-lg shadow-primary/15 dark:shadow-none">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-widest opacity-80">System Compliance</span>
          <i className="material-icons text-xl text-white/50">verified_user</i>
        </div>
        <div className="flex items-end justify-between">
          <p className="text-3xl font-black italic">{activeCount > 0 ? 'Active' : '—'}</p>
          <p className="rounded-full border border-white/10 bg-white/20 px-3 py-1 text-xs font-bold">
            {activeCount} contract{activeCount !== 1 ? 's' : ''}
          </p>
        </div>
        <Button
          type="button"
          variant="secondary"
          className="mt-4 h-11 w-full border-0 bg-white text-xs font-black text-primary"
          onClick={() => navigate('/desktop/history')}
        >
          View Transaction History
        </Button>
      </div>

      <Card
        title="Recent Workers"
        className="border-slate-50 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:hover:!shadow-sm"
        footer={
          <Button
            variant="ghost"
            type="button"
            className="h-12 w-full font-bold text-primary dark:text-primary-fixed-dim"
            onClick={() => navigate('/desktop/workers')}
          >
            View All Team Members
          </Button>
        }
      >
        {loading ? (
          <div className="space-y-2">
            {[1, 2].map((i) => <div key={i} className="h-12 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />)}
          </div>
        ) : workers.length === 0 ? (
          <p className="py-4 text-center text-sm font-bold text-slate-400 dark:text-slate-500">
            No workers yet — invite someone via a contract.
          </p>
        ) : (
          <ul className="divide-y divide-slate-50 dark:divide-slate-800">
            {workers.map((worker) => (
              <li key={worker.id} className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-primary dark:bg-slate-800 dark:text-primary-fixed-dim">
                    {worker.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <span className="block truncate text-sm font-bold text-slate-900 dark:text-slate-200">{worker.name}</span>
                    <span className="text-[10px] text-slate-400">{worker.role}</span>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <StatusBadge status={worker.status} />
                  <WorkerActionsMenu worker={worker} onDeleted={(id) => setWorkers((w) => w.filter((x) => x.id !== id))} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
