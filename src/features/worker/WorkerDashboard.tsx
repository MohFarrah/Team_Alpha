import { useNavigate } from 'react-router-dom'

import { AppLayout } from '../../components/layout/AppLayout'
import { Button, Card, StatusBadge } from '../../components/ui/UIAtoms'

function ContractItem({
  title,
  client,
  rate,
  type,
}: {
  title: string
  client: string
  rate: string
  type: string
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4">
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-[#2E3192]">
          <i className="material-icons">description</i>
        </div>
        <div>
          <p className="font-bold text-slate-900">{title}</p>
          <p className="text-xs text-slate-500">{client} • Oct 2023 - Present</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-slate-900">{rate}</p>
        <span className="rounded bg-indigo-100 px-2 py-0.5 text-[10px] font-black text-[#2E3192]">
          {type}
        </span>
      </div>
    </div>
  )
}

function MilestoneItem({
  date,
  title,
  status,
  amount,
}: {
  date: string
  title: string
  status: 'PAID' | 'PENDING'
  amount: string
}) {
  const badgeStatus = status === 'PAID' ? 'Completed' : 'Pending'
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4">
      <div>
        <p className="text-xs font-bold text-slate-400">{date}</p>
        <p className="font-bold text-slate-900">{title}</p>
      </div>
      <div className="text-right">
        <StatusBadge status={badgeStatus} />
        <p className="mt-1 font-bold text-slate-900">{amount}</p>
      </div>
    </div>
  )
}

export function WorkerDashboard() {
  const navigate = useNavigate()

  return (
    <AppLayout device="desktop" role="worker">
      <div className="space-y-8">
        <header className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Worker Dashboard</h1>
            <p className="text-slate-500">
              Manage your international earnings and compliance status.
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold uppercase text-slate-400">Next Payout</p>
            <p className="text-2xl font-bold text-[#2E3192]">In 4 days</p>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-4">
            <Card className="flex h-full flex-col justify-between bg-white">
              <div>
                <p className="flex items-center gap-1 text-sm font-medium text-slate-500">
                  Wallet Balance <i className="material-icons text-xs">info_outline</i>
                </p>
                <p className="mt-2 text-4xl font-bold text-slate-900">$14,280.50</p>
                <p className="mt-1 text-sm font-bold text-emerald-600">
                  + $1,240 from last month
                </p>
              </div>
              <div className="mt-8 flex gap-2">
                <Button
                  type="button"
                  className="flex-1"
                  onClick={() => navigate('/desktop/withdraw')}
                >
                  <i className="material-icons">payments</i>
                  Withdraw Funds
                </Button>
                <Button variant="outline" type="button" className="px-3">
                  <i className="material-icons">more_horiz</i>
                </Button>
              </div>
            </Card>
          </div>
          <div className="col-span-8">
            <Card title="Earnings Summary" subtitle="Revenue growth for the fiscal year 2024">
              <div className="flex h-48 items-end justify-between gap-2">
                {[40, 70, 60, 85, 75, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-md bg-indigo-100 transition-colors hover:bg-[#2E3192]"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <Card title="Active Contracts" subtitle="View all">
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
          <Card title="Upcoming Milestones">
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
    </AppLayout>
  )
}
