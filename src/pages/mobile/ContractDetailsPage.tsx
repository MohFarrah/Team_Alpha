import { PlaceholderScreen } from '../../features/common/PlaceholderScreen'

interface MobileContractProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function MobileContractDetailsPage({ isDarkMode, toggleDarkMode }: MobileContractProps) {
  return (
    // التغليف بكلاس dark لضمان تناسق الألوان في الموبايل
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-500">
        <PlaceholderScreen
          device="mobile"
          role="employer"
          title="Contract details"
          description="Mobile-optimized contract summary and actions."
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />
      </div>
    </div>
  )
}