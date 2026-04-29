import { AppLayout } from '../../components/layout/AppLayout'
import { EscrowPaymentsView } from '../../features/escrow/EscrowPaymentsView'

export function MobileEscrowPaymentsPage() {
  return (
    <AppLayout device="mobile" role="employer">
      <EscrowPaymentsView />
    </AppLayout>
  )
}
