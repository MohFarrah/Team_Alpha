import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button, Card, StatusBadge } from '../../components/ui/UIAtoms'
import { useProfile } from '../../lib/context/ProfileContext'
import { listMyContracts } from '../../lib/services/contracts'
import { getMyBalances } from '../../lib/services/escrow'
import { getMyWorkers } from '../../lib/services/profile'
import { WorkerActionsMenu, type EmployerWorkerRow } from './EmployerWorkersView'

function fmt(minor: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(minor / 100)
}

function StatCard({
  label, value, trend, icon, color,
}: { label: string; value: string; trend: string; icon: string; color: string }) {
  return (
    <div className="w-full">
      <Card className="h-full !shadow-sm border-slate-100 !transition-none md:hover:!border-slate-100 md:hover:!shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-row items-start justify-between gap-4 md:flex-col">
          <div className="flex-shrink-0 rounded-xl bg-slate-50 p-2.5 text-primary dark:bg-slate-800 dark:text-primary-fixed-dim">
            <i className="material-icons text-xl leading-none">{icon}</i>
          </div>
          <div className="flex-1 md:mt-2">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">{label}</p>
            <div className="mt-1 flex flex-wrap items-baseline gap-2">
              <p className={`text-xl font-black md:text-2xl ${color} dark:text-white`}>{value}</p>
              <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400">
                {trend}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export function EmployerDashboard() {
  const navigate = useNavigate()
  const { profile } = useProfile()

  const [totalEscrowMinor, setTotalEscrowMinor] = useState(0)
  const [escrowCurrency, setEscrowCurrency] = useState('USD')
  const [activeCount, setActiveCount] = useState(0)
  const [pendingCount, setPendingCount] = useState(0)
  const [recentWorkers, setRecentWorkers] = useState<EmployerWorkerRow[]>([])
  const [upcomingPayments, setUpcomingPayments] = useState<
    { id: string; date: string; title: string; amount: string }[]
  >([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    Promise.all([
      listMyContracts('employer').catch(() => []),
      getMyBalances().catch(() => []),
      getMyWorkers().catch(() => []),
    ]).then(([contracts, balances, workersRaw]) => {
      if (!mounted) return

      // contracts
      const active = (contracts ?? []).filter((c) => c.status === 'active')
      const pending = (contracts ?? []).filter((c) => c.status === 'pending_worker')
      setActiveCount(active.length)
      setPendingCount(pending.length)

      // upcoming payments from active contracts (last 3)
      setUpcomingPayments(
        active.slice(0, 3).map((c) => ({
          id: c.id,
          date: 'Next cycle',
          title: c.title,
          amount: fmt(c.rate_minor, c.currency),
        })),
      )

      // escrow balances
      const escrow = (balances ?? []).filter((b) => b.type === 'contract_escrow')
      const total = escrow.reduce((s, b) => s + Number(b.balance_minor), 0)
      setTotalEscrowMinor(total)
      if (escrow[0]?.currency) setEscrowCurrency(escrow[0].currency)

      // workers
      const mapped: EmployerWorkerRow[] = (workersRaw ?? []).slice(0, 3).map((r) => ({
        id: r.worker_id ?? '',
        name:
          (r.profiles as { full_name?: string; display_name?: string } | null)?.full_name ||
          (r.profiles as { full_name?: string; display_name?: string } | null)?.display_name ||
          'Unknown',
        role: r.job_role ?? 'Worker',
        status: r.status === 'active' ? 'Active' : 'Pending',
      }))
      setRecentWorkers(mapped)
    }).finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  const firstName = profile?.display_name || profile?.full_name?.split(' ')[0] || ''

  return (
    <div className="w-full max-w-full space-y-8 overflow-x-hidden animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white md:text-3xl">
            {firstName ? `Welcome back, ${firstName}` : 'Employer Dashboard'}
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Monitoring your global team and operations.
          </p>
        </div>
        <Button
          size="lg"
          className="w-full font-bold shadow-lg shadow-primary/15 dark:shadow-none sm:w-auto"
          type="button"
          onClick={() => navigate('/desktop/contracts/create')}
        >
          <i className="material-icons mr-2">add</i>
          Create Contract
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <StatCard
          label="Total Escrow Balance"
          value={loading ? '—' : fmt(totalEscrowMinor, escrowCurrency)}
          trend="In escrow"
          icon="account_balance_wallet"
          color="text-primary"
        />
        <StatCard
          label="Active Contracts"
          value={loading ? '—' : String(activeCount)}
          trend={loading ? '—' : `${pendingCount} Pending`}
          icon="description"
          color="text-slate-900"
        />
        <StatCard
          label="Workers Engaged"
          value={loading ? '—' : String(recentWorkers.length)}
          trend="On platform"
          icon="group"
          color="text-emerald-600"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-3">
        {/* Recent Workers */}
        <div className="order-2 lg:col-span-2 lg:order-1">
          <Card
            className="!p-0 overflow-hidden border-slate-100 dark:border-slate-800 dark:bg-slate-900 md:hover:!shadow-sm"
            footer={
              <Button
                variant="ghost"
                type="button"
                className="w-full py-4 font-bold text-primary dark:text-primary-fixed-dim"
                onClick={() => navigate('/desktop/workers')}
              >
                View All Workers
              </Button>
            }
          >
            <div className="border-b border-slate-50 p-6 dark:border-slate-800">
              <h3 className="font-black tracking-tight text-slate-800 dark:text-white">Recent Active Workers</h3>
            </div>
            {loading ? (
              <div className="space-y-2 p-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-14 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
                ))}
              </div>
            ) : recentWorkers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400 dark:text-slate-500">
                <i className="material-icons mb-2 text-3xl">group_add</i>
                <p className="text-sm font-bold">No workers yet</p>
                <p className="text-xs mt-1">Create contracts and invite workers.</p>
              </div>
            ) : (
              <div className="scrollbar-hide overflow-x-auto">
                <table className="min-w-[450px] w-full text-left md:min-w-full">
                  <thead className="bg-slate-50/50 dark:bg-slate-800/50">
                    <tr className="border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:border-slate-800">
                      <th className="p-4 font-black">Worker</th>
                      <th className="hidden p-4 font-black md:table-cell">Role</th>
                      <th className="p-4 font-black text-center md:text-left">Status</th>
                      <th className="p-4 text-right font-black">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                    {recentWorkers.map((worker) => (
                      <tr key={worker.id} className="bg-white dark:bg-slate-900">
                        <td className="p-4">
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{worker.name}</span>
                            <span className="text-[10px] font-medium text-slate-400 md:hidden">{worker.role}</span>
                          </div>
                        </td>
                        <td className="hidden p-4 text-xs font-semibold text-slate-500 dark:text-slate-400 md:table-cell">
                          {worker.role}
                        </td>
                        <td className="p-4">
                          <StatusBadge status={worker.status} />
                        </td>
                        <td className="p-4">
                          <WorkerActionsMenu
                            worker={worker}
                            onDeleted={(id) => setRecentWorkers((w) => w.filter((x) => x.id !== id))}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>

        {/* Upcoming Payments */}
        <div className="order-1 space-y-6 lg:order-2">
          <Card title="Upcoming Payments" className="dark:border-slate-800 dark:bg-slate-900 md:hover:!shadow-sm">
            {loading ? (
              <div className="space-y-2">
                {[1, 2].map((i) => (
                  <div key={i} className="h-14 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
                ))}
              </div>
            ) : upcomingPayments.length === 0 ? (
              <p className="py-4 text-center text-sm font-bold text-slate-400 dark:text-slate-500">
                No active contracts with upcoming payments.
              </p>
            ) : (
              <div className="space-y-1">
                {upcomingPayments.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between border-b border-slate-50 py-4 last:border-0 dark:border-slate-800"
                  >
                    <div className="flex flex-col gap-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{payment.date}</p>
                      <p className="text-sm font-bold leading-tight text-slate-800 dark:text-slate-200">{payment.title}</p>
                    </div>
                    <p className="text-sm font-black text-slate-900 dark:text-white">{payment.amount}</p>
                  </div>
                ))}
              </div>
            )}
            <Button
              variant="ghost"
              type="button"
              className="mt-4 w-full text-[10px] font-black uppercase text-slate-400"
              onClick={() => navigate('/desktop/payments/escrow')}
            >
              Manage All Payments
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
