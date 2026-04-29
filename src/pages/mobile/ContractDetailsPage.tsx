import { PlaceholderScreen } from '../../features/common/PlaceholderScreen'

export function MobileContractDetailsPage() {
  return (
    <div className="min-h-screen bg-white transition-colors duration-500 dark:bg-slate-950">
      <PlaceholderScreen
        device="mobile"
        role="employer"
        title="Contract details"
        description="Mobile-optimized contract summary and actions."
      />
    </div>
  )
}
