import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button, Card, StatusBadge } from '../../components/ui/UIAtoms'
import { useProfile } from '../../lib/context/ProfileContext'
import { getWalletBalance } from '../../lib/services/escrow'
import { listMyContracts } from '../../lib/services/contracts'
import type { Contract } from '../../lib/services/contracts'

function fmt(minor: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(minor / 100)
}

function ContractItem({ contract }: { contract: Contract }) {
  // إزالة المقارنة مع 'hourly' لأنها غير موجودة
  const rate = `${fmt(contract.rate_minor, contract.currency)} / ${
    contract.payment_frequency === 'one_time' ? 'total' : 
    contract.payment_frequency === 'milestone' ? 'milestone' : 'month'
  }`
  
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4 transition-all">
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-fixed dark:bg-on-primary-fixed/30 text-primary dark:text-primary-fixed-dim">
          <i className="material-icons">description</i>
        </div>
        <div>
          <p className="font-bold text-slate-900 dark:text-white">{contract.title}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{contract.job_role} • {contract.jurisdiction}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-slate-900 dark:text-white">{rate}</p>
        <span className="rounded bg-primary-fixed dark:bg-on-primary-fixed/50 px-2 py-0.5 text-[10px] font-black text-primary dark:text-primary-fixed-dim uppercase tracking-tighter">
          {contract.payment_frequency === 'one_time' ? 'One Time' : 
           contract.payment_frequency === 'milestone' ? 'Milestone' : 'Monthly'}
        </span>
      </div>
    </div>
  )
}

export function WorkerDashboard() {
  const navigate = useNavigate()
  const { profile } = useProfile()

  const [walletMinor, setWalletMinor] = useState<number | null>(null)
  const [contracts, setContracts] = useState<Contract[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    Promise.all([
      getWalletBalance('USD'),
      listMyContracts('worker').catch(() => [] as Contract[]),
    ]).then(([bal, ctrs]) => {
      if (!mounted) return
      setWalletMinor(bal)
      setContracts((ctrs ?? []).filter((c) => c.status === 'active').slice(0, 4))
    }).finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  const firstName = profile?.display_name || profile?.full_name?.split(' ')[0] || 'there'
  const activeContracts = contracts.filter((c) => c.status === 'active')

  return (
    <div className="space-y-8 animate-in fade-in duration-700">

      {/* Header */}
      <header className="flex items-end justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
            Welcome back, {firstName}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            Manage your international earnings and compliance status.
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">Active Contracts</p>
          <p className="text-2xl font-black text-primary dark:text-primary-fixed-dim">{loading ? '—' : activeContracts.length}</p>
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
              {loading ? (
                <div className="mt-2 h-10 w-40 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
              ) : (
                <p className="mt-2 text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                  {fmt(walletMinor ?? 0, 'USD')}
                </p>
              )}
              <p className="mt-1 text-sm font-bold text-slate-400 dark:text-slate-500">
                Available for withdrawal
              </p>
            </div>
            <div className="mt-8 flex gap-2">
              <Button
                type="button"
                className="flex-1 bg-primary dark:bg-primary hover:bg-primary-hover dark:hover:bg-primary-container transition-all py-6 font-black text-white"
                onClick={() => navigate('/desktop/withdraw')}
              >
                <i className="material-icons mr-2">payments</i>
                Withdraw Funds
              </Button>
            </div>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <Card title="Earnings Summary" subtitle="Monthly ledger activity (indicative)" className="bg-white dark:bg-[#161B22] border-slate-100 dark:border-slate-800">
            <div className="flex h-48 items-end justify-between gap-3 px-2">
              {[40, 70, 60, 85, 75, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-lg bg-primary-fixed dark:bg-slate-800/50 transition-all duration-500 hover:bg-primary dark:hover:bg-primary-container group relative"
                  style={{ height: `${h}%` }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-transform bg-slate-900 text-white text-[10px] py-1 px-2 rounded font-bold shadow-xl whitespace-nowrap">
                    {fmt(walletMinor ? Math.round((walletMinor * h) / 100) : h * 12000)}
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

      {/* Bottom Grid: Contracts & Empty state */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Active Contracts" subtitle={contracts.length > 0 ? `${contracts.length} contract(s)` : undefined} className="bg-white dark:bg-[#161B22] border-slate-100 dark:border-slate-800">
          {loading ? (
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="h-16 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
              ))}
            </div>
          ) : contracts.length > 0 ? (
            <div className="space-y-4">
              {contracts.map((c) => <ContractItem key={c.id} contract={c} />)}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center text-slate-400 dark:text-slate-500">
              <i className="material-icons mb-2 text-3xl">description</i>
              <p className="text-sm font-bold">No active contracts yet</p>
              <p className="text-xs mt-1">Accept an invite from your employer to get started.</p>
            </div>
          )}
        </Card>

        <Card title="Payment Status" className="bg-white dark:bg-[#161B22] border-slate-100 dark:border-slate-800">
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4">
              <div>
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500">Wallet Balance</p>
                <p className="font-bold text-slate-900 dark:text-white">{loading ? '—' : fmt(walletMinor ?? 0, 'USD')}</p>
              </div>
              <StatusBadge status={walletMinor && walletMinor > 0 ? 'Active' : 'Pending'} />
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4">
              <div>
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500">Active Contracts</p>
                <p className="font-bold text-slate-900 dark:text-white">{loading ? '—' : activeContracts.length}</p>
              </div>
              <StatusBadge status={activeContracts.length > 0 ? 'Active' : 'Pending'} />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
