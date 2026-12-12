import type { ReactNode } from 'react'

export interface CardProps {
  children: ReactNode
  className?: string
  id?: string
}

export function Card({ children, className = '', id }: CardProps) {
  return <section id={id} className={`card ${className}`}>{children}</section>
}