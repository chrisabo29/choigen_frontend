import Button from '../common/Button.jsx'

export default function AuthForm({ title, subtitle, form, onSubmit, submitLabel, footer, children }) {
  const { formState: { errors, isSubmitting } } = form
  return (
    <form className="auth-card" noValidate onSubmit={form.handleSubmit(onSubmit)} aria-labelledby="auth-form-title">
      <header className="auth-card__heading">
        <h1 id="auth-form-title">{title}</h1>
        <p>{subtitle}</p>
      </header>
      {children}
      {errors.root?.server && <p className="ui-error" role="alert">{errors.root.server.message}</p>}
      <Button className="auth-card__submit" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? 'Đang xử lý…' : submitLabel}
      </Button>
      {footer && <p className="auth-card__footer">{footer}</p>}
    </form>
  )
}
