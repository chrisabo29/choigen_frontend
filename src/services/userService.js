import { paginationSchema } from '../schemas/productSchema.js'
import { changePasswordSchema, updateProfileSchema } from '../schemas/userSchema.js'
import { useAuthStore } from '../stores/authStore.js'
import { useComparisonStore } from '../stores/comparisonStore.js'
import { mysqlIdSchema } from '../utils/validators.js'
import { requestData } from './api.js'
import { runCookieChange } from './sessionRequests.js'

const profilePath = '/users/me'
const historyPath = profilePath + '/comparison-history'
const historyUrl = (id) => historyPath + '/' + mysqlIdSchema.parse(id)

export const getProfile = (signal) => requestData({
  method: 'get', url: profilePath, requiresAuth: true, signal,
})

export async function updateProfile(payload) {
  const { sessionVersion } = useAuthStore.getState()
  const user = await requestData({
    method: 'put', url: profilePath, requiresAuth: true, data: updateProfileSchema.parse(payload),
  })
  const session = useAuthStore.getState()
  if (session.sessionVersion === sessionVersion) session.setUser(user)
  return user
}

export async function changePassword(payload) {
  const data = changePasswordSchema.parse(payload)
  const { sessionVersion } = useAuthStore.getState()
  return runCookieChange(async () => {
    const result = await requestData({
      method: 'put',
      url: profilePath + '/password',
      data,
      requiresAuth: true,
      retry401: false,
      sessionVersion,
    })
    useComparisonStore.getState().resetComparison()
    useAuthStore.getState().clearAuth({ redirectToLogin: true })
    return result
  })
}

export const getComparisonHistory = (query = {}, signal) => requestData({
  method: 'get', url: historyPath, requiresAuth: true, params: paginationSchema.parse(query), signal,
})
export const getComparisonHistoryDetail = (id, signal) => requestData({
  method: 'get', url: historyUrl(id), requiresAuth: true, signal,
})
export const deleteComparisonHistory = (id) => requestData({
  method: 'delete', url: historyUrl(id), requiresAuth: true,
})
