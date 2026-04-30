import { useState, useEffect, useMemo } from 'react'
import { Button, Card } from '../../components/ui/UIAtoms'
import { getWalletBalance } from '../../lib/services/escrow'
import {
  getMyPayoutMethods,
  getLatestFxRate,
  requestWithdrawal,
  simulateWithdrawalSettle,
  type PayoutMethod,
} from '../../lib/services/withdrawals'

function MethodItem({ icon, label, subtext, active, onClick }: {
  icon: string; label: string; subtext: string; active?: boolean; onClick: () => void
}) {
  return (
    <div onClick={onClick}
      className={`flex cursor-pointer items-center justify-between rounded-xl border-2 p-3 sm:p-4 transition-all duration-200 ${
        active ? 'border-primary bg-primary-fixed/50 dark:bg-primary-container/10 scale-[1.01]' : 'border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700'
      }`}>
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${active ? 'bg-primary text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
          <i className="material-icons text-xl">{icon}</i>
        </div>
        <div>
          <p className="font-bold text-sm text-slate-900 dark:text-white">{label}</p>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">{subtext}</p>
        </div>
      </div>
      <div className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${active ? 'border-primary bg-primary' : 'border-slate-200 dark:border-slate-700'}`}>
        {active && <i className="material-icons text-white text-[10px]">check</i>}
      </div>
    </div>
  )
}

function SummaryRow({ label, value, color = 'text-slate-900 dark:text-white' }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex justify-between text-xs sm:text-sm py-1">
      <span className="text-slate-500 dark:text-slate-400 font-medium">{label}</span>
      <span className={`font-bold ${color}`}>{value}</span>
    </div>
  )
}

const KIND_ICONS: Record<string, string> = {
  bank: 'account_balance', wise: 'send_money', paypal: 'payment',
  crypto: 'currency_bitcoin', card: 'credit_card', mobile: 'smartphone', cash: 'money',
}

export function WithdrawFundsView() {
  const [balanceMinor, setBalanceMinor] = useState(0)
  const [walletCurrency, setWalletCurrency] = useState('USD')
  const [fxRate, setFxRate] = useState<number | null>(null)
  const [quoteCurrency, setQuoteCurrency] = useState('EGP')
  const [methods, setMethods] = useState<PayoutMethod[]>([])
  const [selectedMethodId, setSelectedMethodId] = useState<string | null>(null)
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successPayout, setSuccessPayout] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const [bal, methodList, fx] = await Promise.all([
          getWalletBalance('USD'),
          getMyPayoutMethods(),
          getLatestFxRate('USD', 'EGP'),
        ])
        setBalanceMinor(bal)
        setMethods(methodList)
        if (methodList[0]) setSelectedMethodId(methodList[0].id)
        if (fx) setFxRate(fx.rate)
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const amountMinor = useMemo(() => {
    const v = parseFloat(amount)
    return isNaN(v) ? 0 : Math.round(v * 100)
  }, [amount])

  const convertedAmount = useMemo(() => {
    if (!fxRate || !amountMinor) return 0
    return (amountMinor * fxRate) / 100
  }, [fxRate, amountMinor])

  const canSubmit = amountMinor > 0 && amountMinor <= balanceMinor && !!selectedMethodId

  const handleWithdraw = async () => {
    if (!canSubmit || !selectedMethodId) return
    setSubmitting(true)
    setError(null)
    try {
      const payout = await requestWithdrawal({
        amountMinor,
        sourceCurrency: walletCurrency,
        targetCurrency: quoteCurrency,
        payoutMethodId: selectedMethodId,
      })
      setSuccessPayout(payout.payout_id)
      setBalanceMinor(payout.new_wallet_balance_minor)
      setAmount('')
      // For hackathon demo: auto-settle after 2s
      setTimeout(async () => {
        try { await simulateWithdrawalSettle(payout.payout_id) } catch { /* ignore */ }
      }, 2000)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Withdrawal failed')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center min-h-64"><p className="text-sm font-bold text-slate-400 animate-pulse">Loading wallet...</p></div>
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-in fade-in duration-500">
      {/* Balance Card */}
      <Card className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white border-0">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Available Balance</p>
        <p className="text-4xl font-black tracking-tight">{walletCurrency} {(balanceMinor / 100).toFixed(2)}</p>
        {fxRate && (
          <p className="text-xs text-slate-400 font-medium mt-2">
            ≈ {quoteCurrency} {((balanceMinor / 100) * fxRate).toFixed(2)}
            <span className="ml-1 text-slate-500">(1 {walletCurrency} = {fxRate.toFixed(2)} {quoteCurrency})</span>
          </p>
        )}
      </Card>

      {error && (
        <div className="rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 p-3">
          <p className="text-xs font-bold text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {successPayout && (
        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-4 text-center">
          <span className="material-symbols-outlined text-emerald-500 text-3xl block mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          <p className="text-sm font-black text-emerald-700 dark:text-emerald-300">Withdrawal requested!</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Payout ID: {successPayout.slice(0, 8)}... (auto-settling in 2s)</p>
        </div>
      )}

      {/* Amount */}
      <Card className="p-5 space-y-4">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Withdrawal Amount</p>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-400 text-sm">{walletCurrency}</span>
            <input type="number" min="0.01" step="0.01" value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 pl-14 pr-4 py-4 text-2xl font-black text-slate-900 dark:text-white focus:border-primary outline-none transition-all" />
          </div>
          <div className="flex justify-between mt-2 px-1">
            <span className="text-[10px] font-bold text-slate-400">
              {quoteCurrency} {convertedAmount.toFixed(2)} at current FX
            </span>
            <button onClick={() => setAmount((balanceMinor / 100).toFixed(2))}
              className="text-[10px] font-black text-primary-container hover:text-primary transition-colors uppercase">
              MAX
            </button>
          </div>
        </div>

        {amountMinor > balanceMinor && (
          <p className="text-xs font-bold text-red-500 dark:text-red-400">Amount exceeds available balance</p>
        )}
      </Card>

      {/* Payout Methods */}
      <Card className="p-5">
        <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Payout Method</p>
        {methods.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-sm text-slate-400 font-medium mb-2">No payout methods added yet.</p>
            <p className="text-xs text-slate-400">Go to Profile to add a bank account or payment method.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {methods.map((m) => (
              <MethodItem
                key={m.id}
                icon={KIND_ICONS[m.kind] ?? 'payment'}
                label={m.label}
                subtext={m.bank_name ? `${m.bank_name}${m.last_four ? ` ···${m.last_four}` : ''}` : m.account_currency}
                active={selectedMethodId === m.id}
                onClick={() => setSelectedMethodId(m.id)}
              />
            ))}
          </div>
        )}
      </Card>

      {/* Summary */}
      {amountMinor > 0 && (
        <Card className="p-5 space-y-2">
          <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Summary</p>
          <SummaryRow label="Withdrawal Amount" value={`${walletCurrency} ${(amountMinor / 100).toFixed(2)}`} />
          <SummaryRow label="Platform Fee" value="0%" color="text-emerald-600 dark:text-emerald-400" />
          {fxRate && quoteCurrency !== walletCurrency && (
            <SummaryRow label={`You Receive (${quoteCurrency})`} value={`${quoteCurrency} ${convertedAmount.toFixed(2)}`} color="text-primary dark:text-primary-fixed-dim" />
          )}
          <SummaryRow label="New Balance" value={`${walletCurrency} ${((balanceMinor - amountMinor) / 100).toFixed(2)}`} />
        </Card>
      )}

      <Button variant="primary" size="lg" className="w-full font-black" onClick={handleWithdraw}
        disabled={!canSubmit || submitting}>
        {submitting ? 'Processing...' : 'Confirm Withdrawal'}
      </Button>
    </div>
  )
}
