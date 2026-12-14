import { z } from 'zod'
import { isValidEmail, utf8ByteLength } from '../utils/validators.js'

const email = z.string().trim().toLowerCase().max(150).refine(isValidEmail, 'Email không hợp lệ')
export const fullName = z.string().trim().min(1).max(100)
const otp = z.string().regex(/^[0-9]{6}$/, 'Mã OTP phải có đúng 6 chữ số')
const temporaryToken = z.string().regex(/^[A-Za-z0-9_-]{43}$/, 'Token không hợp lệ')

export const currentPassword = z.string().min(1).refine(
  (value) => utf8ByteLength(value) <= 72,
  'Mật khẩu tối đa 72 byte UTF-8',
)

// Joi uses its default string length for min(8), and UTF-8 bytes for max(72).
export const newPassword = currentPassword.min(8, 'Mật khẩu mới phải có ít nhất 8 ký tự')

export const registerSchema = z.strictObject({ full_name: fullName, email, password: newPassword })
export const loginSchema = z.strictObject({ email, password: currentPassword, rememberMe: z.boolean().default(false) })
export const verifyEmailSchema = z.strictObject({ email, otp, registrationToken: temporaryToken })
export const forgotPasswordSchema = z.strictObject({ email })
export const verifyResetOtpSchema = z.strictObject({ email, otp })
export const resetPasswordSchema = z.strictObject({ resetToken: temporaryToken, newPassword })
