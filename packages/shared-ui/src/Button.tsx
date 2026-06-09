import { type ButtonHTMLAttributes, type ReactNode } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost'
  size?: 'sm' | 'md'
  children: ReactNode
}

export function Button({ variant = 'primary', size = 'md', style, ...rest }: ButtonProps) {
  const base = {
    border: 'none',
    cursor: 'pointer',
    borderRadius: 10,
    padding: size === 'sm' ? '6px 10px' : '8px 14px',
    fontSize: size === 'sm' ? 13 : 14,
  }
  const variants = {
    primary: { background: '#242424', color: '#FFFFFF' },
    ghost:   { background: 'transparent', color: '#242424', border: '1px solid #DDD7CB' },
  }
  return <button {...rest} style={{ ...base, ...variants[variant], ...style }} />
}
