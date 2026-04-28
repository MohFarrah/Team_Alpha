import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  const base =
    'font-medium transition-all duration-200 active:scale-95 rounded-lg flex items-center justify-center gap-2'
  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-[#2E3192] text-white hover:bg-[#1e206b]',
    secondary: 'bg-white text-[#2E3192] border border-[#2E3192] hover:bg-slate-50',
    ghost: 'text-slate-500 hover:bg-slate-100',
    outline: 'border border-slate-200 text-slate-600 hover:border-slate-300',
  }
  const sizes: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }

  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

type CardProps = {
  children: ReactNode
  title?: string
  subtitle?: string
  footer?: ReactNode
  className?: string
  /** Dark header/card (e.g. compliance widget) */
  tone?: 'default' | 'inverse'
}

export function Card({
  children,
  title,
  subtitle,
  footer,
  className = '',
  tone = 'default',
}: CardProps) {
  const headerBorder =
    tone === 'inverse' ? 'border-b border-white/20' : 'border-b border-slate-100'
  const titleCls = tone === 'inverse' ? 'text-white' : 'text-slate-900'
  const subtitleCls = tone === 'inverse' ? 'text-slate-300' : 'text-slate-500'

  return (
    <div
      className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm ${className}`}
    >
      {(title ?? subtitle) ? (
        <div className={`flex items-center justify-between px-6 py-4 ${headerBorder}`}>
          <div>
            {title ? <h3 className={`text-lg font-bold ${titleCls}`}>{title}</h3> : null}
            {subtitle ? <p className={`text-sm ${subtitleCls}`}>{subtitle}</p> : null}
          </div>
        </div>
      ) : null}
      <div className="p-6">{children}</div>
      {footer ? (
        <div className="border-t border-slate-100 bg-slate-50 px-6 py-4">{footer}</div>
      ) : null}
    </div>
  )
}

const BADGE_STYLES: Record<string, string> = {
  Active: 'border-indigo-100 bg-indigo-50 text-indigo-700',
  Completed: 'border-emerald-100 bg-emerald-50 text-emerald-700',
  Pending: 'border-amber-100 bg-amber-50 text-amber-700',
  Locked: 'border-blue-100 bg-blue-50 text-blue-700',
  Failed: 'border-rose-100 bg-rose-50 text-rose-700',
  Processing: 'border-slate-200 bg-slate-100 text-slate-600',
}

export function StatusBadge({ status }: { status: string }) {
  const cls = BADGE_STYLES[status] ?? BADGE_STYLES.Pending
  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cls}`}
    >
      {status}
    </span>
  )
}
