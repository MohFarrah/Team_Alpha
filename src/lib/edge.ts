import { supabase } from './supabase/client'

const FUNCTIONS_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1`

// تعديل كلاس الخطأ ليتوافق مع 'erasableSyntaxOnly'
export class EdgeError extends Error {
  readonly status: number; // تعريف المتغير خارج الـ constructor

  constructor(status: number, message: string) {
    super(message)
    this.name = 'EdgeError'
    this.status = status // التعيين اليدوي بدلاً من استخدام public في الـ constructor
  }
}

/**
 * Call a Supabase Edge Function.
 * Note: Idempotency-Key is passed in body to avoid CORS preflight issues.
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
      // السطر معطل لتجنب CORS Error كما في الفحص السابق
      // 'Idempotency-Key': key, 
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