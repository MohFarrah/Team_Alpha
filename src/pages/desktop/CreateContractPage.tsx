import { CreateContractView } from '../../features/contracts/CreateContractView'

export function DesktopCreateContractPage() {
  return (
    <div className="w-full min-h-screen bg-transparent animate-in fade-in duration-500">
      <CreateContractView backTo="/desktop/contracts" afterSubmitTo="/desktop/contracts" />
    </div>
  )
}
