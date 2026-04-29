import { useNavigate } from 'react-router-dom'

import { Button, Card } from '../../components/ui/UIAtoms'

const linkCardClass =
  'flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-5 text-left shadow-sm transition-colors hover:border-primary/30 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary/40 dark:hover:bg-slate-800/80'

export function EmployerContractsHub() {
  const navigate = useNavigate()

  return (
    <div className="w-full max-w-4xl space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white md:text-3xl">Contracts</h1>
        <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
          Create, send, and track agreements. Manage your team from one place.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <button type="button" className={linkCardClass} onClick={() => navigate('/desktop/contracts/create')}>
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-fixed text-primary dark:bg-on-primary-fixed/30 dark:text-primary-fixed-dim">
              <span className="material-icons text-2xl">add_circle</span>
            </span>
            <div>
              <p className="font-black text-slate-900 dark:text-white">Create contract</p>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                Start a new agreement and send it for signature.
              </p>
            </div>
          </div>
          <span className="material-icons text-slate-300 dark:text-slate-600">chevron_right</span>
        </button>

        <button type="button" className={linkCardClass} onClick={() => navigate('/desktop/workers')}>
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-primary dark:bg-slate-800 dark:text-primary-fixed-dim">
              <span className="material-icons text-2xl">groups</span>
            </span>
            <div>
              <p className="font-black text-slate-900 dark:text-white">Workers</p>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                View and manage people on your active contracts.
              </p>
            </div>
          </div>
          <span className="material-icons text-slate-300 dark:text-slate-600">chevron_right</span>
        </button>
      </div>

      <Card title="Quick tips" className="dark:border-slate-800 dark:bg-slate-900">
        <ul className="space-y-3 text-sm font-medium text-slate-600 dark:text-slate-400">
          <li className="flex gap-2">
            <span className="material-icons text-primary text-lg">info</span>
            Your dashboard still shows contract summaries and recent activity in one screen.
          </li>
          <li className="flex gap-2">
            <span className="material-icons text-primary text-lg">description</span>
            Contract detail pages open from links in email and from payment flows.
          </li>
        </ul>
        <Button type="button" variant="outline" className="mt-6" onClick={() => navigate('/desktop/dashboard/employer')}>
          Back to dashboard
        </Button>
      </Card>
    </div>
  )
}
