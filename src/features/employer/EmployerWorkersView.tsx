import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Card, StatusBadge } from '../../components/ui/UIAtoms'

export type EmployerWorkerRow = {
  id: string
  name: string
  role: string
  status: string
}

export const EMPLOYER_ALL_WORKERS: EmployerWorkerRow[] = [
  { id: '1', name: 'Sarah Jenkins', role: 'Senior UX Designer', status: 'Active' },
  { id: '2', name: 'Michael Chen', role: 'Frontend Engineer', status: 'Active' },
  { id: '3', name: 'Elena Rodriguez', role: 'Growth Marketing', status: 'Pending' },
  { id: '4', name: 'James Okonkwo', role: 'Backend Engineer', status: 'Active' },
  { id: '5', name: 'Priya Sharma', role: 'Product Manager', status: 'Active' },
  { id: '6', name: 'Luis Martín', role: 'Data Analyst', status: 'Pending' },
]

export function WorkerActionsMenu({
  worker,
  onDeleted,
}: {
  worker: EmployerWorkerRow
  onDeleted?: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  return (
    <div className="relative flex justify-end" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Actions for ${worker.name}`}
      >
        <span className="material-icons text-xl leading-none">more_vert</span>
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-full z-20 mt-1 min-w-[9rem] overflow-hidden rounded-xl border border-slate-100 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-900"
        >
          <button
            type="button"
            role="menuitem"
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-bold text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
            onClick={() => {
              setOpen(false)
              navigate(`/desktop/workers/${worker.id}`)
            }}
          >
            <span className="material-icons text-base text-primary">edit</span>
            Edit
          </button>
          <button
            type="button"
            role="menuitem"
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-bold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
            onClick={() => {
              setOpen(false)
              if (window.confirm(`Remove ${worker.name} from your team list?`)) {
                onDeleted?.(worker.id)
              }
            }}
          >
            <span className="material-icons text-base">delete</span>
            Delete
          </button>
        </div>
      ) : null}
    </div>
  )
}

export function EmployerWorkersView() {
  const navigate = useNavigate()
  const [workers, setWorkers] = useState<EmployerWorkerRow[]>(EMPLOYER_ALL_WORKERS)

  return (
    <div className="w-full max-w-full space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white md:text-3xl">
            All workers
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
            People currently engaged under your organization.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/desktop/contracts')}
          className="text-sm font-bold text-primary dark:text-primary-fixed-dim"
        >
          ← Back to contracts
        </button>
      </div>

      <Card className="!p-0 overflow-hidden border-slate-100 dark:border-slate-800 dark:bg-slate-900 md:hover:!shadow-sm">
        {/* Mobile: stacked cards — no horizontal scroll */}
        <ul className="divide-y divide-slate-100 dark:divide-slate-800 md:hidden">
          {workers.map((worker) => (
            <li key={worker.id} className="bg-white p-4 dark:bg-slate-900">
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1 space-y-2">
                  <p className="text-sm font-bold leading-snug text-slate-800 dark:text-slate-200">{worker.name}</p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{worker.role}</p>
                  <StatusBadge status={worker.status} />
                </div>
                <WorkerActionsMenu
                  worker={worker}
                  onDeleted={(id) => setWorkers((w) => w.filter((x) => x.id !== id))}
                />
              </div>
            </li>
          ))}
        </ul>

        {/* md+: table fits viewport — no forced min-width */}
        <div className="hidden md:block">
          <table className="w-full text-left">
            <thead className="border-b border-slate-100 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/50">
              <tr className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="p-4">Worker</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {workers.map((worker) => (
                <tr key={worker.id} className="bg-white dark:bg-slate-900">
                  <td className="max-w-[12rem] p-4 align-top">
                    <span className="line-clamp-2 text-sm font-bold text-slate-800 dark:text-slate-200">{worker.name}</span>
                  </td>
                  <td className="p-4 align-top">
                    <span className="line-clamp-3 text-xs font-semibold text-slate-500 dark:text-slate-400">{worker.role}</span>
                  </td>
                  <td className="p-4 align-middle">
                    <StatusBadge status={worker.status} />
                  </td>
                  <td className="w-px whitespace-nowrap p-4 align-middle">
                    <WorkerActionsMenu
                      worker={worker}
                      onDeleted={(id) => setWorkers((w) => w.filter((x) => x.id !== id))}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
