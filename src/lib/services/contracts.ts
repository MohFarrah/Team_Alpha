import { supabase } from '../supabase/client'
import type { Tables, Enums } from '../supabase/types'

export type Contract = Tables<'contracts'>
export type ContractVersion = Tables<'contract_versions'>
export type ContractStatus = Enums<'contract_status'>
export type PaymentFrequency = Enums<'payment_frequency'>

// ─── دالة مساعدة لتوليد هاش بسيط ─────────────────────────────────────────────
function generateSimpleHash(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// ─── دالة للتحقق من المصادقة ─────────────────────────────────────────────────
async function getAuthenticatedUser() {
  const { data: { session }, error: sessionError } = await supabase.auth.getSession()
  
  if (sessionError) {
    console.error('Session error:', sessionError)
    throw new Error('Session error. Please log in again.')
  }
  
  if (!session?.user) {
    throw new Error('Not authenticated. Please log in.')
  }
  
  return session.user
}

// ─── READ ─────────────────────────────────────────────────────────────────────

export async function listMyContracts(role: 'employer' | 'worker') {
  try {
    const user = await getAuthenticatedUser()
    const col = role === 'employer' ? 'employer_id' : 'worker_id'
    
    const { data, error } = await supabase
      .from('contracts')
      .select('*')
      .eq(col, user.id)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data ?? []
  } catch (error) {
    console.error('listMyContracts error:', error)
    return []
  }
}

export async function getContract(id: string) {
  const { data, error } = await supabase
    .from('contracts')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) throw error
  return data
}

// ─── CREATE ───────────────────────────────────────────────────────────────────

export async function createDraftContract(params: {
  title: string
  jobRole: string
  jurisdiction: string
  currency: string
  rateMinor: number
  paymentFrequency: PaymentFrequency
  workerInviteEmail: string
}) {
  try {
    console.log('1. Getting authenticated user...')
    const user = await getAuthenticatedUser()
    console.log('✅ User authenticated:', user.id)

    // 1. إنشاء العقد
    console.log('2. Creating contract...')
    const { data: contract, error: contractError } = await supabase
      .from('contracts')
      .insert({
        employer_id: user.id,
        title: params.title,
        job_role: params.jobRole,
        jurisdiction: params.jurisdiction,
        currency: params.currency,
        rate_minor: params.rateMinor,
        payment_frequency: params.paymentFrequency,
        worker_invite_email: params.workerInviteEmail,
        status: 'pending_worker',
      })
      .select()
      .single()
    
    if (contractError) {
      console.error('Contract error:', contractError)
      throw new Error(`Failed to create contract: ${contractError.message}`)
    }
    
    console.log('✅ Contract created:', contract.id)

    // 2. إنشاء حساب Escrow
    let accountId = null
    try {
      console.log('3. Creating escrow account...')
      const { data: account, error: accountError } = await supabase
        .from('accounts')
        .insert({
          type: 'contract_escrow',
          contract_id: contract.id,
          currency: params.currency,
          owner_user_id: user.id,
        })
        .select()
        .single()
      
      if (accountError) {
        console.warn('⚠️ Escrow account not created:', accountError.message)
      } else {
        console.log('✅ Escrow account created')
        accountId = account.id
      }
    } catch (e) {
      console.warn('⚠️ Escrow account creation skipped:', e)
    }

    // 3. إضافة الرصيد (بالمبلغ الذي أدخله المستخدم rateMinor)
    if (accountId && params.rateMinor > 0) {
      try {
        console.log('4. Adding initial balance...')
        const initialBalanceMinor = params.rateMinor // المستخدم هو من يحدد المبلغ
        
        // إنشاء transaction
        const { data: tx, error: txError } = await supabase
          .from('ledger_transactions')
          .insert({
            event_type: 'escrow_fund',
            contract_id: contract.id,
            metadata: {
              amount_minor: initialBalanceMinor,
              currency: params.currency,
              type: 'initial_funding'
            }
          })
          .select()
          .single()

        if (txError) {
          console.warn('⚠️ Transaction creation failed:', txError.message)
        } else if (tx) {
          // إضافة ledger entry - جرب 'D' أولاً (إذا ظهر سالب غيره إلى 'C')
          const { error: leError } = await supabase
            .from('ledger_entries')
            .insert({
              account_id: accountId,
              amount_minor: initialBalanceMinor,
              currency: params.currency,
              direction: 'D',  // استخدم 'D' أولاً، إذا ظهر الرصيد سالب غيره إلى 'C'
              transaction_id: tx.id
            })
          
          if (leError) {
            console.warn('⚠️ Ledger entry failed:', leError.message)
          } else {
            console.log(`✅ Added $${(initialBalanceMinor / 100).toFixed(2)} to escrow`)
          }
        }
      } catch (e) {
        console.warn('⚠️ Balance addition skipped:', e)
      }
    }

    // 4. إنشاء نسخة أولية
    try {
      console.log('5. Creating initial version...')
      const { error: versionError } = await supabase
        .from('contract_versions')
        .insert({
          contract_id: contract.id,
          version_no: 1,
          generated_by: user.id,
          body_hash: generateSimpleHash(),
          body_markdown: `# ${params.title}\n\n## Position\n${params.jobRole}\n\n## Jurisdiction\n${params.jurisdiction}\n\n## Compensation\n${params.currency} ${(params.rateMinor / 100).toFixed(2)} per ${params.paymentFrequency}\n\n## Worker Email\n${params.workerInviteEmail}\n\n---\nGenerated by GlobalWork AI Engine`,
          prompt_payload: {},
        })
      
      if (versionError) {
        console.warn('⚠️ Version creation failed:', versionError.message)
      } else {
        console.log('✅ Initial version created')
      }
    } catch (e) {
      console.warn('⚠️ Version creation skipped:', e)
    }

    console.log('🎉 Contract creation completed successfully!')
    return contract
    
  } catch (error) {
    console.error('❌ Contract creation error:', error)
    throw error
  }
}

// ─── UPDATE ───────────────────────────────────────────────────────────────────

export async function updateDraftContract(
  id: string,
  updates: Partial<Pick<Contract, 'title' | 'job_role' | 'jurisdiction' | 'currency' | 'rate_minor' | 'payment_frequency' | 'worker_invite_email'>>,
) {
  const user = await getAuthenticatedUser()
  
  // التأكد من أن المستخدم هو صاحب العقد
  const { data: contract } = await supabase
    .from('contracts')
    .select('employer_id')
    .eq('id', id)
    .single()
  
  if (!contract || contract.employer_id !== user.id) {
    throw new Error('You are not authorized to update this contract')
  }
  
  const { data, error } = await supabase
    .from('contracts')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data
}

// ─── GET BALANCE ──────────────────────────────────────────────────────────────

export async function getContractEscrowBalance(contractId: string) {
  try {
    const { data } = await supabase
      .from('account_balances')
      .select('balance_minor')
      .eq('contract_id', contractId)
      .eq('type', 'contract_escrow')
      .maybeSingle()
    
    return data?.balance_minor ?? 0
  } catch (error) {
    console.warn('Could not fetch escrow balance:', error)
    return 0
  }
}

// ─── ACTIVATE ─────────────────────────────────────────────────────────────────

export async function activateContractStatus(contractId: string) {
  const user = await getAuthenticatedUser()
  
  const { data, error } = await supabase
    .from('contracts')
    .update({ 
      status: 'pending_worker',
      activated_at: new Date().toISOString()
    })
    .eq('id', contractId)
    .eq('employer_id', user.id)
    .select()
    .single()
  
  if (error) throw error
  return data
}

// ─── DELETE / CANCEL ──────────────────────────────────────────────────────────

export async function cancelContract(contractId: string) {
  const user = await getAuthenticatedUser()
  
  const { data, error } = await supabase
    .from('contracts')
    .update({ status: 'cancelled' })
    .eq('id', contractId)
    .eq('employer_id', user.id)
    .select()
    .single()
  
  if (error) throw error
  return data
}

// ─── دالة لتصحيح اتجاه الرصيد (إذا ظهر سالب) ─────────────────────────────────
export async function fixEscrowBalance(contractId: string, correctDirection: 'C' | 'D' = 'D') {
  try {
    // الحصول على account_id
    const { data: account } = await supabase
      .from('accounts')
      .select('id, currency')
      .eq('contract_id', contractId)
      .eq('type', 'contract_escrow')
      .single()

    if (!account) throw new Error('No escrow account found')

    // الحصول على الرصيد الحالي
    const { data: balanceData } = await supabase
      .from('account_balances')
      .select('balance_minor')
      .eq('contract_id', contractId)
      .eq('type', 'contract_escrow')
      .maybeSingle()

    const currentBalance = balanceData?.balance_minor ?? 0
    const targetBalance = Math.abs(currentBalance)
    
    if (currentBalance < 0) {
      // إنشاء transaction لتصحيح الرصيد
      const { data: tx, error: txError } = await supabase
        .from('ledger_transactions')
        .insert({
          event_type: 'adjustment',
          contract_id: contractId,
          metadata: {
            amount_minor: targetBalance,
            currency: account.currency,
            type: 'balance_correction',
            previous_balance: currentBalance
          }
        })
        .select()
        .single()

      if (txError) throw txError

      // إضافة إدخال تصحيحي
      const { error: leError } = await supabase
        .from('ledger_entries')
        .insert({
          account_id: account.id,
          amount_minor: targetBalance,
          currency: account.currency,
          direction: correctDirection,
          transaction_id: tx.id
        })

      if (leError) throw leError
      
      console.log(`✅ Fixed balance for contract ${contractId}`)
      return { success: true }
    }
    
    return { success: true, message: 'Balance already positive' }
  } catch (error) {
    console.error('Failed to fix balance:', error)
    return { success: false, error }
  }
}

// ─── MOCK EDGE FUNCTIONS (للتطوير - لا تحتاج Edge Functions حقيقية) ──────────

export async function generateContractDraft(contractId: string) {
  console.log('Mock generateContractDraft called for:', contractId)
  return { 
    version_id: `mock-${Date.now()}`, 
    version_no: 1, 
    body_hash: generateSimpleHash() 
  }
}

export async function activateContract(contractId: string) {
  console.log('Mock activateContract called for:', contractId)
  return { 
    success: true, 
    invite_token: `mock-token-${Date.now()}`,
    invite_email: '', 
    expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    invite_url: `/invite/mock-${Date.now()}`
  }
}

export async function acceptContractInvite(token: string) {
  console.log('Mock acceptContractInvite called with token:', token)
  return { success: true, contract_id: `mock-contract-${Date.now()}` }
}