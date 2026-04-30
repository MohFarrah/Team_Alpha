import { supabase } from '../supabase/client'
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

// ─── دالة مساعدة للحصول على أو إنشاء حساب المحفظة ─────────────────────────────

async function getOrCreateWalletAccount(userId: string) {
  // محاولة جلب الحساب الموجود
  const { data: existingAccount, error: fetchError } = await supabase
    .from('accounts')
    .select('id')
    .eq('type', 'worker_wallet')
    .eq('owner_user_id', userId)
    .maybeSingle()

  if (fetchError) {
    console.error('Error fetching wallet account:', fetchError)
    throw new Error('Failed to fetch wallet account')
  }

  if (existingAccount) {
    return existingAccount
  }

  // إنشاء حساب جديد إذا لم يكن موجوداً
  console.log('Wallet account not found, creating one for user:', userId)
  const { data: newAccount, error: createError } = await supabase
    .from('accounts')
    .insert({
      type: 'worker_wallet',
      currency: 'USD',
      owner_user_id: userId,
    })
    .select()
    .single()

  if (createError) {
    console.error('Failed to create wallet account:', createError)
    throw new Error('Failed to create wallet account')
  }

  console.log('✅ Created new wallet account:', newAccount.id)
  return newAccount
}

// ─── MOCK FUNCTIONS (بدون Edge Functions - للتجربة) ─────────────────────────

export async function addPayoutMethod(params: {
  kind: PayoutMethodKind
  label: string
  lastFour?: string
  bankName?: string
  accountCurrency: string
  routingOrIban?: string
  setDefault?: boolean
}) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data, error } = await supabase
    .from('payout_methods')
    .insert({
      kind: params.kind,
      label: params.label,
      last_four: params.lastFour,
      bank_name: params.bankName,
      account_currency: params.accountCurrency,
      is_default: params.setDefault ?? false,
      user_id: user.id,
    })
    .select()
    .single()
  
  if (error) throw error
  return {
    payout_method_id: data.id,
    kind: data.kind,
    label: data.label,
    is_default: data.is_default,
  }
}

export async function requestWithdrawal(params: {
  amountMinor: number
  sourceCurrency: string
  targetCurrency?: string
  payoutMethodId: string
}) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // 1. الحصول على أو إنشاء حساب المحفظة
  const walletAccount = await getOrCreateWalletAccount(user.id)
  console.log('💰 Wallet account ID:', walletAccount.id)

  // 2. حساب الرصيد الحالي
  const { data: entries } = await supabase
    .from('ledger_entries')
    .select('amount_minor, direction')
    .eq('account_id', walletAccount.id)

  let currentBalanceMinor = 0
  if (entries && entries.length > 0) {
    for (const entry of entries) {
      if (entry.direction === 'C') currentBalanceMinor += entry.amount_minor
      else if (entry.direction === 'D') currentBalanceMinor -= entry.amount_minor
    }
  }
  
  console.log('💰 Current balance USD:', (currentBalanceMinor / 100).toFixed(2))

  // 3. التحقق من كفاية الرصيد
  if (params.amountMinor > currentBalanceMinor) {
    throw new Error(`Insufficient balance. Available: ${(currentBalanceMinor / 100).toFixed(2)} ${params.sourceCurrency}`)
  }

  // 4. إنشاء طلب سحب في جدول payouts
  const { data: payout, error: payoutError } = await supabase
    .from('payouts')
    .insert({
      amount_minor: params.amountMinor,
      source_currency: params.sourceCurrency,
      target_currency: params.targetCurrency ?? params.sourceCurrency,
      payout_method_id: params.payoutMethodId,
      user_id: user.id,
      status: 'requested',  // ✅ القيمة الصحيحة
      created_at: new Date().toISOString(),
    })
    .select()
    .single()
  
  if (payoutError) throw new Error(`Failed to create payout: ${payoutError.message}`)
  console.log('✅ Payout created:', payout.id)

  // 5. إنشاء transaction للسحب
  const { data: tx, error: txError } = await supabase
    .from('ledger_transactions')
    .insert({
      event_type: 'withdrawal_hold',
      contract_id: null,
      metadata: { amount_minor: params.amountMinor, currency: params.sourceCurrency, payout_id: payout.id }
    })
    .select()
    .single()

  // 6. إضافة إدخال ledger (سحب من المحفظة)
  if (tx && !txError) {
    await supabase.from('ledger_entries').insert({
      account_id: walletAccount.id,
      amount_minor: params.amountMinor,
      currency: params.sourceCurrency,
      direction: 'D',
      transaction_id: tx.id
    })
  }

  // 7. تحديث الحالة إلى processing
  await supabase.from('payouts').update({ status: 'processing' }).eq('id', payout.id)

  const newBalanceMinor = currentBalanceMinor - params.amountMinor
  console.log('✅ New balance USD:', (newBalanceMinor / 100).toFixed(2))

  return {
    payout_id: payout.id,
    hold_tx_id: tx?.id ?? `mock-${Date.now()}`,
    status: 'processing',
    amount_minor: params.amountMinor,
    source_currency: params.sourceCurrency,
    target_currency: params.targetCurrency ?? params.sourceCurrency,
    new_wallet_balance_minor: newBalanceMinor,
  }
}

export async function simulateWithdrawalSettle(payoutId: string) {
  // تحديث حالة payout إلى settled
  const { data, error } = await supabase
    .from('payouts')
    .update({ status: 'settled', settled_at: new Date().toISOString() })
    .eq('id', payoutId)
    .select()
    .single()
  
  if (error) {
    console.error('Settle error:', error)
    throw error
  }
  
  console.log('✅ Payout settled:', payoutId)
  
  return {
    payout_id: data.id,
    status: data.status,
    settle_tx_id: `mock-settle-${Date.now()}`,
  }
}