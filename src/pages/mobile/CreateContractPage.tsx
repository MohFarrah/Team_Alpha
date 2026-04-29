import { AppLayout } from '../../components/layout/AppLayout'
import { CreateContractView } from '../../features/contracts/CreateContractView'

export function MobileCreateContractPage() {
  return (
    <AppLayout device="mobile" role="employer">
      <div className="animate-in fade-in duration-500">
        <CreateContractView backTo="/desktop/contracts" afterSubmitTo="/m/contracts/details" />
      </div>
    </AppLayout>
  )
}
