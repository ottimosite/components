import type { ReactNode } from 'react'

export type AlertTone = 'neutral' | 'danger' | 'warning' | 'info' | 'success'

export interface AlertProps {
  title: ReactNode
  children?: ReactNode
  action?: ReactNode
  tone?: AlertTone
}

const icons: Record<AlertTone, string> = {
  neutral: 'i',
  danger: '!',
  warning: '!',
  info: 'i',
  success: '✓',
}

export function Alert({ title, children, action, tone = 'neutral' }: AlertProps) {
  return (
    <div className={`ottimo alert alert-${tone}`} role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}>
      <span className="alert__icon" aria-hidden="true">{icons[tone]}</span>
      <div className="alert__body">
        <span className="alert__title">{title}</span>
        {children && <span className="alert__description">{children}</span>}
      </div>
      {action}
    </div>
  )
}