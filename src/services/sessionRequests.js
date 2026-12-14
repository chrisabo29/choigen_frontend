import { requestData } from './transport.js'

let pendingCookieChange = Promise.resolve()

// Serialize cookie mutations across tabs when Web Locks is available.
export function runCookieChange(task) {
  const operation = pendingCookieChange.then(() => {
    const locks = globalThis.navigator?.locks
    return locks ? locks.request('choigen-auth-cookie', task) : task()
  })
  pendingCookieChange = operation.then(() => undefined, () => undefined)
  return operation
}

export function requestRefresh() {
  return requestData({ method: 'post', url: '/auth/refresh-token' })
}

export function requestCurrentUser(config) {
  return requestData({ ...config, method: 'get', url: '/auth/me' })
}
