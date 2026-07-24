import { useId } from 'react'
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import type { FieldError } from 'react-hook-form'

type BaseProps = {
  label: string
  error?: FieldError
}

type InputFieldProps = BaseProps &
  InputHTMLAttributes<HTMLInputElement> & { as?: 'input' }

type TextareaFieldProps = BaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & { as: 'textarea' }

type TextFieldProps = InputFieldProps | TextareaFieldProps

export function TextField({ label, error, as = 'input', className = '', ...props }: TextFieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  const fieldClasses =
    'w-full rounded-[16px] border bg-bg px-4 py-3 text-[0.975rem] text-ink placeholder:text-muted transition-colors ' +
    (error ? 'border-error' : 'border-ink/15')

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${fieldClasses} min-h-32 resize-y ${className}`}
          {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${fieldClasses} ${className}`}
          {...(props as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-error">
          {error.message}
        </p>
      ) : null}
    </div>
  )
}
