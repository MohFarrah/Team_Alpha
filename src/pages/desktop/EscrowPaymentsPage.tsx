import { AppLayout } from '../../components/layout/AppLayout'
import { EscrowPaymentsView } from '../../features/escrow/EscrowPaymentsView'

export function DesktopEscrowPaymentsPage() {
  return (
    <AppLayout device="desktop" role="employer">
      <EscrowPaymentsView />
    </AppLayout>
  )
}

export function DesktopWorkerEscrowPaymentsPage() {
  return (
    <AppLayout device="desktop" role="worker">
      <EscrowPaymentsView />
    </AppLayout>
  )
}
