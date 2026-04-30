import { supabase } from '../supabase/client'
import type { Tables } from '../supabase/types'

export type VerificationStatus = Tables<'verification_status'>

export async function getMyVerificationStatus(): Promise<VerificationStatus | null> {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const { data } = await supabase
    .from('verification_status')
    .select('*')
    .eq('user_id', user.id)
    .single()
  return data
}

/** Get a counterparty profile (worker or employer tied to a shared contract). */
export async function getCounterpartyProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, display_name, email, role, country, timezone, avatar_url, bio')
    .eq('id', userId)
    .single()
  if (error) throw error
  return data
}

/** List workers linked to employer's contracts. */
export async function getMyWorkers() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []
  const { data } = await supabase
    .from('contracts')
    .select('worker_id, profiles!contracts_worker_id_fkey(id, full_name, display_name, email, avatar_url), status, job_role')
    .eq('employer_id', user.id)
    .not('worker_id', 'is', null)
  return data ?? []
}

/** Remove a worker (disconnect from all contracts) - لا يحذف المستخدم، فقط يفصل علاقته بالعقود */
export async function removeWorker(workerId: string) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // فصل العامل عن جميع العقود (جعل worker_id = null)
  const { error: updateError } = await supabase
    .from('contracts')
    .update({ worker_id: null })
    .eq('worker_id', workerId)
    .eq('employer_id', user.id)  // التأكد من أن المستخدم الحالي هو صاحب العقد

  if (updateError) throw updateError

  return { success: true }
}