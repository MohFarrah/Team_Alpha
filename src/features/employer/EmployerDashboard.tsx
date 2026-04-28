import { useNavigate } from 'react-router-dom'
// تم إزالة استيراد AppLayout لأنه لم يعد مستخدماً هنا لمنع التكرار
import { Button, Card, StatusBadge } from '../../components/ui/UIAtoms'

// --- Types ---
interface StatCardProps {
  label: string
  value: string
  trend: string
  icon: string
  color: string
  onClick?: () => void
}

interface WorkerData {
  id: string
  name: string
  role: string
  status: string
}

interface PaymentData {
  id: string
  date: string
  title: string
  amount: string
}

// --- Sub-Components ---

function StatCard({ label, value, trend, icon, color, onClick }: StatCardProps) {
  return (
    <div 
      onClick={onClick}
      className={`w-full transition-all duration-200 active:scale-95 ${
        onClick ? 'cursor-pointer hover:translate-y-[-2px]' : ''
      }`}
    >
      <Card className="h-full shadow-sm hover:shadow-md transition-shadow dark:bg-slate-900 dark:border-slate-800">
        <div className="flex flex-row md:flex-col justify-between items-start gap-4">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-2.5 text-[#2E3192] dark:text-indigo-400 flex-shrink-0">
            <i className="material-icons text-xl leading-none">{icon}</i>
          </div>
          <div className="flex-1 md:mt-2">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {label}
            </p>
            <div className="flex items-baseline gap-2 flex-wrap mt-1">
              <p className={`text-xl md:text-2xl font-black ${color} dark:text-white`}>
                {value}
              </p>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full border border-emerald-100 dark:border-emerald-800">
                {trend}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

function WorkerRow({ worker, onClick }: { worker: WorkerData; onClick: () => void }) {
  return (
    <tr className="group hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
      <td className="p-4">
        <div className="flex flex-col">
          <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">{worker.name}</span>
          <span className="text-[10px] text-slate-400 md:hidden font-medium">{worker.role}</span>
        </div>
      </td>
      <td className="p-4 hidden md:table-cell text-xs font-semibold text-slate-500 dark:text-slate-400">
        {worker.role}
      </td>
      <td className="p-4">
        <StatusBadge status={worker.status} />
      </td>
      <td className="p-4 text-right">
        <button 
          onClick={(e) => { e.stopPropagation(); onClick(); }}
          className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <i className="material-icons text-slate-300 group-hover:text-[#2E3192] dark:group-hover:text-indigo-400">more_vert</i>
        </button>
      </td>
    </tr>
  )
}

// --- Main Dashboard Component ---

export function EmployerDashboard() {
  const navigate = useNavigate()

  const recentWorkers: WorkerData[] = [
    { id: '1', name: 'Sarah Jenkins', role: 'Senior UX Designer', status: 'Active' },
    { id: '2', name: 'Michael Chen', role: 'Frontend Engineer', status: 'Active' },
    { id: '3', name: 'Elena Rodriguez', role: 'Growth Marketing', status: 'Pending' },
  ]

  const upcomingPayments: PaymentData[] = [
    { id: '4402', date: 'Mar 12', title: 'Contract #4402 Released', amount: '₪12,400' },
    { id: 'inv-01', date: 'Mar 15', title: 'Monthly Platform Fee', amount: '₪550' },
  ]

  return (
    // ملاحظة: تمت إزالة AppLayout من هنا لمنع تكرار الـ Sidebar والـ TopBar
    <div className="w-full max-w-full overflow-x-hidden space-y-8 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Employer Dashboard
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Welcome back. Monitoring your global team and operations.
          </p>
        </div>
        <Button 
          size="lg" 
          className="w-full sm:w-auto shadow-lg shadow-indigo-100 dark:shadow-none font-bold" 
          onClick={() => navigate('/desktop/contracts/create')}
        >
          <i className="material-icons mr-2">add</i>
          Create Contract
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <StatCard
          label="Total Escrow Balance"
          value="₪45,600"
          trend="+4.5%"
          icon="account_balance_wallet"
          color="text-[#2E3192]"
          onClick={() => navigate('/desktop/finance/wallet')}
        />
        <StatCard
          label="Active Contracts"
          value="28"
          trend="2 Pending"
          icon="description"
          color="text-slate-900"
          onClick={() => navigate('/desktop/contracts')}
        />
        <StatCard
          label="Payments Released"
          value="₪32,700"
          trend="30 Days"
          icon="verified"
          color="text-emerald-600"
          onClick={() => navigate('/desktop/finance/history')}
        />
      </div>

      {/* Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        
        {/* Main Content: Recent Workers */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          <Card
            className="!p-0 overflow-hidden shadow-sm border-slate-100 dark:border-slate-800 dark:bg-slate-900"
            footer={
              <Button 
                variant="ghost" 
                className="w-full font-bold text-[#2E3192] dark:text-indigo-400 py-4"
                onClick={() => navigate('/desktop/workers')}
              >
                View All Workers
              </Button>
            }
          >
            <div className="p-6 border-b border-slate-50 dark:border-slate-800">
              <h3 className="font-black text-slate-800 dark:text-white tracking-tight">Recent Active Workers</h3>
            </div>
            <div className="overflow-x-auto scrollbar-hide">
              <table className="w-full text-left min-w-[450px] md:min-w-full">
                <thead className="bg-slate-50/50 dark:bg-slate-800/50">
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase tracking-widest text-slate-400 font-black">
                    <th className="p-4 font-black">Worker</th>
                    <th className="p-4 hidden md:table-cell font-black">Role</th>
                    <th className="p-4 font-black text-center md:text-left">Status</th>
                    <th className="p-4 text-right font-black">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {recentWorkers.map((worker) => (
                    <WorkerRow 
                      key={worker.id} 
                      worker={worker} 
                      onClick={() => navigate(`/desktop/workers/${worker.id}`)} 
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Sidebar Section */}
        <div className="space-y-6 order-1 lg:order-2">
          
          <div 
            onClick={() => navigate('/desktop/compliance/report')}
            className="cursor-pointer transition-transform active:scale-[0.98]"
          >
            <Card className="bg-gradient-to-br from-[#2E3192] to-[#1a1c54] text-white border-0 shadow-xl shadow-indigo-100 dark:shadow-none">
              <div className="space-y-5">
                <div className="flex justify-between items-start">
                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-200">
                    Compliance Status
                  </p>
                  <i className="material-icons text-indigo-300/50">security</i>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black italic">94%</span>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-tighter">
                    Healthy
                  </span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[94%] bg-gradient-to-r from-orange-400 to-amber-300" />
                </div>
                <Button 
                  variant="secondary" 
                  className="w-full font-black text-[#2E3192] bg-white border-0 py-2 h-10 text-xs"
                >
                  Run Full Report
                </Button>
              </div>
            </Card>
          </div>

          <Card title="Upcoming Payments" className="dark:bg-slate-900 dark:border-slate-800">
            <div className="space-y-1">
              {upcomingPayments.map((payment) => (
                <div 
                  key={payment.id}
                  onClick={() => navigate(`/desktop/finance/transactions/${payment.id}`)}
                  className="flex items-center justify-between py-4 border-b border-slate-50 dark:border-slate-800 last:border-0 cursor-pointer hover:px-1 transition-all rounded-lg"
                >
                  <div className="flex flex-col gap-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      {payment.date}
                    </p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-tight">
                      {payment.title}
                    </p>
                  </div>
                  <p className="font-black text-slate-900 dark:text-white text-sm">
                    {payment.amount}
                  </p>
                </div>
              ))}
            </div>
            <Button 
              variant="ghost" 
              className="w-full mt-4 text-[10px] font-black text-slate-400 uppercase"
              onClick={() => navigate('/desktop/finance/payments')}
            >
              Manage All Payments
            </Button>
          </Card>
        </div>

      </div>
    </div>
  )
}