import { QueryClient } from '@tanstack/react-query'
import { useAuthStore } from '../stores/authStore.js'
import { ApiError } from '../utils/apiErrors.js'
import { queryKeys } from './queryKeys.js'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: (failureCount, error) => error instanceof ApiError
        && (error.status === undefined || [500, 502, 503, 504].includes(error.status))
        && failureCount < 1,
    },
    mutations: { retry: false },
  },
})

useAuthStore.subscribe((state, previous) => {
  if (state.sessionVersion !== previous.sessionVersion) {
    queryClient.removeQueries({ queryKey: queryKeys.private })
  }
})
