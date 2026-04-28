import { AppLayout } from '../../components/layout/AppLayout'
import { WithdrawFundsView } from '../../features/withdraw/WithdrawFundsView'

interface MobileProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function MobileWithdrawFundsPage({ isDarkMode, toggleDarkMode }: MobileProps) {
  return (
    <AppLayout 
      device="mobile" 
      role="worker"
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      <WithdrawFundsView />
    </AppLayout>
  )
}