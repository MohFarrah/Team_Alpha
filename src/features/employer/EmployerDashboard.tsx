import { useNavigate } from 'react-router-dom'

import { AppLayout } from '../../components/layout/AppLayout'
import { Button, Card, StatusBadge } from '../../components/ui/UIAtoms'

function StatCard({
  label,
  value,
  trend,
  icon,
  color,
}: {
  label: string
  value: string
  trend: string
  icon: string
  color: string
}) {
  return (
    <Card className="flex flex-col">
      <div className="mb-4 flex items-start justify-between">
        <div className="rounded-lg bg-slate-50 p-2 text-[#2E3192]">
          <i className="material-icons">{icon}</i>
        </div>
        <span className="rounded bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-600">
          {trend}
        </span>
      </div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className={`text-3xl font-bold ${color}`}>{value}</p>
    </Card>
  )
}

function WorkerRow({ name, role, status }: { name: string; role: string; status: string }) {
  return (
    <tr className="group hover:bg-slate-50">
      <td className="py-4 font-semibold text-slate-900">{name}</td>
      <td className="py-4 text-sm text-slate-500">{role}</td>
      <td className="py-4">
        <StatusBadge status={status} />
      </td>
      <td className="py-4 text-right">
        <i className="material-icons cursor-pointer text-slate-300 group-hover:text-[#2E3192]">
          more_vert
        </i>
      </td>
    </tr>
  )
}

function PaymentItem({ date, title, amount }: { date: string; title: string; amount: string }) {
  return (
    <div className="flex justify-between border-b border-slate-100 py-3 last:border-0">
      <div>
        <p className="text-xs font-bold text-slate-400">{date}</p>
        <p className="text-sm font-semibold text-slate-900">{title}</p>
      </div>
      <p className="font-bold text-slate-900">{amount}</p>
    </div>
  )
}

export function EmployerDashboard() {
  const navigate = useNavigate()

  return (
    <AppLayout device="desktop" role="employer">
      <div className="space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Employer Dashboard</h1>
            <p className="text-slate-500">
              Welcome back, Adrian. Here&apos;s what&apos;s happening today.
            </p>
          </div>
          <Button size="lg" type="button" onClick={() => navigate('/desktop/contracts/create')}>
            <i className="material-icons">add</i>
            Create Contract
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <StatCard
            label="Total Escrow Balance"
            value="$12,450.00"
            trend="+4.5%"
            icon="account_balance_wallet"
            color="text-indigo-600"
          />
          <StatCard
            label="Active Contracts"
            value="28"
            trend="2 Pending"
            icon="description"
            color="text-slate-900"
          />
          <StatCard
            label="Payments Released"
            value="$8,920.40"
            trend="Last 30 days"
            icon="verified"
            color="text-emerald-600"
          />
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <Card
              title="Recent Active Workers"
              footer={
                <Button variant="ghost" className="w-full">
                  View All Workers
                </Button>
              }
            >
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b text-xs uppercase tracking-wider text-slate-400">
                    <th className="pb-4">Worker</th>
                    <th className="pb-4">Role</th>
                    <th className="pb-4">Status</th>
                    <th className="pb-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <WorkerRow name="Sarah Jenkins" role="Senior UX Designer" status="Active" />
                  <WorkerRow name="Michael Chen" role="Frontend Engineer" status="Active" />
                  <WorkerRow name="Elena Rodriguez" role="Growth Marketing" status="Pending" />
                </tbody>
              </table>
            </Card>
          </div>
          <div className="space-y-6">
            <Card
              title="Compliance Status"
              tone="inverse"
              className="bg-[#2E3192] text-white"
            >
              <div className="space-y-4">
                <p className="text-sm text-slate-300">
                  Your entity is 94% compliant across all regions.
                </p>
                <div className="h-2 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-[94%] bg-orange-400" />
                </div>
                <Button variant="secondary" className="w-full">
                  Run Compliance Report
                </Button>
              </div>
            </Card>
            <Card title="Upcoming Payments">
              <PaymentItem date="Mar 12" title="Contract #4402 Released" amount="$3,400.00" />
              <PaymentItem date="Mar 15" title="Monthly Platform Fee" amount="$150.00" />
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
