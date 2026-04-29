// C:\Users\yafan\Team_Alpha\src\pages\desktop\EmployerPaymentsPage.tsx
import { EscrowPaymentsDashboard } from '../../features/escrow/EscrowPaymentsView'

export function DesktopEmployerPaymentsPage() {
  return (
    <div className="w-full animate-in fade-in duration-500">
      <EscrowPaymentsDashboard 
        backTo="/desktop/dashboard/employer" 
        backLabel="Back to dashboard" 
      />
    </div>
  )
}