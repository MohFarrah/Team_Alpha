import { supabase } from './supabase/client'

const FUNCTIONS_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1`

export class EdgeError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message)
    this.name = 'EdgeError'
  }
}

/**
 * Call a Supabase Edge Function.
 * Automatically injects the user's JWT and generates an Idempotency-Key
 * for state-changing operations.
 */
export async function edgeCall<T = unknown>(
  functionName: string,
  payload: Record<string, unknown>,
  idempotencyKey?: string,
): Promise<T> {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) throw new EdgeError(401, 'Not authenticated')

  const key = idempotencyKey ?? crypto.randomUUID()

  const res = await fetch(`${FUNCTIONS_URL}/${functionName}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${session.access_token}`,
      'Idempotency-Key': key,
    },
    body: JSON.stringify({ ...payload, idempotency_key: key }),
  })

  if (!res.ok) {
    let message = `Edge Function ${functionName} failed: ${res.status}`
    try {
      const body = await res.json()
      message = body.error ?? message
    } catch { /* ignore */ }
    throw new EdgeError(res.status, message)
  }

  return res.json() as Promise<T>
}
