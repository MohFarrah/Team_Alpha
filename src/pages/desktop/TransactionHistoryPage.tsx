import { AppLayout } from '../../components/layout/AppLayout'
import { TransactionHistoryView } from '../../features/history/TransactionHistoryView'

export function DesktopTransactionHistoryPage() {
  return (
    <AppLayout device="desktop" role="employer">
      <TransactionHistoryView />
    </AppLayout>
  )
}

export function DesktopWorkerTransactionHistoryPage() {
  return (
    <AppLayout device="desktop" role="worker">
      <TransactionHistoryView />
    </AppLayout>
  )
}
