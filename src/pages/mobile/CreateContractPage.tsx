import { AppLayout } from '../../components/layout/AppLayout'
import { CreateContractView } from '../../features/contracts/CreateContractView'

interface MobileCreateContractProps {
  isDarkMode: boolean
  toggleDarkMode: () => void
}

export function MobileCreateContractPage({ isDarkMode, toggleDarkMode }: MobileCreateContractProps) {
  return (
    <AppLayout device="mobile" role="employer" isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}>
      <div className="animate-in fade-in duration-500">
        <CreateContractView backTo="/desktop/contracts" afterSubmitTo="/m/contracts/details" />
      </div>
    </AppLayout>
  )
}
