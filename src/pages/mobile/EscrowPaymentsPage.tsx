import { AppLayout } from '../../components/layout/AppLayout'
import { EscrowPaymentsView } from '../../features/escrow/EscrowPaymentsView'

interface MobileProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function MobileEscrowPaymentsPage({ isDarkMode, toggleDarkMode }: MobileProps) {
  return (
    <AppLayout 
      device="mobile" 
      role="employer"
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      <EscrowPaymentsView />
    </AppLayout>
  )
}