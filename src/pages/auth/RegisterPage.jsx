import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthForm from '../../components/auth/AuthForm.jsx'
import FormField from '../../components/common/FormField.jsx'
import { useApiForm } from '../../hooks/useApiForm.js'
import { registerSchema, verifyEmailSchema } from '../../schemas/authSchema.js'
import { register, verifyEmail } from '../../services/authService.js'

function LoginLink() {
  const { state } = useLocation()
  return <Link to="/login" state={state} className="ui-link">Đăng nhập</Link>
}

function RegistrationForm({ onNext }) {
  const { form, input, submit } = useApiForm(registerSchema, register, ({ registrationToken }, { email }) => {
    onNext({ email, registrationToken })
  })
  return (
    <AuthForm title="Tạo tài khoản" subtitle="Bắt đầu hành trình lựa chọn cùng ChoiGen." form={form}
      onSubmit={submit} submitLabel="Tạo tài khoản" footer={<>Đã có tài khoản?<LoginLink /></>}>
      <div className="auth-card__fields">
        <FormField label="Họ và tên" placeholder="Nhập họ và tên của bạn" autoComplete="name" {...input('full_name')} />
        <FormField label="Email" placeholder="Nhập địa chỉ email" type="email" autoComplete="email" {...input('email')} />
        <FormField label="Mật khẩu" placeholder="Tạo mật khẩu" type="password" autoComplete="new-password" {...input('password')} />
        <p className="ui-hint">Sử dụng ít nhất 8 ký tự, gồm chữ và số.</p>
      </div>
    </AuthForm>
  )
}

function EmailVerificationForm({ registration, onBack }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { form, input, submit } = useApiForm(verifyEmailSchema.pick({ otp: true }),
    ({ otp }) => verifyEmail({ ...registration, otp }), () => navigate('/login', { replace: true, state }))

  return (
    <AuthForm title="Xác thực email" subtitle={`Nhập mã đã gửi đến ${registration.email}.`}
      form={form} onSubmit={submit} submitLabel="Xác thực"
      footer={<button type="button" className="ui-link" onClick={onBack}>Quay lại đăng ký</button>}>
      <FormField label="Mã xác thực" inputMode="numeric" autoComplete="one-time-code" maxLength={6} {...input('otp')} />
    </AuthForm>
  )
}

export default function RegisterPage() {
  const [registration, setRegistration] = useState(null)
  return registration
    ? <EmailVerificationForm registration={registration} onBack={() => setRegistration(null)} />
    : <RegistrationForm onNext={setRegistration} />
}
