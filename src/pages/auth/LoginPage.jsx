import { Link, Navigate, useLocation } from 'react-router-dom'
import AuthForm from '../../components/auth/AuthForm.jsx'
import FormField from '../../components/common/FormField.jsx'
import { useApiForm } from '../../hooks/useApiForm.js'
import { loginSchema } from '../../schemas/authSchema.js'
import { login } from '../../services/authService.js'
import { useAuthStore } from '../../stores/authStore.js'

export default function LoginPage() {
  const location = useLocation()
  const authenticated = useAuthStore((state) => state.isAuthenticated)
  const target = location.state?.from ?? '/'
  const { form, input, submit } = useApiForm(loginSchema, login)

  if (authenticated) return <Navigate to={target} state={target?.state} replace />

  return (
    <AuthForm title="Chào mừng trở lại!" subtitle="Đăng nhập để tiếp tục lựa chọn của bạn."
      form={form} onSubmit={submit} submitLabel="Đăng nhập"
      footer={<>Chưa có tài khoản?<Link to="/register" state={location.state} className="ui-link">Đăng ký ngay</Link></>}>
      <div className="auth-card__fields">
        <FormField label="Email" placeholder="Nhập địa chỉ email" type="email" autoComplete="username" {...input('email')} />
        <FormField label="Mật khẩu" placeholder="Nhập mật khẩu" type="password" autoComplete="current-password" {...input('password')} />
      </div>
      <div className="auth-card__options">
        <label>
          <input type="checkbox" defaultChecked={false} disabled={form.formState.isSubmitting} {...form.register('rememberMe')} />
          Ghi nhớ đăng nhập
        </label>
        <Link to="/forgot-password" state={location.state} className="ui-link">Quên mật khẩu?</Link>
      </div>
    </AuthForm>
  )
}
