import { clsx } from 'clsx'
import { forwardRef, type InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  id: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, id, className, ...rest },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-[var(--text-secondary)] text-sm font-[var(--font-sans)]"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        ref={ref}
        className={clsx(
          'w-full h-12 px-4',
          'bg-[var(--bg-panel)]',
          'border rounded-[var(--radius-lg)]',
          'text-[var(--text-primary)] text-[16px] font-[var(--font-sans)]',
          'placeholder:text-[var(--text-muted)]',
          'transition-colors duration-150',
          'outline-none',
          error
            ? 'border-[#E05252] focus:border-[#E05252] focus:shadow-[0_0_0_3px_rgba(224,82,82,0.12)]'
            : 'border-[var(--border-default)] focus:border-[var(--neon)] focus:shadow-[0_0_0_3px_rgba(0,232,204,0.12)]',
          className
        )}
        {...rest}
      />
      {error && (
        <p className="text-[#E05252] text-sm" role="alert">
          {error}
        </p>
      )}
    </div>
  )
})
