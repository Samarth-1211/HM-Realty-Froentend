import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { leadDeliveriesApi } from '@/api/lead-deliveries.api'
import { extractErrorMessage } from '@/lib/api-client'
import { REFRESH_INTERVAL_MS } from '@/lib/constants'

const HELD_KEY = ['lead-deliveries', 'held'] as const
const ALERTS_KEY = ['lead-alerts'] as const

/** Portal leads that couldn't be saved (Admins only). */
export function useHeldPortalLeads(enabled = true) {
  return useQuery({ queryKey: HELD_KEY, queryFn: leadDeliveriesApi.listHeld, refetchInterval: REFRESH_INTERVAL_MS, enabled })
}

/** The dashboard's "so no lead is lost" alerts (Admins only). */
export function useLeadAlerts(enabled = true) {
  return useQuery({ queryKey: ALERTS_KEY, queryFn: leadDeliveriesApi.alerts, refetchInterval: REFRESH_INTERVAL_MS, enabled })
}

function useRefreshAfter() {
  const qc = useQueryClient()
  return () => {
    qc.invalidateQueries({ queryKey: HELD_KEY })
    qc.invalidateQueries({ queryKey: ALERTS_KEY })
    qc.invalidateQueries({ queryKey: ['leads'] })
  }
}

export function useRetryHeldPortalLead() {
  const refresh = useRefreshAfter()
  return useMutation({
    mutationFn: (id: string) => leadDeliveriesApi.retry(id),
    onSuccess: (result) => {
      toast.success(result.status === 'duplicate' ? 'This lead was already in the CRM' : 'Lead saved to the CRM')
      refresh()
    },
    onError: (error) => toast.error('Could not save the lead', { description: extractErrorMessage(error) }),
  })
}

export function useDismissHeldPortalLead() {
  const refresh = useRefreshAfter()
  return useMutation({
    mutationFn: (id: string) => leadDeliveriesApi.dismiss(id),
    onSuccess: () => {
      toast.success('Dismissed')
      refresh()
    },
    onError: (error) => toast.error('Could not dismiss', { description: extractErrorMessage(error) }),
  })
}
