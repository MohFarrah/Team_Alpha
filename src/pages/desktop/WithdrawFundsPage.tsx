import { WithdrawFundsView } from '../../features/withdraw/WithdrawFundsView'

/**
 * تم حذف AppLayout لمنع تكرار الواجهة (Sidebar/TopBar).
 * الصفحة الآن ترجع المحتوى فقط، ويتم التحكم في المظهر العام من خلال App.tsx.
 */
export function DesktopWithdrawFundsPage() {
  return (
    <div className="w-full animate-in fade-in duration-500">
      <WithdrawFundsView />
    </div>
  )
}