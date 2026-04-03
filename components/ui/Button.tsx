'use client'

import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'neon'

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'text-[var(--text-inverse)] font-semibold',
  secondary: 'text-white font-semibold',
  ghost:
    'bg-transparent border border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--border-strong)]',
  neon: 'text-[var(--text-inverse)] font-semibold',
}

const variantBackground: Record<ButtonVariant, React.CSSProperties> = {
  primary: { background: 'var(--gradient-gold)' },
  secondary: { background: 'var(--gradient-teal)' },
  ghost: { background: 'transparent' },
  neon: { background: 'var(--neon)', boxShadow: 'var(--neon-glow-sm)' },
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  children: ReactNode
}

const sizeStyles = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  className,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <motion.button
      className={clsx(
        'inline-flex items-center justify-center gap-2',
        'font-[var(--font-sans)]',
        'rounded-[9999px]',
        'cursor-pointer',
        'select-none',
        'transition-colors',
        sizeStyles[size],
        variantStyles[variant],
        fullWidth && 'w-full',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      style={variantBackground[variant]}
      whileHover={disabled ? undefined : { y: -2, scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      disabled={disabled}
      {...(rest as React.ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {children}
    </motion.button>
  )
}
