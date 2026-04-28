import { useNavigate } from 'react-router-dom'
import { Button, Card, StatusBadge } from '../../components/ui/UIAtoms'

// --- تعريف الأنواع (Interfaces) ---
interface WorkerDashboardProps {
  isDarkMode?: boolean;
}

// --- المكونات الفرعية (Sub-Components) ---
function ContractItem({ title, client, rate, type }: { title: string; client: string; rate: string; type: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4 transition-all">
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-[#2E3192] dark:text-indigo-400">
          <i className="material-icons">description</i>
        </div>
        <div>
          <p className="font-bold text-slate-900 dark:text-white">{title}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{client} • Oct 2023 - Present</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-slate-900 dark:text-white">{rate}</p>
        <span className="rounded bg-indigo-100 dark:bg-indigo-900/50 px-2 py-0.5 text-[10px] font-black text-[#2E3192] dark:text-indigo-300 uppercase tracking-tighter">
          {type}
        </span>
      </div>
    </div>
  )
}

function MilestoneItem({ date, title, status, amount }: { date: string; title: string; status: 'PAID' | 'PENDING'; amount: string }) {
  const badgeStatus = status === 'PAID' ? 'Completed' : 'Pending'
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4 transition-all">
      <div>
        <p className="text-xs font-bold text-slate-400 dark:text-slate-500">{date}</p>
        <p className="font-bold text-slate-900 dark:text-white">{title}</p>
      </div>
      <div className="text-right">
        <StatusBadge status={badgeStatus} />
        <p className="mt-1 font-bold text-slate-900 dark:text-white">{amount}</p>
      </div>
    </div>
  )
}

// --- المكون الرئيسي (المحتوى الداخلي فقط) ---
export function WorkerDashboard({ isDarkMode }: WorkerDashboardProps) {
  const navigate = useNavigate()

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* Header */}
      <header className="flex items-end justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Worker Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            Manage your international earnings and compliance status.
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">Next Payout</p>
          <p className="text-2xl font-black text-[#2E3192] dark:text-indigo-400">In 4 days</p>
        </div>
      </header>

      {/* Top Grid: Balance & Chart */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4">
          <Card className="flex h-full flex-col justify-between bg-white dark:bg-[#161B22] border-slate-100 dark:border-slate-800 shadow-sm">
            <div>
              <p className="flex items-center gap-1 text-sm font-bold text-slate-500 dark:text-slate-400">
                Wallet Balance <i className="material-icons text-xs">info_outline</i>
              </p>
              <p className="mt-2 text-4xl font-black text-slate-900 dark:text-white tracking-tight">$14,280.50</p>
              <p className="mt-1 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                + $1,240 from last month
              </p>
            </div>
            <div className="mt-8 flex gap-2">
              <Button
                type="button"
                className="flex-1 bg-[#2E3192] dark:bg-indigo-600 hover:bg-indigo-800 dark:hover:bg-indigo-500 transition-all py-6 font-black text-white"
                onClick={() => navigate('/desktop/withdraw')}
              >
                <i className="material-icons mr-2">payments</i>
                Withdraw Funds
              </Button>
              <Button variant="outline" type="button" className="px-4 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                <i className="material-icons">more_horiz</i>
              </Button>
            </div>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <Card title="Earnings Summary" subtitle="Revenue growth for the fiscal year 2024" className="bg-white dark:bg-[#161B22] border-slate-100 dark:border-slate-800">
            <div className="flex h-48 items-end justify-between gap-3 px-2">
              {[40, 70, 60, 85, 75, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-lg bg-indigo-50 dark:bg-slate-800/50 transition-all duration-500 hover:bg-[#2E3192] dark:hover:bg-indigo-500 group relative"
                  style={{ height: `${h}%` }}
                >
                   <div className="absolute -top-10 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-transform bg-slate-900 text-white text-[10px] py-1 px-2 rounded font-bold shadow-xl whitespace-nowrap">
                    ${h * 120}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-1">
              <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Grid: Contracts & Milestones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Active Contracts" subtitle="View all" className="bg-white dark:bg-[#161B22] border-slate-100 dark:border-slate-800">
          <div className="space-y-4">
            <ContractItem
              title="Senior Frontend Development"
              client="Global Nexus Tech"
              rate="$9,500 / mo"
              type="FIXED RATE"
            />
            <ContractItem
              title="UI/UX Strategy Lead"
              client="Design Flow Inc"
              rate="$120 / hr"
              type="HOURLY"
            />
          </div>
        </Card>

        <Card title="Upcoming Milestones" className="bg-white dark:bg-[#161B22] border-slate-100 dark:border-slate-800">
          <div className="space-y-4">
            <MilestoneItem
              date="JUN 12"
              title="Project Phase 2 Launch"
              status="PENDING"
              amount="$3,200.00"
            />
            <MilestoneItem
              date="JUN 08"
              title="Design System V2"
              status="PAID"
              amount="$1,500.00"
            />
          </div>
        </Card>
      </div>
    </div>
  )
}