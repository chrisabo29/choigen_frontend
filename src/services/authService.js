import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  verifyEmailSchema,
  verifyResetOtpSchema,
} from '../schemas/authSchema.js'
import { useAuthStore } from '../stores/authStore.js'
import { useComparisonStore } from '../stores/comparisonStore.js'
import { requestData } from './api.js'
import { runCookieChange } from './sessionRequests.js'

const post = (url, data) => requestData({ method: 'post', url: '/auth/' + url, data })

// The form retains registrationToken and resetToken in memory between steps.
export const register = (payload) => post('register', registerSchema.parse(payload))
export const verifyEmail = (payload) => post('verify-email', verifyEmailSchema.parse(payload))
export const forgotPassword = (payload) => post('forgot-password', forgotPasswordSchema.parse(payload))
export const verifyResetOtp = (payload) => post('verify-reset-otp', verifyResetOtpSchema.parse(payload))

export async function login(payload) {
  const credentials = loginSchema.parse(payload)
  return runCookieChange(async () => {
    const data = await post('login', credentials)
    useAuthStore.getState().setAuth(data)
    return data
  })
}

export function logout() {
  return runCookieChange(async () => {
    const result = await post('logout')
    useAuthStore.getState().clearAuth()
    return result
  })
}

export async function resetPassword(payload) {
  const credentials = resetPasswordSchema.parse(payload)
  return runCookieChange(async () => {
    const data = await post('reset-password', credentials)
    useComparisonStore.getState().resetComparison()
    useAuthStore.getState().clearAuth({ redirectToLogin: true })
    return data
  })
}
