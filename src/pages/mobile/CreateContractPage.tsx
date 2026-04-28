import { AppLayout } from '../../components/layout/AppLayout'
import { CreateContractView } from '../../features/contracts/CreateContractView'

// تعريف الأنواع لاستقبال الثيم من App.tsx
interface MobileCreateContractProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function MobileCreateContractPage({ isDarkMode, toggleDarkMode }: MobileCreateContractProps) {
  return (
    // نمرر الخصائص للـ AppLayout لأنه المسؤول عن عرض الهيدر/القائمة في لوحة التحكم
    <AppLayout 
      device="mobile" 
      role="employer"
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      {/* تأكدي أن CreateContractView مصمم باستخدام كلاسات dark: ليتناسق مع الثيم */}
      <div className="animate-in fade-in duration-500">
        <CreateContractView
          backTo="/m/dashboard/employer"
          afterSubmitTo="/m/contracts/details"
        />
      </div>
    </AppLayout>
  )
}