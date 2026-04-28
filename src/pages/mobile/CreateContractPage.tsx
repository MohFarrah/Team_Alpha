import { AppLayout } from '../../components/layout/AppLayout'
import { CreateContractView } from '../../features/contracts/CreateContractView'

export function MobileCreateContractPage() {
  return (
    <AppLayout device="mobile" role="employer">
      <CreateContractView
        backTo="/m/dashboard/employer"
        afterSubmitTo="/m/contracts/details"
      />
    </AppLayout>
  )
}
