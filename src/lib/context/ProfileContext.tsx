import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { supabase } from '../supabase/client'
import { getMyProfile, type Profile } from '../services/auth'

type ProfileCtx = {
  profile: Profile | null
  loading: boolean
  refetch: () => Promise<void>
}

const ProfileContext = createContext<ProfileCtx>({ profile: null, loading: true, refetch: async () => {} })

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  const refetch = useCallback(async () => {
    try {
      const data = await getMyProfile()
      setProfile(data)
    } catch {
      setProfile(null)
    } finally {
      setLoading(false)
    }
  }, [])

  // Initial load
  useEffect(() => { refetch() }, [refetch])

  // Re-fetch profile whenever the Supabase auth session changes (login / logout / token refresh)
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        refetch()
      } else if (event === 'SIGNED_OUT') {
        setProfile(null)
        setLoading(false)
      }
    })
    return () => subscription.unsubscribe()
  }, [refetch])

  return (
    <ProfileContext.Provider value={{ profile, loading, refetch }}>
      {children}
    </ProfileContext.Provider>
  )
}

/** Returns `{ profile, loading, refetch }` from the nearest ProfileProvider. */
export function useProfile() {
  return useContext(ProfileContext)
}

/** Derive two-letter initials from a full name. */
export function getInitials(name: string | null | undefined): string {
  if (!name?.trim()) return '?'
  return name
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}
