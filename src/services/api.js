import { CanceledError } from 'axios'
import { useAuthStore } from '../stores/authStore.js'
import { transport } from './transport.js'

const session = useAuthStore.getState

transport.interceptors.request.use((config) => {
  if (!config.requiresAuth) return config

  const { accessToken, sessionVersion } = session()
  if (config.sessionVersion !== undefined && config.sessionVersion !== sessionVersion) {
    throw new CanceledError()
  }
  config.sessionVersion = sessionVersion
  config.headers.set('Authorization', accessToken ? 'Bearer ' + accessToken : undefined)
  return config
})

transport.interceptors.response.use(undefined, async (error) => {
  const { config, response } = error
  if (response?.status !== 401 || !config?.requiresAuth || config.retry401 === false) {
    throw error
  }

  const { accessToken, sessionVersion, refreshAccessToken } = session()
  if (config.sessionVersion !== sessionVersion || config.signal?.aborted) throw error

  const tokenUsed = config.headers.get('Authorization')
  if (!accessToken || tokenUsed === 'Bearer ' + accessToken) {
    await refreshAccessToken({ redirectOnUnauthorized: true })
  }
  // Authentication failed before reaching the handler. Replay this request once.
  return transport.request({ ...config, retry401: false })
})

export { requestData } from './transport.js'
