import { AppLayout } from '../../components/layout/AppLayout'
import { WithdrawFundsView } from '../../features/withdraw/WithdrawFundsView'

export function DesktopWithdrawFundsPage() {
  return (
    <AppLayout device="desktop" role="worker">
      <WithdrawFundsView />
    </AppLayout>
  )
}
