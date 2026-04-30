import { supabase } from '../supabase/client'
import { edgeCall } from '../edge'

// ─── READ (direct Supabase, RLS enforced) ────────────────────────────────────

/** Returns all accounts visible to the current user, joined with their live balances. */
export async function getMyBalances() {
  const { data, error } = await supabase
    .from('account_balances')
    .select('account_id, type, owner_user_id, contract_id, currency, balance_minor')
  if (error) throw error
  return data ?? []
}

/** Escrow balance for a specific contract. */
export async function getContractEscrowBalance(contractId: string, currency: string) {
  const { data } = await supabase
    .from('account_balances')
    .select('balance_minor')
    .eq('type', 'contract_escrow')
    .eq('contract_id', contractId)
    .eq('currency', currency)
    .maybeSingle()
  return data?.balance_minor ?? 0
}

/** Worker's spendable wallet balance for a currency. */
export async function getWalletBalance(currency: string) {
  // maybeSingle() returns null (not 406) when no wallet account exists yet
  const { data } = await supabase
    .from('account_balances')
    .select('balance_minor')
    .eq('type', 'worker_wallet')
    .eq('currency', currency)
    .is('contract_id', null)
    .maybeSingle()
  return data?.balance_minor ?? 0
}

/** All payments for a contract. */
export async function getContractPayments(contractId: string) {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('contract_id', contractId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

/** All ledger transactions the current user can see. */
export async function getMyTransactions() {
  const { data, error } = await supabase
    .from('ledger_transactions')
    .select('*, ledger_entries(id, account_id, direction, amount_minor, currency)')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

// ─── EDGE FUNCTION CALLS (money moves) ───────────────────────────────────────

export async function fundEscrow(params: {
  contractId: string
  amountMinor: number
  currency: string
}) {
  return edgeCall<{
    ledger_tx_id: string
    escrow_account_id: string
    new_escrow_balance_minor: number
  }>('fund_escrow', {
    contract_id: params.contractId,
    amount_minor: params.amountMinor,
    currency: params.currency,
  })
}

export async function releasePayment(params: {
  contractId: string
  amountMinor: number
  milestoneId?: string
}) {
  return edgeCall<{
    payment_id: string
    ledger_tx_id: string
    worker_amount_minor: number
    fee_minor: number
    new_escrow_balance_minor: number
    new_worker_wallet_minor: number
  }>('release_payment', {
    contract_id: params.contractId,
    amount_minor: params.amountMinor,
    milestone_id: params.milestoneId,
  })
}
