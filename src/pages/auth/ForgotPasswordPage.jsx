import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../../components/auth/AuthForm.jsx'
import FormField from '../../components/common/FormField.jsx'
import { useApiForm } from '../../hooks/useApiForm.js'
import { forgotPasswordSchema, resetPasswordSchema, verifyResetOtpSchema } from '../../schemas/authSchema.js'
import { forgotPassword, resetPassword, verifyResetOtp } from '../../services/authService.js'

const backToLogin = <Link to="/login" className="ui-link">Quay lại đăng nhập</Link>

function RequestOtpForm({ onNext }) {
  const { form, input, submit } = useApiForm(forgotPasswordSchema, forgotPassword, (_, values) => onNext(values.email))
  return (
    <AuthForm title="Quên mật khẩu?" subtitle="Nhập email để yêu cầu mã xác thực."
      form={form} onSubmit={submit} submitLabel="Gửi mã xác thực" footer={backToLogin}>
      <FormField label="Email" placeholder="Nhập địa chỉ email" type="email" autoComplete="email" {...input('email')} />
    </AuthForm>
  )
}

function ResetOtpForm({ email, onNext }) {
  const { form, input, submit } = useApiForm(verifyResetOtpSchema.pick({ otp: true }),
    ({ otp }) => verifyResetOtp({ email, otp }), ({ resetToken }) => onNext(resetToken))
  return (
    <AuthForm title="Xác thực mã" subtitle="Nhập mã xác thực nếu bạn nhận được email."
      form={form} onSubmit={submit} submitLabel="Xác thực" footer={backToLogin}>
      <FormField label="Mã xác thực" inputMode="numeric" maxLength={6} autoComplete="one-time-code" {...input('otp')} />
    </AuthForm>
  )
}

function ResetPasswordForm({ token }) {
  const navigate = useNavigate()
  const { form, input, submit } = useApiForm(resetPasswordSchema.pick({ newPassword: true }),
    ({ newPassword }) => resetPassword({ resetToken: token, newPassword }), () => navigate('/login', { replace: true }))
  return (
    <AuthForm title="Đặt lại mật khẩu" subtitle="Tạo mật khẩu mới cho tài khoản."
      form={form} onSubmit={submit} submitLabel="Đặt lại mật khẩu" footer={backToLogin}>
      <FormField label="Mật khẩu mới" type="password" autoComplete="new-password" {...input('newPassword')} />
    </AuthForm>
  )
}

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [token, setToken] = useState('')
  if (token) return <ResetPasswordForm token={token} />
  if (email) return <ResetOtpForm email={email} onNext={setToken} />
  return <RequestOtpForm onNext={setEmail} />
}
