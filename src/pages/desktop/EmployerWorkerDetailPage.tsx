import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { Button, Card } from '../../components/ui/UIAtoms'
import { EMPLOYER_ALL_WORKERS } from '../../features/employer/EmployerWorkersView'

export function DesktopEmployerWorkerDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const worker = useMemo(() => EMPLOYER_ALL_WORKERS.find((w) => w.id === id), [id])

  return (
    <div className="mx-auto w-full max-w-2xl animate-in fade-in space-y-6 duration-500">
      <Button variant="ghost" className="px-0 font-bold text-primary dark:text-primary-fixed-dim" onClick={() => navigate('/desktop/workers')}>
        ← All workers
      </Button>

      <Card title={worker ? worker.name : 'Worker'} subtitle={worker?.role ?? 'Unknown'} className="dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
          {worker
            ? `Edit details for ${worker.name}. Full profile editing will live here.`
            : 'This worker ID was not found in the demo list.'}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="button" onClick={() => navigate('/desktop/workers')}>
            Save (demo)
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate('/desktop/workers')}>
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  )
}
