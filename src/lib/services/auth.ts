import { supabase } from '../supabase/client'
import type { Tables } from '../supabase/types'

export type Profile = Tables<'profiles'>
export type UserRole = 'employer' | 'worker' | 'admin'

export async function signUp(params: {
  email: string
  password: string
  fullName: string
  role: UserRole
}) {
  const { data, error } = await supabase.auth.signUp({
    email: params.email,
    password: params.password,
    options: {
      data: {
        full_name: params.fullName,
        role: params.role,
      },
    },
  })
  if (error) throw error
  return data
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signOut() {
  await supabase.auth.signOut()
}

export async function getSession() {
  const { data: { session } } = await supabase.auth.getSession()
  return session
}

export async function getMyProfile(): Promise<Profile | null> {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
  return data
}

export async function updateProfile(updates: Partial<Pick<Profile,
  'full_name' | 'display_name' | 'bio' | 'country' | 'timezone' | 'avatar_url'
>>) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')
  const { data, error } = await supabase.from('profiles').update(updates).eq('id', user.id).select().single()
  if (error) throw error
  return data
}
