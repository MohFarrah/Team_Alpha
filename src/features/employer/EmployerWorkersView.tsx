import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Card, StatusBadge } from '../../components/ui/UIAtoms'
import { getMyWorkers, removeWorker } from '../../lib/services/profile'

export type EmployerWorkerRow = {
  id: string
  name: string
  role: string
  status: string
}

function mapWorkers(raw: Awaited<ReturnType<typeof getMyWorkers>>): EmployerWorkerRow[] {
  return (raw ?? []).map((r) => ({
    id: r.worker_id ?? '',
    name: (r.profiles as { full_name?: string; display_name?: string } | null)?.full_name
      || (r.profiles as { full_name?: string; display_name?: string } | null)?.display_name
      || 'Unknown',
    role: r.job_role ?? 'Worker',
    status: r.status === 'active' ? 'Active' : r.status === 'draft' ? 'Pending' : r.status ?? 'Active',
  }))
}

export function WorkerActionsMenu({
  worker,
  onDeleted,
  onDeleteError,
}: {
  worker: EmployerWorkerRow
  onDeleted?: (id: string) => void
  onDeleteError?: (id: string, error: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const navigate = useNavigate()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const handleDelete = async () => {
    if (deleting) return
    if (!window.confirm(`Remove ${worker.name} from your workers list?`)) return
    
    setDeleting(true)
    setOpen(false)
    
    try {
      await removeWorker(worker.id)
      onDeleted?.(worker.id)
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to remove worker'
      onDeleteError?.(worker.id, errorMsg)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="relative flex justify-end" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-200 dark:hover:bg-slate-700"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Actions for ${worker.name}`}
        disabled={deleting}
      >
        <span className="material-icons text-xl leading-none">more_vert</span>
      </button>
      
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-1 min-w-[9rem] overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-900"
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
            View
          </button>
          <button
            type="button"
            role="menuitem"
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-bold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40 disabled:opacity-50"
            onClick={handleDelete}
            disabled={deleting}
          >
            <span className="material-icons text-base">
              {deleting ? 'hourglass_empty' : 'delete'}
            </span>
            {deleting ? 'Removing...' : 'Remove'}
          </button>
        </div>
      )}
    </div>
  )
}

export function EmployerWorkersView() {
  const [workers, setWorkers] = useState<EmployerWorkerRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const navigate = useNavigate()

  const loadWorkers = () => {
    setLoading(true)
    getMyWorkers()
      .then((raw) => setWorkers(mapWorkers(raw)))
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load workers'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadWorkers()
  }, [])

  const handleDeleted = (id: string) => {
    setWorkers((w) => w.filter((x) => x.id !== id))
    setDeleteError(null)
  }

  const handleDeleteError = (_id: string, errorMsg: string) => {
    setDeleteError(`Failed to remove worker: ${errorMsg}`)
    setTimeout(() => setDeleteError(null), 5000)
  }

  return (
    <div className="w-full max-w-full space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white md:text-3xl">
            All Workers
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

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20 p-4 text-sm font-bold text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {deleteError && (
        <div className="rounded-xl border border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20 p-4 text-sm font-bold text-yellow-700 dark:text-yellow-400">
          {deleteError}
        </div>
      )}

      <Card className="!p-0 overflow-visible border-slate-100 dark:border-slate-800 dark:bg-slate-900 md:hover:!shadow-sm">
        {loading ? (
          <div className="space-y-2 p-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
            ))}
          </div>
        ) : workers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center text-slate-400 dark:text-slate-500">
            <i className="material-icons mb-3 text-4xl">group</i>
            <p className="text-sm font-bold">No workers yet</p>
            <p className="text-xs mt-1">Create a contract and invite workers to get started.</p>
          </div>
        ) : (
          <>
            {/* Mobile: stacked cards */}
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
                      onDeleted={handleDeleted}
                      onDeleteError={handleDeleteError}
                    />
                  </div>
                </li>
              ))}
            </ul>

            {/* md+: table */}
            <div className="hidden md:block overflow-visible">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/50">
                    <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Worker</th>
                    <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Role</th>
                    <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                    <th className="px-4 py-3 text-right text-[10px] font-black uppercase tracking-widest text-slate-400">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {workers.map((worker) => (
                    <tr key={worker.id} className="bg-white dark:bg-slate-900 hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                      <td className="px-4 py-3 align-top">
                        <span className="line-clamp-2 text-sm font-bold text-slate-800 dark:text-slate-200">{worker.name}</span>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <span className="line-clamp-3 text-xs font-semibold text-slate-500 dark:text-slate-400">{worker.role}</span>
                      </td>
                      <td className="px-4 py-3 align-middle">
                        <StatusBadge status={worker.status} />
                      </td>
                      <td className="px-4 py-3 text-right align-middle">
                        <WorkerActionsMenu 
                          worker={worker} 
                          onDeleted={handleDeleted}
                          onDeleteError={handleDeleteError}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </Card>
    </div>
  )
}