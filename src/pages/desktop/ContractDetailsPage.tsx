import { PlaceholderScreen } from '../../features/common/PlaceholderScreen'

interface ContractDetailsPageProps {
  isDarkMode: boolean
  toggleDarkMode: () => void
}

export function DesktopContractDetailsPage({ isDarkMode, toggleDarkMode }: ContractDetailsPageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-500">
      <PlaceholderScreen
        device="desktop"
        role="employer"
        title="Contract details"
        description="Open a contract to view milestones, escrow balance, and compliance notes."
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
    </div>
  )
}
