import { useNavigate } from 'react-router-dom'

import { AppLayout } from '../../components/layout/AppLayout'
import { Button, Card, StatusBadge } from '../../components/ui/UIAtoms'

export function MobileEmployerDashboard() {
  const navigate = useNavigate()

  return (
    <AppLayout device="mobile" role="employer">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Employer Dashboard</h1>
          <p className="text-sm text-slate-500">
            Welcome back, Adrian. Here&apos;s what&apos;s happening today.
          </p>
        </div>

        <Button
          size="lg"
          className="w-full"
          type="button"
          onClick={() => navigate('/m/contracts/create')}
        >
          <i className="material-icons">add</i>
          Create Contract
        </Button>

        <div className="grid gap-4">
          <Card className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Escrow Balance</p>
              <p className="text-2xl font-bold text-indigo-600">$12,450.00</p>
            </div>
            <i className="material-icons text-[#2E3192]">account_balance_wallet</i>
          </Card>
          <Card className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Active Contracts</p>
              <p className="text-2xl font-bold text-slate-900">28</p>
            </div>
            <i className="material-icons text-slate-400">description</i>
          </Card>
        </div>

        <Card title="Recent workers">
          <ul className="space-y-3">
            <li className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">Sarah Jenkins</span>
              <StatusBadge status="Active" />
            </li>
            <li className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">Michael Chen</span>
              <StatusBadge status="Active" />
            </li>
            <li className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">Elena Rodriguez</span>
              <StatusBadge status="Pending" />
            </li>
          </ul>
        </Card>
      </div>
    </AppLayout>
  )
}
