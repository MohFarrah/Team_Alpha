import { AppLayout } from '../../components/layout/AppLayout'
import { TransactionHistoryView } from '../../features/history/TransactionHistoryView'

export function MobileTransactionHistoryPage() {
  return (
    <AppLayout device="mobile" role="employer">
      <TransactionHistoryView />
    </AppLayout>
  )
}
