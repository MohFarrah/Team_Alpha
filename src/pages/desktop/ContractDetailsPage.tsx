import { PlaceholderScreen } from '../../features/common/PlaceholderScreen'

export function DesktopContractDetailsPage() {
  return (
    <div className="min-h-screen bg-white transition-colors duration-500 dark:bg-slate-950">
      <PlaceholderScreen
        device="desktop"
        role="employer"
        title="Contract details"
        description="Open a contract to view milestones, escrow balance, and compliance notes."
      />
    </div>
  )
}
