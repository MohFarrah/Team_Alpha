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
/** Worker's spendable wallet balance for a currency. */
/** Worker's spendable wallet balance for a currency. */
export async function getWalletBalance(currency: string) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      console.log('No user logged in');
      return 0;
    }

    // الحصول على account_id للمحفظة
    const { data: walletAccount, error: accountError } = await supabase
      .from('accounts')
      .select('id')
      .eq('type', 'worker_wallet')
      .eq('owner_user_id', user.id)
      .maybeSingle();

    if (accountError) {
      console.error('Error fetching wallet account:', accountError);
      return 0;
    }

    if (!walletAccount) {
      console.log('No wallet account found for user:', user.id);
      return 0;
    }

    // حساب الرصيد مباشرة من ledger_entries
    const { data: entries, error: entriesError } = await supabase
      .from('ledger_entries')
      .select('amount_minor, direction')
      .eq('account_id', walletAccount.id);

    if (entriesError) {
      console.error('Error fetching ledger entries:', entriesError);
      return 0;
    }

    let balance = 0;
    if (entries && entries.length > 0) {
      for (const entry of entries) {
        if (entry.direction === 'C') {
          balance += entry.amount_minor;
        } else if (entry.direction === 'D') {
          balance -= entry.amount_minor;
        }
      }
    }

    console.log('💰 Wallet balance calculated:', balance, 'minor units = $', balance / 100);
    return balance;
  } catch (error) {
    console.error('getWalletBalance error:', error);
    return 0;
  }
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
