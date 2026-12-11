import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '../query/queryKeys.js'
import { saveDecision } from '../services/decisionService.js'
import {
  deleteComparisonHistory,
  getComparisonHistory,
  getComparisonHistoryDetail,
} from '../services/userService.js'
import { useAuthStore } from '../stores/authStore.js'

export function useComparisonHistory(query = {}) {
  const sessionVersion = useAuthStore((state) => state.sessionVersion)
  const enabled = useAuthStore((state) => state.isAuthenticated)
  return useQuery({
    queryKey: queryKeys.historyList(sessionVersion, query),
    queryFn: ({ signal }) => getComparisonHistory(query, signal),
    enabled,
  })
}

export function useComparisonHistoryDetail(id) {
  const sessionVersion = useAuthStore((state) => state.sessionVersion)
  const enabled = useAuthStore((state) => state.isAuthenticated)
  return useQuery({
    queryKey: queryKeys.historyDetail(sessionVersion, id),
    queryFn: ({ signal }) => getComparisonHistoryDetail(id, signal),
    enabled,
  })
}

export function useSaveDecision() {
  const client = useQueryClient()
  const sessionVersion = useAuthStore((state) => state.sessionVersion)
  return useMutation({
    mutationFn: saveDecision,
    onSuccess: () => client.invalidateQueries({ queryKey: queryKeys.historyLists(sessionVersion) }),
  })
}

export function useDeleteComparisonHistory() {
  const client = useQueryClient()
  const sessionVersion = useAuthStore((state) => state.sessionVersion)
  return useMutation({
    mutationFn: deleteComparisonHistory,
    onSuccess: async (_data, id) => {
      const detail = { queryKey: queryKeys.historyDetail(sessionVersion, id), exact: true }
      await client.cancelQueries(detail)
      client.removeQueries(detail)
      await client.invalidateQueries({ queryKey: queryKeys.historyLists(sessionVersion) })
    },
  })
}
