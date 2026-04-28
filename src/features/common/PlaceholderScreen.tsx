import { AppLayout } from '../../components/layout/AppLayout'
import type { NavRole } from '../../components/navigation/Sidebar'
import { Card } from '../../components/ui/UIAtoms'

type Device = 'desktop' | 'mobile'

// تعريف الخصائص لتشمل حالة الدارك مود
interface PlaceholderScreenProps {
  title: string
  description?: string
  device: Device
  role: NavRole
  isDarkMode: boolean      // تم الإضافة
  toggleDarkMode: () => void // تم الإضافة
}

export function PlaceholderScreen({
  title,
  description,
  device,
  role,
  isDarkMode,      // استلام القيمة
  toggleDarkMode,   // استلام الدالة
}: PlaceholderScreenProps) {
  return (
    // تمرير القيم للـ AppLayout لحل مشكلة الـ TypeScript
    <AppLayout 
      device={device} 
      role={role} 
      isDarkMode={isDarkMode} 
      toggleDarkMode={toggleDarkMode}
    >
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
        <Card title={title}>
          <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
            {description ??
              'This route is wired in the app shell. Extend it with full content when the design is ready.'}
          </p>
          
          {/* عنصر جمالي يتفاعل مع الدارك مود */}
          <div className="mt-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 transition-colors">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              Development Note
            </span>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Screen content is currently being synchronized with the global theme.
            </p>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}