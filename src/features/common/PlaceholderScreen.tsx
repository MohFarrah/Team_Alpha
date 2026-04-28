import { AppLayout } from '../../components/layout/AppLayout'
import type { NavRole } from '../../components/navigation/Sidebar'
import { Card } from '../../components/ui/UIAtoms'

type Device = 'desktop' | 'mobile'

export function PlaceholderScreen({
  title,
  description,
  device,
  role,
}: {
  title: string
  description?: string
  device: Device
  role: NavRole
}) {
  return (
    <AppLayout device={device} role={role}>
      <Card title={title}>
        <p className="text-slate-600">
          {description ??
            'This route is wired in the app shell. Extend it with full content when the design is ready.'}
        </p>
      </Card>
    </AppLayout>
  )
}
