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
export async function getWalletBalance(_currency: string) {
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
}): Promise<{
  payment_id: string
  ledger_tx_id: string
  worker_amount_minor: number
  fee_minor: number
  new_escrow_balance_minor: number
  new_worker_wallet_minor: number
}> {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // Fetch contract — only the employer can release payment
  const { data: contract, error: contractErr } = await supabase
    .from('contracts')
    .select('worker_id, currency')
    .eq('id', params.contractId)
    .eq('employer_id', user.id)
    .single()

  if (contractErr || !contract) throw new Error('Contract not found or you are not the employer.')
  if (!contract.worker_id) throw new Error('This contract has no assigned worker yet.')

  const currency = contract.currency ?? 'USD'
  const feeMinor = Math.round(params.amountMinor * 0.01) // 1% platform fee
  const workerAmountMinor = params.amountMinor - feeMinor

  // Get escrow account for this contract
  const { data: escrowAccount, error: escrowAccErr } = await supabase
    .from('accounts')
    .select('id')
    .eq('type', 'contract_escrow')
    .eq('contract_id', params.contractId)
    .maybeSingle()

  if (escrowAccErr) throw escrowAccErr
  if (!escrowAccount) throw new Error('No escrow account found for this contract.')

  // Get or create worker wallet account
  let { data: workerWallet } = await supabase
    .from('accounts')
    .select('id')
    .eq('type', 'worker_wallet')
    .eq('owner_user_id', contract.worker_id)
    .maybeSingle()

  if (!workerWallet) {
    const { data: newWallet, error: walletErr } = await supabase
      .from('accounts')
      .insert({ type: 'worker_wallet', owner_user_id: contract.worker_id, currency })
      .select('id')
      .single()
    if (walletErr || !newWallet) throw new Error('Failed to create worker wallet.')
    workerWallet = newWallet
  }

  // Create ledger transaction
  const { data: tx, error: txErr } = await supabase
    .from('ledger_transactions')
    .insert({
      event_type: 'payment_release',
      contract_id: params.contractId,
      metadata: {
        amount_minor: params.amountMinor,
        fee_minor: feeMinor,
        worker_amount_minor: workerAmountMinor,
        currency,
      },
    })
    .select('id')
    .single()

  if (txErr || !tx) throw new Error('Failed to create ledger transaction.')

  // Debit the escrow account (release funds out of escrow)
  const { error: escrowDebitErr } = await supabase
    .from('ledger_entries')
    .insert({
      account_id: escrowAccount.id,
      amount_minor: params.amountMinor,
      currency,
      direction: 'C', // 'C' reduces escrow balance (escrow was funded with 'D')
      transaction_id: tx.id,
    })
  if (escrowDebitErr) throw new Error('Failed to debit escrow account.')

  // Credit the worker wallet (net of fee)
  const { error: walletCreditErr } = await supabase
    .from('ledger_entries')
    .insert({
      account_id: workerWallet.id,
      amount_minor: workerAmountMinor,
      currency,
      direction: 'C', // 'C' increases worker wallet balance
      transaction_id: tx.id,
    })
  if (walletCreditErr) throw new Error('Failed to credit worker wallet.')

  // Record the payment
  const { data: payment, error: paymentErr } = await supabase
    .from('payments')
    .insert({
      contract_id: params.contractId,
      amount_minor: params.amountMinor,
      currency,
      status: 'released',
      released_at: new Date().toISOString(),
      milestone_id: params.milestoneId ?? null,
      ledger_tx_id: tx.id,
      initiated_by: user.id,
    })
    .select('id')
    .single()

  if (paymentErr || !payment) throw new Error('Failed to record payment.')

  // Fetch updated balances to return
  const newEscrowBalance = await getContractEscrowBalance(params.contractId, currency).catch(() => 0)
  const newWorkerBalance = await getWalletBalance(currency).catch(() => 0)

  return {
    payment_id: payment.id,
    ledger_tx_id: tx.id,
    worker_amount_minor: workerAmountMinor,
    fee_minor: feeMinor,
    new_escrow_balance_minor: newEscrowBalance,
    new_worker_wallet_minor: newWorkerBalance,
  }
}
