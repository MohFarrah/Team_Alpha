// C:\Users\yafan\Team_Alpha\src\pages\desktop\EscrowPaymentsPage.tsx
import { EscrowPaymentsDashboard } from '../../features/escrow/EscrowPaymentsView'

/**
 * تم تنظيف الملف من AppLayout لمنع تكرار الـ Sidebar والـ Topbar
 * الصفحة الآن ترجع محتوى الضمان والمدفوعات مباشرة
 */

export function DesktopEscrowPaymentsPage() {
  return (
    <div className="w-full animate-in fade-in duration-500">
      <EscrowPaymentsDashboard />
    </div>
  )
}

export function DesktopWorkerEscrowPaymentsPage() {
  return (
    <div className="w-full animate-in fade-in duration-500">
      <EscrowPaymentsDashboard backTo="/desktop/dashboard/worker" backLabel="Back to dashboard" />
    </div>
  )
}