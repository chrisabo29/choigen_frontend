import { CanceledError } from 'axios'
import { create } from 'zustand'
import { requestCurrentUser, requestRefresh, runCookieChange } from '../services/sessionRequests.js'

let refreshInFlight
let initializationInFlight

export const useAuthStore = create((set, get) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isInitializing: true,
  initializationError: null,
  shouldRedirectToLogin: false,
  sessionVersion: 0,

  setAuth: ({ user, accessToken }) => set((state) => ({
    user,
    accessToken,
    isAuthenticated: Boolean(user && accessToken),
    isInitializing: false,
    initializationError: null,
    shouldRedirectToLogin: false,
    sessionVersion: state.sessionVersion + 1,
  })),
  setUser: (user) => set((state) => ({
    user,
    isAuthenticated: Boolean(user && state.accessToken),
  })),
  setAccessToken: (accessToken) => set((state) => ({
    accessToken,
    isAuthenticated: Boolean(state.user && accessToken),
  })),
  clearAuth: ({ redirectToLogin = false } = {}) => set((state) => ({
    user: null,
    accessToken: null,
    isAuthenticated: false,
    isInitializing: false,
    initializationError: null,
    shouldRedirectToLogin: redirectToLogin,
    sessionVersion: state.sessionVersion + 1,
  })),
  acknowledgeLoginRedirect: () => set({ shouldRedirectToLogin: false }),

  refreshAccessToken: ({ redirectOnUnauthorized = false } = {}) => {
    const { sessionVersion } = get()
    if (refreshInFlight?.sessionVersion === sessionVersion) {
      refreshInFlight.redirectOnUnauthorized ||= redirectOnUnauthorized
      return refreshInFlight.promise
    }

    const flight = { sessionVersion, redirectOnUnauthorized }
    refreshInFlight = flight
    flight.promise = runCookieChange(async () => {
      if (get().sessionVersion !== sessionVersion) throw new CanceledError()
      try {
        const { accessToken } = await requestRefresh()
        if (get().sessionVersion !== sessionVersion) throw new CanceledError()
        get().setAccessToken(accessToken)
        return accessToken
      } catch (error) {
        if (error.status === 401 && get().sessionVersion === sessionVersion) {
          get().clearAuth({ redirectToLogin: flight.redirectOnUnauthorized })
        }
        throw error
      }
    }).finally(() => {
      if (refreshInFlight === flight) refreshInFlight = undefined
    })
    return flight.promise
  },

  initializeAuth: () => {
    if (initializationInFlight) return initializationInFlight
    const { isInitializing, initializationError, sessionVersion } = get()
    if (!isInitializing && !initializationError) return Promise.resolve()

    set({ isInitializing: true, initializationError: null })
    initializationInFlight = (async () => {
      try {
        const accessToken = get().accessToken ?? await get().refreshAccessToken()
        const user = await requestCurrentUser({
          headers: { Authorization: 'Bearer ' + accessToken },
        })
        if (get().sessionVersion === sessionVersion) get().setUser(user)
      } catch (error) {
        if (get().sessionVersion !== sessionVersion) return
        if (error.status === 401) {
          get().clearAuth()
        } else {
          set({ initializationError: error })
        }
      } finally {
        if (get().sessionVersion === sessionVersion) set({ isInitializing: false })
        initializationInFlight = undefined
      }
    })()
    return initializationInFlight
  },
}))
