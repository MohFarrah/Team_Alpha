import { supabase } from '../supabase/client'
import { edgeCall } from '../edge'
import type { Tables, Enums } from '../supabase/types'

export type Contract = Tables<'contracts'>
export type ContractVersion = Tables<'contract_versions'>
export type ContractStatus = Enums<'contract_status'>
export type PaymentFrequency = Enums<'payment_frequency'>

// ─── READ (direct Supabase, RLS enforced) ────────────────────────────────────

export async function listMyContracts(role: 'employer' | 'worker') {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const col = role === 'employer' ? 'employer_id' : 'worker_id'
  // Use an explicit FK hint to resolve the ambiguity between the two FK paths
  // between `contracts` and `contract_versions` (current_version_id vs contract_id).
  const { data, error } = await supabase
    .from('contracts')
    .select('*, contract_versions!contract_versions_contract_id_fkey(id, version_no, created_at, generated_by)')
    .eq(col, user.id)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function getContract(id: string) {
  const { data, error } = await supabase
    .from('contracts')
    .select('*, contract_versions(*)')
    .eq('id', id)
    .single()
  if (error) throw error
  return data
}

export async function getCurrentVersion(contractId: string): Promise<ContractVersion | null> {
  const { data: contract } = await supabase
    .from('contracts')
    .select('current_version_id')
    .eq('id', contractId)
    .single()
  if (!contract?.current_version_id) return null
  const { data } = await supabase
    .from('contract_versions')
    .select('*')
    .eq('id', contract.current_version_id)
    .single()
  return data
}

// ─── CREATE (direct Supabase, RLS allows employer draft insert) ───────────────

export async function createDraftContract(params: {
  title: string
  jobRole: string
  jurisdiction: string
  currency: string
  rateMinor: number
  paymentFrequency: PaymentFrequency
  workerInviteEmail: string
}) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data, error } = await supabase.from('contracts').insert({
    employer_id: user.id,
    title: params.title,
    job_role: params.jobRole,
    jurisdiction: params.jurisdiction,
    currency: params.currency,
    rate_minor: params.rateMinor,
    payment_frequency: params.paymentFrequency,
    worker_invite_email: params.workerInviteEmail,
    status: 'draft',
  }).select().single()
  if (error) throw error
  return data
}

export async function updateDraftContract(
  id: string,
  updates: Partial<Pick<Contract, 'title' | 'job_role' | 'jurisdiction' | 'currency' | 'rate_minor' | 'payment_frequency' | 'worker_invite_email'>>,
) {
  const { data, error } = await supabase.from('contracts').update(updates).eq('id', id).select().single()
  if (error) throw error
  return data
}

// ─── EDGE FUNCTION CALLS (sensitive state changes) ────────────────────────────

export async function generateContractDraft(contractId: string) {
  return edgeCall<{ version_id: string; version_no: number; body_hash: string }>(
    'generate_contract_draft',
    { contract_id: contractId },
  )
}

export async function activateContract(contractId: string) {
  return edgeCall<{
    success: boolean
    invite_token: string
    invite_email: string
    expires_at: string
    invite_url: string
  }>('activate_contract', { contract_id: contractId })
}

export async function acceptContractInvite(token: string) {
  return edgeCall<{ success: boolean; contract_id: string }>(
    'accept_contract_invite',
    { token },
  )
}

export async function cancelContract(contractId: string) {
  return edgeCall<{ success: boolean }>('cancel_contract', { contract_id: contractId })
}
