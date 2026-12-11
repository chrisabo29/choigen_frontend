import { useId, useState } from 'react'

export default function FormField({ label, error, hint, field, type = 'text', ...props }) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const password = type === 'password'
  return (
    <div className="ui-field">
      <label htmlFor={id}>{label}</label>
      <div className="ui-input">
        <input
          {...field}
          {...props}
          id={id}
          type={password && visible ? 'text' : type}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? id + '-message' : undefined}
        />
        {password && (
          <button type="button" className="ui-link" aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            onClick={() => setVisible(!visible)}>
            {visible ? 'Ẩn' : 'Hiện'}
          </button>
        )}
      </div>
      {error ? <p id={id + '-message'} className="ui-error">{error.message}</p>
        : hint && <p id={id + '-message'} className="ui-hint">{hint}</p>}
    </div>
  )
}
