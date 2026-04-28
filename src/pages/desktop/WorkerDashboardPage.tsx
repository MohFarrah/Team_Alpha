import { WorkerDashboard } from '../../features/worker/WorkerDashboard';

interface DesktopWorkerDashboardPageProps {
  isDarkMode?: boolean;
}

export function DesktopWorkerDashboardPage({ isDarkMode }: DesktopWorkerDashboardPageProps) {
  return (
    <main className="w-full h-full transition-colors duration-300">
      {/* تمرير حالة الدارك مود للفيتشر في حال كان المكون الداخلي يحتاج تخصيصات لونية معينة */}
      <WorkerDashboard isDarkMode={isDarkMode} />
    </main>
  );
}