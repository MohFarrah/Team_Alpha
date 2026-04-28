import { AppLayout } from '../../components/layout/AppLayout'
import { TransactionHistoryView } from '../../features/history/TransactionHistoryView'

interface MobileProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function MobileTransactionHistoryPage({ isDarkMode, toggleDarkMode }: MobileProps) {
  return (
    <AppLayout 
      device="mobile" 
      role="employer"
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      <TransactionHistoryView />
    </AppLayout>
  )
}
