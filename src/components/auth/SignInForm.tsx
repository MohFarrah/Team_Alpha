import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
    <div className="w-full max-w-md mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-10 shadow-2xl shadow-slate-200/50 dark:shadow-none transition-all duration-300">
      
      {/* Header Section */}
      <div className="mb-10 text-center">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-fixed dark:bg-on-primary-fixed/30 text-primary dark:text-primary-fixed-dim mb-4">
          <span className="material-symbols-outlined text-3xl">shield_person</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
          Secure Sign In
        </h1>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed px-4">
          Enter your credentials to access your global workspace.
        </p>
      </div>

      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); afterAuth() }}>
        {/* Email Field */}
        <div className="space-y-2">
          <label className="text-[11px] font-black uppercase tracking-[0.15em] text-slate-400 dark:text-slate-500 ml-1" htmlFor={`si-email-${basePath}`}>
            Work Email
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute top-1/2 left-4 -translate-y-1/2 text-[20px] text-slate-400 group-focus-within:text-primary-container transition-colors">
              mail
            </span>
            <input
              id={`si-email-${basePath}`}
              type="email"
              autoComplete="email"
              required
              placeholder="name@company.com"
              className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 py-4 pr-4 pl-12 text-sm font-bold text-slate-900 dark:text-white outline-none transition-all focus:border-primary-container focus:bg-white dark:focus:bg-slate-800"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <div className="flex justify-between items-center px-1">
            <label className="text-[11px] font-black uppercase tracking-[0.15em] text-slate-400 dark:text-slate-500" htmlFor={`si-password-${basePath}`}>
              Password
            </label>
            <button type="button" className="text-[10px] font-black text-primary-container hover:text-primary transition-colors uppercase tracking-tight">Forgot?</button>
          </div>
          <div className="relative group">
            <span className="material-symbols-outlined absolute top-1/2 left-4 -translate-y-1/2 text-[20px] text-slate-400 group-focus-within:text-primary-container transition-colors">
              lock
            </span>
            <input
              id={`si-password-${basePath}`}
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              placeholder="••••••••"
              className="w-full rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 py-4 pr-12 pl-12 text-sm font-bold text-slate-900 dark:text-white outline-none transition-all focus:border-primary-container focus:bg-white dark:focus:bg-slate-800"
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

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full rounded-xl bg-primary py-4 text-sm font-black text-white shadow-xl shadow-primary/20 dark:shadow-none transition-all hover:bg-primary-hover hover:-translate-y-0.5 active:scale-[0.98] mt-4"
        >
          SIGN IN TO SYSTEM
        </button>
      </form>

      {/* Register Link Section */}
      <div className="mt-12 text-center border-t border-slate-50 dark:border-slate-800 pt-8">
        <p className="text-[13px] font-bold text-slate-400">
          Don't have an account? 
          <button 
            onClick={() => navigate('/desktop/register')} 
            className="ml-2 text-primary-container hover:text-primary hover:underline transition-all"
          >
            Create yours now
          </button>
        </p>
      </div>
    </div>
  )
}