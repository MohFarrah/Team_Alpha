import { TransactionHistoryView } from '../../features/history/TransactionHistoryView'

/**
 * تم حذف AppLayout من هذه الصفحات لأن التغليف يتم الآن في ملف App.tsx الرئيسي.
 * هذا يضمن عدم تكرار الـ Sidebar والـ Topbar، ويجعل الكود أكثر قابلية للصيانة.
 */

export function DesktopTransactionHistoryPage() {
  return (
    <div className="w-full animate-in fade-in duration-500">
      <TransactionHistoryView />
    </div>
  )
}

export function DesktopWorkerTransactionHistoryPage() {
  return (
    <div className="w-full animate-in fade-in duration-500">
      <TransactionHistoryView backTo="/desktop/dashboard/worker" backLabel="Back to dashboard" />
    </div>
  )
}