import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'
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
  // التحسينات: أضفت font-black وزيادة الـ rounded ليكون "App-like" أكثر
  const base =
    'inline-flex items-center justify-center gap-2 font-black transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none select-none outline-none'
  
  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-primary text-white shadow-lg shadow-primary/15 hover:bg-primary-hover hover:shadow-primary/20',
    secondary: 'bg-primary-fixed text-primary hover:bg-primary-fixed',
    ghost: 'text-slate-500 hover:bg-slate-50 hover:text-slate-900',
    outline: 'border-2 border-slate-200 text-slate-600 hover:border-primary hover:text-primary',
    danger: 'bg-rose-50 text-rose-600 hover:bg-rose-100',
  }

  const sizes: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-[11px] uppercase tracking-wider rounded-lg',
    md: 'px-5 py-2.5 text-sm rounded-xl',
    lg: 'px-8 py-4 text-base rounded-2xl shadow-xl', // زر كبير ومريح للموبايل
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
  /** Supports onClick now to avoid the TS error from before */
  onClick?: () => void
  tone?: 'default' | 'inverse'
}

export function Card({
  children,
  title,
  subtitle,
  footer,
  className = '',
  tone = 'default',
  onClick,
}: CardProps) {
  // التحسينات: جعلت الحواف دائرية أكثر (2xl) لتناسب تصاميم الـ iOS والـ Fintech الحديثة
  const containerCls = `
    overflow-hidden rounded-[1.5rem] border transition-all duration-300
    ${tone === 'inverse' 
      ? 'bg-primary border-white/10 shadow-2xl shadow-primary/25' 
      : 'bg-white border-slate-100 shadow-sm hover:shadow-md md:hover:border-slate-200'}
    ${onClick ? 'cursor-pointer active:scale-[0.98]' : ''}
    ${className}
  `

  const headerBorder = tone === 'inverse' ? 'border-b border-white/10' : 'border-b border-slate-50'
  const titleCls = tone === 'inverse' ? 'text-white' : 'text-slate-900'
  const subtitleCls = tone === 'inverse' ? 'text-primary-fixed' : 'text-slate-400'

  return (
    <div className={containerCls} onClick={onClick}>
      {(title ?? subtitle) ? (
        <div className={`px-5 py-4 md:px-6 md:py-5 ${headerBorder}`}>
          <div>
            {title ? <h3 className={`text-base md:text-lg font-black tracking-tight ${titleCls}`}>{title}</h3> : null}
            {subtitle ? <p className={`text-[11px] md:text-xs font-bold uppercase tracking-widest mt-0.5 ${subtitleCls}`}>{subtitle}</p> : null}
          </div>
        </div>
      ) : null}
      
      <div className="p-5 md:p-6">{children}</div>
      
      {footer ? (
        <div className={`px-5 py-3 md:px-6 md:py-4 bg-slate-50/50 border-t border-slate-50 ${tone === 'inverse' ? 'bg-white/5 border-white/5' : ''}`}>
          {footer}
        </div>
      ) : null}
    </div>
  )
}

const BADGE_STYLES: Record<string, string> = {
  Active: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  Completed: 'bg-primary-fixed text-primary border-primary-fixed',
  Pending: 'bg-amber-50 text-amber-700 border-amber-100',
  Locked: 'bg-slate-100 text-slate-600 border-slate-200',
  Failed: 'bg-rose-50 text-rose-700 border-rose-100',
}

export function StatusBadge({ status }: { status: string }) {
  const cls = BADGE_STYLES[status] ?? BADGE_STYLES.Pending
  return (
    <span
      className={`
        inline-flex items-center rounded-full border px-2.5 py-0.5 
        text-[10px] font-black uppercase tracking-tighter
        ${cls}
      `}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  )
}