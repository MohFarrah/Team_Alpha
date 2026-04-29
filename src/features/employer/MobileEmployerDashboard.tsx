import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  EMPLOYER_ALL_WORKERS,
  WorkerActionsMenu,
  type EmployerWorkerRow,
} from './EmployerWorkersView'
import { Button, Card, StatusBadge } from '../../components/ui/UIAtoms'

// --- Sub-Components ---

function MobileStatCard({ label, value, icon, color }: { label: string; value: string; icon: string; color: string }) {
  return (
    <Card className="flex items-center justify-between border-slate-100 p-5 !shadow-sm !transition-none dark:border-slate-800 dark:bg-slate-900 md:hover:!shadow-sm">
      <div>
        <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {label}
        </p>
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

  const [workers, setWorkers] = useState<EmployerWorkerRow[]>(() => EMPLOYER_ALL_WORKERS.slice(0, 3))

  return (
    <div className="mx-auto flex max-w-full flex-col space-y-6 overflow-x-hidden px-1 pb-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="space-y-1">
        <h1 className="text-2xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
          Employer Dashboard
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
        <MobileStatCard label="Escrow Balance" value="₪45,600" icon="account_balance_wallet" color="text-primary" />
        <MobileStatCard label="Active Contracts" value="28" icon="description" color="text-slate-900" />
      </div>

      {/* Compliance — visual only; no whole-card navigation */}
      <div className="rounded-[2rem] bg-gradient-to-r from-primary to-primary-container p-5 text-white shadow-lg shadow-primary/15 dark:shadow-none">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-widest opacity-80">System Compliance</span>
          <i className="material-icons text-xl text-white/50">verified_user</i>
        </div>
        <div className="flex items-end justify-between">
          <p className="text-3xl font-black italic">94%</p>
          <p className="rounded-full border border-white/10 bg-white/20 px-3 py-1 text-xs font-bold">Healthy Status</p>
        </div>
        <Button
          type="button"
          variant="secondary"
          className="mt-4 h-11 w-full border-0 bg-white text-xs font-black text-primary"
          onClick={() => navigate('/desktop/history')}
        >
          Run Full Report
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
        <ul className="divide-y divide-slate-50 dark:divide-slate-800">
          {workers.map((worker) => (
            <li key={worker.id} className="flex items-center justify-between gap-3 py-4">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-primary dark:bg-slate-800 dark:text-primary-fixed-dim">
                  {worker.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <span className="block truncate text-sm font-bold text-slate-900 dark:text-slate-200">{worker.name}</span>
                  <span className="text-[10px] text-slate-400">{worker.role}</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <StatusBadge status={worker.status} />
                <WorkerActionsMenu worker={worker} onDeleted={(id: string) => setWorkers((w) => w.filter((x) => x.id !== id))} />
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
