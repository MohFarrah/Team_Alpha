import { AppLayout } from '../../components/layout/AppLayout'
import { CreateContractView } from '../../features/contracts/CreateContractView'

export function DesktopCreateContractPage() {
  return (
    <AppLayout device="desktop" role="employer">
      <CreateContractView
        backTo="/desktop/dashboard/employer"
        afterSubmitTo="/desktop/contracts/details"
      />
    </AppLayout>
  )
}
