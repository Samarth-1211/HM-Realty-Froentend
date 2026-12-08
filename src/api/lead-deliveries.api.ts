import { apiClient } from '@/lib/api-client'
import type { LeadSource } from '@/types'

/** A lead a portal sent that could not be saved — kept for an Admin to retry or dismiss. */
export interface HeldPortalLead {
  id: string
  platform: LeadSource
  /** Exactly what the portal sent for this lead. */
  payload: unknown
  status: 'RECEIVED' | 'PROCESSED' | 'FAILED' | 'DISMISSED'
  error: string | null
  leadId: string | null
  attempts: number
  receivedAt: string
  processedAt: string | null
  integration: { id: string; isActive: boolean }
}

/** GET /lead-alerts — what an Admin should act on so no lead slips through. */
export interface LeadAlerts {
  unassignedLeads: { count: number; oldestAt: string | null }
  heldPortalLeads: { count: number; latestAt: string | null }
  quietIntegrations: { id: string; platform: LeadSource; lastReceivedAt: string | null; createdAt: string }[]
  quietAfterHours: number
}

export const leadDeliveriesApi = {
  listHeld: () => apiClient.get<HeldPortalLead[]>('/lead-deliveries').then((r) => r.data),
  retry: (id: string) =>
    apiClient.post<{ status: string; leadId?: string }>(`/lead-deliveries/${id}/retry`).then((r) => r.data),
  dismiss: (id: string) => apiClient.post(`/lead-deliveries/${id}/dismiss`).then((r) => r.data),
  alerts: () => apiClient.get<LeadAlerts>('/lead-alerts').then((r) => r.data),
}
