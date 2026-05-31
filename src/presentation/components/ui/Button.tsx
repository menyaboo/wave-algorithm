import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'success'

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-indigo-600 hover:bg-indigo-500 text-white',
  secondary: 'bg-slate-600 hover:bg-slate-500 text-white',
  danger: 'bg-rose-700 hover:bg-rose-600 text-white',
  ghost: 'bg-transparent hover:bg-slate-700 text-slate-300 border border-slate-600',
  success: 'bg-emerald-700 hover:bg-emerald-600 text-white',
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: 'sm' | 'md'
  children: ReactNode
}

export function Button({ variant = 'primary', size = 'sm', className = '', children, ...rest }: Props) {
  const sizeClass = size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2 text-base'
  return (
    <button
      {...rest}
      className={`
        inline-flex items-center gap-1.5 rounded-lg font-medium
        transition-colors cursor-pointer
        disabled:opacity-40 disabled:cursor-not-allowed
        ${VARIANTS[variant]} ${sizeClass} ${className}
      `}
    >
      {children}
    </button>
  )
}
