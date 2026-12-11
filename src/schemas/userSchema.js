import { z } from 'zod'
import { currentPassword, fullName, newPassword } from './authSchema.js'

export const updateProfileSchema = z.strictObject({ full_name: fullName })

export const changePasswordSchema = z.strictObject({ currentPassword, newPassword }).refine(
  (value) => value.currentPassword !== value.newPassword,
  { path: ['newPassword'], message: 'Mật khẩu mới phải khác mật khẩu hiện tại' },
)
