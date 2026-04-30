import { supabase } from '../supabase/client'
import { edgeCall } from '../edge'
import type { Tables, Enums } from '../supabase/types'

export type PayoutMethod = Tables<'payout_methods'>
export type Payout = Tables<'payouts'>
export type PayoutMethodKind = Enums<'payout_method_kind'>

// ─── READ ─────────────────────────────────────────────────────────────────────

export async function getMyPayoutMethods(): Promise<PayoutMethod[]> {
  const { data, error } = await supabase
    .from('payout_methods')
    .select('*')
    .order('is_default', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getMyPayouts(): Promise<Payout[]> {
  const { data, error } = await supabase
    .from('payouts')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

/** Latest FX rate for a currency pair. */
export async function getLatestFxRate(base: string, quote: string) {
  if (base === quote) return { rate_numer: 1, rate_denom: 1, rate: 1 }
  const { data } = await supabase
    .from('fx_rates')
    .select('rate_numer, rate_denom, fetched_at')
    .eq('base', base)
    .eq('quote', quote)
    .order('fetched_at', { ascending: false })
    .limit(1)
    .single()
  if (!data) return null
  return { ...data, rate: data.rate_numer / data.rate_denom }
}

/** All supported currencies. */
export async function getCurrencies() {
  const { data } = await supabase.from('currencies').select('*')
  return data ?? []
}

// ─── EDGE FUNCTION CALLS ───────────────────────────────────────────────────────

export async function addPayoutMethod(params: {
  kind: PayoutMethodKind
  label: string
  lastFour?: string
  bankName?: string
  accountCurrency: string
  routingOrIban?: string
  setDefault?: boolean
}) {
  return edgeCall<{ payout_method_id: string; kind: string; label: string; is_default: boolean }>(
    'add_payout_method',
    {
      kind: params.kind,
      label: params.label,
      last_four: params.lastFour,
      bank_name: params.bankName,
      account_currency: params.accountCurrency,
      routing_or_iban: params.routingOrIban,
      set_default: params.setDefault,
    },
  )
}

export async function requestWithdrawal(params: {
  amountMinor: number
  sourceCurrency: string
  targetCurrency?: string
  payoutMethodId: string
}) {
  return edgeCall<{
    payout_id: string
    hold_tx_id: string
    status: string
    amount_minor: number
    source_currency: string
    target_currency: string
    new_wallet_balance_minor: number
  }>('request_withdrawal', {
    amount_minor: params.amountMinor,
    source_currency: params.sourceCurrency,
    target_currency: params.targetCurrency ?? params.sourceCurrency,
    payout_method_id: params.payoutMethodId,
  })
}

export async function simulateWithdrawalSettle(payoutId: string) {
  return edgeCall<{ payout_id: string; status: string; settle_tx_id: string }>(
    'simulate_withdrawal_settle',
    { payout_id: payoutId },
  )
}
