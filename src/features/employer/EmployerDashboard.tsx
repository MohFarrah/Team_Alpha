import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button, Card, StatusBadge } from '../../components/ui/UIAtoms'

import {
  EMPLOYER_ALL_WORKERS,
  WorkerActionsMenu,
  type EmployerWorkerRow,
} from './EmployerWorkersView'

// --- Sub-Components ---

function StatCard({
  label,
  value,
  trend,
  icon,
  color,
}: {
  label: string
  value: string
  trend: string
  icon: string
  color: string
}) {
  return (
    <div className="w-full">
      <Card className="h-full !shadow-sm border-slate-100 !transition-none md:hover:!border-slate-100 md:hover:!shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-row items-start justify-between gap-4 md:flex-col">
          <div className="flex-shrink-0 rounded-xl bg-slate-50 p-2.5 text-primary dark:bg-slate-800 dark:text-primary-fixed-dim">
            <i className="material-icons text-xl leading-none">{icon}</i>
          </div>
          <div className="flex-1 md:mt-2">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {label}
            </p>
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

// --- Main Dashboard Component ---

export function EmployerDashboard() {
  const navigate = useNavigate()

  const [recentWorkers, setRecentWorkers] = useState<EmployerWorkerRow[]>(() =>
    EMPLOYER_ALL_WORKERS.slice(0, 3),
  )

  const upcomingPayments = [
    { id: '4402', date: 'Mar 12', title: 'Contract #4402 Released', amount: '₪12,400' },
    { id: 'inv-01', date: 'Mar 15', title: 'Monthly Platform Fee', amount: '₪550' },
  ]

  return (
    <div className="w-full max-w-full space-y-8 overflow-x-hidden animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white md:text-3xl">
            Employer Dashboard
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Welcome back. Monitoring your global team and operations.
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

      {/* Stats Grid — display only, not interactive */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <StatCard
          label="Total Escrow Balance"
          value="₪45,600"
          trend="+4.5%"
          icon="account_balance_wallet"
          color="text-primary"
        />
        <StatCard label="Active Contracts" value="28" trend="2 Pending" icon="description" color="text-slate-900" />
        <StatCard
          label="Payments Released"
          value="₪32,700"
          trend="30 Days"
          icon="verified"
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
                          onDeleted={(id: string) => setRecentWorkers((w) => w.filter((x) => x.id !== id))}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div className="order-1 space-y-6 lg:order-2">
          {/* Compliance — card is not clickable; only the button runs the report */}
          <Card className="border-0 bg-gradient-to-br from-primary to-on-primary-fixed text-white shadow-xl shadow-primary/15 dark:shadow-none md:hover:!shadow-xl">
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <p className="text-[10px] font-black uppercase tracking-widest text-primary-fixed">Compliance Status</p>
                <i className="material-icons text-primary-fixed-dim/50">security</i>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black italic">94%</span>
                <span className="text-xs font-bold uppercase tracking-tighter text-emerald-400">Healthy</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[94%] bg-gradient-to-r from-orange-400 to-amber-300" />
              </div>
              <Button
                type="button"
                variant="secondary"
                className="h-10 w-full border-0 bg-white text-xs font-black text-primary"
                onClick={() => navigate('/desktop/history')}
              >
                Run Full Report
              </Button>
            </div>
          </Card>

          <Card title="Upcoming Payments" className="dark:border-slate-800 dark:bg-slate-900 md:hover:!shadow-sm">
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
