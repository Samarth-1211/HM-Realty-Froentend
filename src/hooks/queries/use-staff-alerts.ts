import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { staffAlertsApi, type UpsertStaffAlertPayload } from '@/api/staff-alerts.api'
import { extractErrorMessage } from '@/lib/api-client'
import type { NotificationType } from '@/types'
import { queryKeys } from './query-keys'

/** Which CRM alerts also go to staff on WhatsApp, and what would stop them. */
export function useStaffAlerts(enabled = true) {
  return useQuery({
    queryKey: queryKeys.staffAlerts.all,
    queryFn: () => staffAlertsApi.list(),
    enabled,
  })
}

/**
 * Approved templates on the organization's WhatsApp account. Fetched from
 * Meta on every call, so it is only loaded when the picker is actually open.
 */
export function useApprovedTemplates(enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.staffAlerts.templates,
    queryFn: () => staffAlertsApi.templates(),
    enabled,
    staleTime: 5 * 60_000,
    retry: false,
  })
}

export function useSaveStaffAlert() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: UpsertStaffAlertPayload) => staffAlertsApi.upsert(payload),
    onSuccess: () => {
      toast.success('WhatsApp alert saved')
      qc.invalidateQueries({ queryKey: queryKeys.staffAlerts.all })
    },
    onError: (error) => toast.error('Could not save the alert', { description: extractErrorMessage(error) }),
  })
}

export function useRemoveStaffAlert() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (type: NotificationType) => staffAlertsApi.remove(type),
    onSuccess: () => {
      toast.success('Alert turned off')
      qc.invalidateQueries({ queryKey: queryKeys.staffAlerts.all })
    },
    onError: (error) => toast.error('Could not turn the alert off', { description: extractErrorMessage(error) }),
  })
}
