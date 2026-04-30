import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signUp } from '../../lib/services/auth'

export type AuthBasePath = '/desktop' | '/m'

type SignUpFormProps = {
  basePath: AuthBasePath
}

export function SignUpForm({ basePath }: SignUpFormProps) {
  const navigate = useNavigate()
  const [role, setRole] = useState<'employer' | 'worker'>('employer')
  const [showPassword, setShowPassword] = useState(false)
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!termsAccepted) return
    setLoading(true)
    setError(null)
    try {
      await signUp({ email, password, fullName, role })
      if (role === 'employer') {
        navigate(basePath === '/m' ? '/m/dashboard/employer' : '/desktop/dashboard/employer')
      } else {
        navigate(basePath === '/m' ? '/m/withdraw' : '/desktop/dashboard/worker')
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Sign up failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-10 shadow-2xl shadow-slate-200/50 dark:shadow-none transition-all duration-300">
      <div className="mb-8 text-center">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-fixed dark:bg-on-primary-fixed/30 text-primary dark:text-primary-fixed-dim mb-4">
          <span className="material-symbols-outlined text-3xl">person_add</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
          Create Account
        </h1>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed px-2">
          Join the professional network for global payroll and compliance.
        </p>
      </div>

      {/* Role Selection */}
      <div className="mb-8">
        <label className="text-[11px] font-black uppercase tracking-[0.15em] text-slate-400 dark:text-slate-500 mb-3 block ml-1">
          I am registering as:
        </label>
        <div className="grid grid-cols-2 gap-3">
          {(['employer', 'worker'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`group relative flex flex-col items-center gap-2 rounded-xl border-2 py-4 transition-all ${
                role === r
                  ? 'border-primary bg-primary-fixed/50 dark:bg-on-primary-fixed/20'
                  : 'border-slate-100 dark:border-slate-800 bg-transparent hover:border-slate-200 dark:hover:border-slate-700'
              }`}
            >
              <span className={`material-symbols-outlined text-2xl ${role === r ? 'text-primary dark:text-primary-fixed-dim' : 'text-slate-400'}`}>
                {r === 'employer' ? 'business' : 'person'}
              </span>
              <span className={`text-xs font-black uppercase tracking-wider ${role === r ? 'text-primary dark:text-primary-fixed-dim' : 'text-slate-400'}`}>
                {r === 'employer' ? 'Employer' : 'Worker'}
              </span>
              {role === r && (
                <span className="material-symbols-outlined absolute top-2 right-2 text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 ml-1" htmlFor={`su-name-${basePath}`}>
            Full Legal Name
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute top-1/2 left-4 -translate-y-1/2 text-[20px] text-slate-400 group-focus-within:text-primary-container transition-colors">
              badge
            </span>
            <input
              id={`su-name-${basePath}`}
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full legal name"
              className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 py-3.5 pr-4 pl-12 text-sm font-bold text-slate-900 dark:text-white outline-none transition-all focus:border-primary-container focus:bg-white dark:focus:bg-slate-800"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 ml-1" htmlFor={`su-email-${basePath}`}>
            Work Email
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute top-1/2 left-4 -translate-y-1/2 text-[20px] text-slate-400 group-focus-within:text-primary-container transition-colors">
              mail
            </span>
            <input
              id={`su-email-${basePath}`}
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 py-3.5 pr-4 pl-12 text-sm font-bold text-slate-900 dark:text-white outline-none transition-all focus:border-primary-container focus:bg-white dark:focus:bg-slate-800"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 ml-1" htmlFor={`su-password-${basePath}`}>
            Set Password
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute top-1/2 left-4 -translate-y-1/2 text-[20px] text-slate-400 group-focus-within:text-primary-container transition-colors">
              lock
            </span>
            <input
              id={`su-password-${basePath}`}
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 8 characters"
              className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 py-3.5 pr-12 pl-12 text-sm font-bold text-slate-900 dark:text-white outline-none transition-all focus:border-primary-container focus:bg-white dark:focus:bg-slate-800"
            />
            <button
              type="button"
              className="absolute top-1/2 right-3 -translate-y-1/2 p-2 text-slate-400 hover:text-primary-container transition-colors"
              onClick={() => setShowPassword((v) => !v)}
            >
              <span className="material-symbols-outlined text-[20px]">
                {showPassword ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          </div>
        </div>

        {/* Terms */}
        <div className="flex items-start gap-3 py-2 px-1">
          <div className="flex items-center h-5">
            <input
              id={`su-terms-${basePath}`}
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="h-4 w-4 rounded border-2 border-slate-200 dark:border-slate-700 text-primary focus:ring-primary-container transition-all cursor-pointer"
            />
          </div>
          <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 leading-tight" htmlFor={`su-terms-${basePath}`}>
            I agree to the{' '}
            <a className="text-primary-container hover:underline" href="#">Terms of Service</a>
            {' '}and{' '}
            <a className="text-primary-container hover:underline" href="#">Privacy Policy</a>.
          </label>
        </div>

        {error && (
          <p className="text-xs font-bold text-red-500 dark:text-red-400 text-center">{error}</p>
        )}

        <button
          type="submit"
          disabled={!termsAccepted || loading}
          className="w-full rounded-xl bg-primary py-4 text-sm font-black text-white shadow-xl shadow-primary/15 dark:shadow-none transition-all hover:bg-primary-hover active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed mt-2"
        >
          {loading ? 'CREATING ACCOUNT...' : 'CREATE MY ACCOUNT'}
        </button>
      </form>

      <div className="mt-8 text-center border-t border-slate-50 dark:border-slate-800 pt-6">
        <p className="text-[12px] font-bold text-slate-400">
          Already have an account?
          <button
            onClick={() => navigate(basePath === '/m' ? '/m/auth' : '/desktop/auth')}
            className="ml-1 text-primary-container hover:text-primary hover:underline transition-colors"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  )
}
