import { useState } from 'react'

import { Button, Card } from '../../components/ui/UIAtoms'

function MethodItem({
  icon,
  label,
  subtext,
  active,
}: {
  icon: string
  label: string
  subtext: string
  active?: boolean
}) {
  return (
    <div
      className={`flex cursor-pointer items-center justify-between rounded-xl border-2 p-4 transition-all ${
        active ? 'border-[#2E3192] bg-indigo-50/30' : 'border-slate-100 bg-white'
      }`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
            active ? 'bg-[#2E3192] text-white' : 'bg-slate-50 text-slate-400'
          }`}
        >
          <i className="material-icons">{icon}</i>
        </div>
        <div>
          <p className="font-bold text-slate-900">{label}</p>
          <p className="text-xs text-slate-500">{subtext}</p>
        </div>
      </div>
      <div
        className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
          active ? 'border-[#2E3192]' : 'border-slate-200'
        }`}
      >
        {active ? <div className="h-3 w-3 rounded-full bg-[#2E3192]" /> : null}
      </div>
    </div>
  )
}

function SummaryRow({
  label,
  value,
  color = 'text-slate-900',
}: {
  label: string
  value: string
  color?: string
}) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-slate-500">{label}</span>
      <span className={`font-bold ${color}`}>{value}</span>
    </div>
  )
}

export function WithdrawFundsView() {
  const [amount, setAmount] = useState('2500.00')

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Withdraw Funds</h1>
        <p className="text-sm text-slate-500">Transfer your earnings instantly.</p>
      </header>

      <Card>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold uppercase text-slate-400">
              Amount to Withdraw
            </label>
            <div className="relative mt-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-slate-400">
                $
              </span>
              <input
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-10 pr-4 text-2xl font-black outline-none focus:ring-2 focus:ring-[#2E3192]"
                aria-label="Amount to withdraw"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">
                USD
              </span>
            </div>
            <div className="mt-2 flex justify-between text-xs">
              <span className="text-slate-500">Available: $12,450.00</span>
              <button type="button" className="font-bold text-[#2E3192]">
                Withdraw Max
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-slate-950 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400">
                <i className="material-icons text-slate-900">currency_exchange</i>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-400">You Send</p>
                <p className="text-lg font-bold">${amount}</p>
              </div>
            </div>
            <i className="material-icons text-slate-700">arrow_forward</i>
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase text-slate-400">They Receive</p>
              <p className="text-lg font-bold text-indigo-400">121,250.00 EGP</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        <p className="text-sm font-bold text-slate-900">Select Withdrawal Method</p>
        <MethodItem icon="account_balance" label="Bank Transfer" subtext="CIB Egypt •••• 8821" active />
        <MethodItem icon="account_balance_wallet" label="Wise Wallet" subtext="alex@globalwork.io" />
        <Button variant="outline" className="w-full border-2 border-dashed py-4">
          <i className="material-icons">add_circle</i>
          Add New Method
        </Button>
      </div>

      <Card title="Withdrawal Summary">
        <div className="space-y-3">
          <SummaryRow label="Transfer Amount" value={`$${amount}`} />
          <SummaryRow label="Conversion Rate" value="1 USD = 48.50 EGP" />
          <SummaryRow label="Network Fee" value="Free" color="text-emerald-600" />
          <hr className="border-slate-100" />
          <div className="flex items-end justify-between pt-2">
            <span className="font-medium text-slate-500">Total to Receive</span>
            <div className="text-right">
              <p className="text-2xl font-black text-[#2E3192]">121,250.00</p>
              <p className="text-sm font-bold text-[#2E3192]">EGP</p>
            </div>
          </div>
        </div>
      </Card>

      <Button size="lg" className="w-full py-5 text-lg shadow-xl shadow-indigo-100">
        Confirm Withdrawal <i className="material-icons">chevron_right</i>
      </Button>
    </div>
  )
}
