// 1. استيراد المكون الذي أرسلتِ كوده للتو
import { CreateContractView } from '../../features/contracts/CreateContractView'

// 2. تعريف الـ Props لتطابق ما يتم تمريره من App.tsx
interface CreateContractPageProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

// 3. تأكدي أن اسم الدالة مطابق تماماً للاستيراد في App.tsx
export function DesktopCreateContractPage({ isDarkMode, toggleDarkMode }: CreateContractPageProps) {
  return (
    <div className="w-full min-h-screen bg-transparent animate-in fade-in duration-500">
      <CreateContractView
        isDarkMode={isDarkMode}
        backTo="/desktop/dashboard/employer" // المسار الذي يعود إليه عند الضغط على Cancel
        afterSubmitTo="/desktop/contracts"   // المسار الذي يذهب إليه بعد Create Contract
      />
    </div>
  )
}