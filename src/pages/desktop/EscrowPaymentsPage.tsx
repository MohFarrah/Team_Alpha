import { EscrowPaymentsView } from '../../features/escrow/EscrowPaymentsView'

/**
 * تم تنظيف الملف من AppLayout لمنع تكرار الـ Sidebar والـ Topbar الذي ظهر في الصور السابقة.
 * الصفحة الآن ترجع محتوى دفعات الضمان (Escrow) مباشرة.
 */

export function DesktopEscrowPaymentsPage() {
  return (
    <div className="w-full animate-in fade-in duration-500">
      <EscrowPaymentsView />
    </div>
  )
}

export function DesktopWorkerEscrowPaymentsPage() {
  return (
    <div className="w-full animate-in fade-in duration-500">
      <EscrowPaymentsView backTo="/desktop/dashboard/worker" backLabel="Back to dashboard" />
    </div>
  )
}