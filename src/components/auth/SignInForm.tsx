import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { GOOGLE_ICON } from './AuthPageChrome'

import type { AuthBasePath } from './SignUpForm'

type SignInFormProps = {
  basePath: AuthBasePath
}

export function SignInForm({ basePath }: SignInFormProps) {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const afterAuth = () => {
    navigate(basePath === '/m' ? '/m/dashboard/employer' : '/desktop/dashboard/employer')
  }

  return (
    <div className="auth-card rounded-xl border border-surface-variant bg-surface-container-lowest p-8">
      <div className="mb-8 text-center">
        <h1 className="font-display mb-1 text-h1 text-on-surface">Sign in</h1>
        <p className="font-body-md text-on-surface-variant">
          Welcome back to the world&apos;s most compliant global payroll network.
        </p>
      </div>

      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); afterAuth() }}>
        <div>
          <label className="font-label-md mb-1 block text-on-surface" htmlFor={`si-email-${basePath}`}>
            Work Email
          </label>
          <div className="relative">
            <span className="material-symbols-outlined pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[20px] text-outline">
              mail
            </span>
            <input
              id={`si-email-${basePath}`}
              type="email"
              autoComplete="email"
              required
              placeholder="name@company.com"
              className="font-body-md w-full rounded-lg border border-outline-variant bg-white py-4 pr-4 pl-10 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
        <div>
          <label className="font-label-md mb-1 block text-on-surface" htmlFor={`si-password-${basePath}`}>
            Password
          </label>
          <div className="relative">
            <span className="material-symbols-outlined pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[20px] text-outline">
              lock
            </span>
            <input
              id={`si-password-${basePath}`}
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              className="font-body-md w-full rounded-lg border border-outline-variant bg-white py-4 pr-12 pl-10 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
            />
            <button
              type="button"
              className="material-symbols-outlined absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer border-0 bg-transparent p-0 text-[20px] text-outline"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'visibility_off' : 'visibility'}
            </button>
          </div>
        </div>
        <button
          type="submit"
          className="font-label-md w-full rounded-lg bg-primary py-4 text-on-primary shadow-md transition-all hover:bg-primary-container active:scale-[0.98]"
        >
          Sign In
        </button>
      </form>

      <div className="relative my-10">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-outline-variant" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="font-label-sm bg-surface-container-lowest px-4 text-on-surface-variant">
            OR CONTINUE WITH
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          className="font-label-md flex items-center justify-center gap-2 rounded-lg border border-outline-variant py-4 transition-colors hover:bg-surface-container-low"
        >
          <img src={GOOGLE_ICON} alt="Google" className="h-5 w-5" />
          Google
        </button>
        <button
          type="button"
          className="font-label-md flex items-center justify-center gap-2 rounded-lg border border-outline-variant py-4 transition-colors hover:bg-surface-container-low"
        >
          <span className="material-symbols-outlined text-[#1877F2]" style={{ fontVariationSettings: "'FILL' 1" }}>
            social_leaderboard
          </span>
          Facebook
        </button>
      </div>
    </div>
  )
}
