import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { GOOGLE_ICON } from './AuthPageChrome'

export type AuthBasePath = '/desktop' | '/m'

type SignUpFormProps = {
  basePath: AuthBasePath
}

export function SignUpForm({ basePath }: SignUpFormProps) {
  const navigate = useNavigate()
  const [role, setRole] = useState<'employer' | 'worker'>('employer')
  const [showPassword, setShowPassword] = useState(false)
  const [termsAccepted, setTermsAccepted] = useState(false)

  const afterAuth = () => {
    if (role === 'employer') {
      navigate(basePath === '/m' ? '/m/dashboard/employer' : '/desktop/dashboard/employer')
    } else {
      navigate(basePath === '/m' ? '/m/withdraw' : '/desktop/dashboard/worker')
    }
  }

  return (
    <div className="auth-card rounded-xl border border-surface-variant bg-surface-container-lowest p-8">
      <div className="mb-8 text-center">
        <h1 className="font-display mb-1 text-h1 text-on-surface">Create your account</h1>
        <p className="font-body-md text-on-surface-variant">
          Join the world&apos;s most compliant global payroll network.
        </p>
      </div>

      <div className="mb-6">
        <label className="font-label-md mb-2 block text-on-surface-variant">
          I want to register as a:
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setRole('employer')}
            className={`group relative flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
              role === 'employer'
                ? 'border-primary bg-primary-fixed/30'
                : 'border-outline-variant bg-white hover:border-primary-container'
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary">
              <span className="material-symbols-outlined">business</span>
            </div>
            <span
              className={`font-label-md ${role === 'employer' ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary-container'}`}
            >
              Employer
            </span>
            {role === 'employer' ? (
              <div className="absolute top-2 right-2">
                <span
                  className="material-symbols-outlined text-sm text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
              </div>
            ) : null}
          </button>
          <button
            type="button"
            onClick={() => setRole('worker')}
            className={`group relative flex flex-col items-center gap-2 rounded-xl border p-4 transition-all ${
              role === 'worker'
                ? 'border-2 border-primary bg-primary-fixed/30'
                : 'border-outline-variant bg-white hover:border-primary-container'
            }`}
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                role === 'worker'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-high text-on-surface-variant group-hover:bg-primary-container group-hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined">person</span>
            </div>
            <span
              className={`font-label-md ${role === 'worker' ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary-container'}`}
            >
              Worker
            </span>
            {role === 'worker' ? (
              <div className="absolute top-2 right-2">
                <span
                  className="material-symbols-outlined text-sm text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
              </div>
            ) : null}
          </button>
        </div>
      </div>

      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          if (!termsAccepted) return
          afterAuth()
        }}
      >
        <div>
          <label className="font-label-md mb-1 block text-on-surface" htmlFor={`su-email-${basePath}`}>
            Work Email
          </label>
          <div className="relative">
            <span className="material-symbols-outlined pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[20px] text-outline">
              mail
            </span>
            <input
              id={`su-email-${basePath}`}
              type="email"
              autoComplete="email"
              required
              placeholder="name@company.com"
              className="font-body-md w-full rounded-lg border border-outline-variant bg-white py-4 pr-4 pl-10 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
        <div>
          <label className="font-label-md mb-1 block text-on-surface" htmlFor={`su-password-${basePath}`}>
            Password
          </label>
          <div className="relative">
            <span className="material-symbols-outlined pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[20px] text-outline">
              lock
            </span>
            <input
              id={`su-password-${basePath}`}
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              required
              minLength={8}
              placeholder="Min. 8 characters"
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
        <div className="flex items-start gap-2 py-1">
          <input
            id={`su-terms-${basePath}`}
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary"
          />
          <label className="font-body-md text-[13px] text-on-surface-variant" htmlFor={`su-terms-${basePath}`}>
            I agree to the{' '}
            <a className="font-medium text-primary hover:underline" href="#">
              Terms of Service
            </a>{' '}
            and{' '}
            <a className="font-medium text-primary hover:underline" href="#">
              Privacy Policy
            </a>
            .
          </label>
        </div>
        <button
          type="submit"
          disabled={!termsAccepted}
          className="font-label-md w-full rounded-lg bg-primary py-4 text-on-primary shadow-md transition-all hover:bg-primary-container active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Create Account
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
