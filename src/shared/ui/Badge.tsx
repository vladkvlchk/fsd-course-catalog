type BadgeVariant = 'default' | 'success' | 'warning' | 'info' | 'muted'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  default:  'bg-indigo-100 text-indigo-700',
  success:  'bg-green-100  text-green-700',
  warning:  'bg-yellow-100 text-yellow-700',
  info:     'bg-sky-100    text-sky-700',
  muted:    'bg-slate-100  text-slate-600',
}

export function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variantClasses[variant],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}
