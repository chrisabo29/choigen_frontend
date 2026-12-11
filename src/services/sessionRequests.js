import { requestData } from './transport.js'

let pendingCookieChange = Promise.resolve()

// Serialize cookie mutations so a late refresh cannot replace a newer session.
export function runCookieChange(task) {
  const operation = pendingCookieChange.then(task)
  pendingCookieChange = operation.then(() => undefined, () => undefined)
  return operation
}

export function requestRefresh() {
  return requestData({ method: 'post', url: '/auth/refresh-token' })
}

export function requestCurrentUser(config) {
  return requestData({ ...config, method: 'get', url: '/auth/me' })
}
