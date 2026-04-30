import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { Button, Card } from '../../components/ui/UIAtoms'
import { getCounterpartyProfile } from '../../lib/services/profile'

export function DesktopEmployerWorkerDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [worker, setWorker] = useState<{
    full_name?: string | null
    display_name?: string | null
    email?: string | null
    bio?: string | null
    country?: string | null
    timezone?: string | null
    role?: string | null
  } | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) { setLoading(false); return }
    getCounterpartyProfile(id)
      .then((data) => setWorker(data))
      .catch((e) => setError(e instanceof Error ? e.message : 'Worker not found'))
      .finally(() => setLoading(false))
  }, [id])

  const displayName = worker?.full_name ?? worker?.display_name ?? 'Unknown Worker'

  return (
    <div className="mx-auto w-full max-w-2xl animate-in fade-in space-y-6 duration-500">
      <Button variant="ghost" className="px-0 font-bold text-primary dark:text-primary-fixed-dim" onClick={() => navigate('/desktop/workers')}>
        ← All workers
      </Button>

      {loading ? (
        <div className="h-40 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
      ) : error ? (
        <Card className="dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-bold text-red-500">{error}</p>
          <Button type="button" className="mt-4" onClick={() => navigate('/desktop/workers')}>Back to workers</Button>
        </Card>
      ) : (
        <Card title={displayName} subtitle={worker?.role ?? 'Worker'} className="dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
            {worker?.email && (
              <div className="flex items-center gap-2">
                <i className="material-icons text-base text-slate-400">email</i>
                <span>{worker.email}</span>
              </div>
            )}
            {worker?.country && (
              <div className="flex items-center gap-2">
                <i className="material-icons text-base text-slate-400">location_on</i>
                <span>{worker.country}</span>
              </div>
            )}
            {worker?.timezone && (
              <div className="flex items-center gap-2">
                <i className="material-icons text-base text-slate-400">schedule</i>
                <span>{worker.timezone}</span>
              </div>
            )}
            {worker?.bio && (
              <div className="flex items-start gap-2">
                <i className="material-icons text-base text-slate-400 mt-0.5">person</i>
                <span>{worker.bio}</span>
              </div>
            )}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button type="button" variant="outline" onClick={() => navigate('/desktop/workers')}>
              Back to workers
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
