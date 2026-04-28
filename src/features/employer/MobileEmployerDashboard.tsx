import { useNavigate } from 'react-router-dom'
// تمت إزالة AppLayout من هنا لمنع تكرار الواجهة في الموبايل
import { Button, Card, StatusBadge } from '../../components/ui/UIAtoms'

// --- Types ---
interface MobileStatCardProps {
  label: string
  value: string
  icon: string
  color: string
  onClick: () => void
}

// --- Sub-Components ---

function MobileStatCard({ label, value, icon, color, onClick }: MobileStatCardProps) {
  return (
    <div 
      onClick={onClick}
      className="active:scale-[0.97] transition-transform duration-100 touch-manipulation"
    >
      <Card className="flex items-center justify-between p-5 shadow-sm border-slate-100 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-1">
            {label}
          </p>
          <p className={`text-2xl font-black tracking-tight ${color} dark:text-white`}>
            {value}
          </p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl flex-shrink-0">
          <i className="material-icons text-[#2E3192] dark:text-indigo-400 leading-none">{icon}</i>
        </div>
      </Card>
    </div>
  )
}

export function MobileEmployerDashboard() {
  const navigate = useNavigate()

  // Mock Data
  const workers = [
    { id: '1', name: 'Sarah Jenkins', status: 'Active' },
    { id: '2', name: 'Michael Chen', status: 'Active' },
    { id: '3', name: 'Elena Rodriguez', status: 'Pending' },
  ]

  return (
    // ملاحظة: لا يوجد AppLayout هنا لأن App.tsx يقوم بالمهمة
    <div className="flex flex-col space-y-6 px-1 pb-10 max-w-full overflow-x-hidden animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      {/* Header Section */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          Employer Dashboard
        </h1>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Monitor your team's progress today.
        </p>
      </div>

      {/* Primary Action Button */}
      <Button
        size="lg"
        className="w-full h-14 shadow-xl shadow-indigo-100 dark:shadow-none font-bold text-base flex items-center justify-center gap-2 rounded-2xl"
        type="button"
        onClick={() => navigate('/m/contracts/create')}
      >
        <i className="material-icons">add_circle</i>
        Create New Contract
      </Button>

      {/* Stats Section */}
      <div className="grid grid-cols-1 gap-4">
        <MobileStatCard 
          label="Escrow Balance"
          value="₪45,600"
          icon="account_balance_wallet"
          color="text-indigo-600"
          onClick={() => navigate('/m/finance/wallet')}
        />
        <MobileStatCard 
          label="Active Contracts"
          value="28"
          icon="description"
          color="text-slate-900"
          onClick={() => navigate('/m/contracts')}
        />
      </div>

      {/* Compliance Section */}
      <div 
        onClick={() => navigate('/m/compliance/report')}
        className="bg-gradient-to-r from-[#2E3192] to-[#4F52C4] p-5 rounded-[2rem] text-white shadow-lg shadow-indigo-100 dark:shadow-none active:opacity-90 transition-opacity cursor-pointer"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-black uppercase tracking-widest opacity-80">
            System Compliance
          </span>
          <i className="material-icons text-white/50 text-xl">verified_user</i>
        </div>
        <div className="flex items-end justify-between">
          <p className="text-3xl font-black italic">94%</p>
          <p className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full border border-white/10">
            Healthy Status
          </p>
        </div>
      </div>

      {/* Recent Workers List */}
      <Card 
        title="Recent Workers"
        className="shadow-sm border-slate-50 dark:border-slate-800 dark:bg-slate-900"
        footer={
          <Button 
            variant="ghost" 
            className="w-full font-bold text-[#2E3192] dark:text-indigo-400 h-12"
            onClick={() => navigate('/m/workers')}
          >
            View All Team Members
          </Button>
        }
      >
        <ul className="divide-y divide-slate-50 dark:divide-slate-800">
          {workers.map((worker) => (
            <li 
              key={worker.id}
              onClick={() => navigate(`/m/workers/${worker.id}`)}
              className="flex items-center justify-between py-4 active:bg-slate-50 dark:active:bg-slate-800 transition-colors rounded-lg px-2 -mx-2"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-[#2E3192] dark:text-indigo-400 text-xs">
                  {worker.name.charAt(0)}
                </div>
                <span className="font-bold text-slate-900 dark:text-slate-200 text-sm">{worker.name}</span>
              </div>
              <StatusBadge status={worker.status} />
            </li>
          ))}
        </ul>
      </Card>

    </div>
  )
}