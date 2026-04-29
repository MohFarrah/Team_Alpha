import { AppLayout } from '../../components/layout/AppLayout'
import { WithdrawFundsView } from '../../features/withdraw/WithdrawFundsView'

export function MobileWithdrawFundsPage() {
  return (
    <AppLayout device="mobile" role="worker">
      <WithdrawFundsView />
    </AppLayout>
  )
}
