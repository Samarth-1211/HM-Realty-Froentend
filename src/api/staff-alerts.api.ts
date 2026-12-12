import { apiClient } from '@/lib/api-client'
import type { NotificationType } from '@/types'

/** How one {{variable}} of a staff alert's template is filled. */
export interface StaffAlertParameter {
  /** A field of the alert, e.g. EMPLOYEE_FIRST_NAME. Omitted (or TEXT) means fixed text. */
  source?: string
  /** Fixed text, and the fallback when the source is empty for a given alert. */
  text?: string
}

export interface StaffAlert {
  type: NotificationType
  /** A big moment (a deal won, a visit booked) rather than everyday traffic. */
  major: boolean
  configured: boolean
  enabled: boolean
  templateName: string | null
  templateLanguage: string | null
  parameters: Record<string, StaffAlertParameter>
}

/** Why alerts might not arrive even with a template picked. */
export interface StaffAlertReadiness {
  whatsappConnected: boolean
  staffCount: number
  reachableCount: number
  unreachable: { id: string; name: string; role: string; phone: string | null }[]
}

export interface StaffAlertsResponse {
  alerts: StaffAlert[]
  /** Every value a variable may be filled from. */
  sources: string[]
  readiness: StaffAlertReadiness
}

/** An approved template on the organization's WhatsApp account. */
export interface ApprovedTemplate {
  name: string
  language: string
  category: string | null
  headerText: string | null
  body: string
  footer: string | null
  /** Keys that must be mapped, e.g. ["body:1", "body:2"]. */
  variables: string[]
}

export interface UpsertStaffAlertPayload {
  type: NotificationType
  enabled?: boolean
  templateName: string
  templateLanguage: string
  parameters?: Record<string, StaffAlertParameter>
}

const BASE = '/integrations/whatsapp/staff-alerts'

export const staffAlertsApi = {
  list: () => apiClient.get<StaffAlertsResponse>(BASE).then((r) => r.data),

  templates: () => apiClient.get<ApprovedTemplate[]>(`${BASE}/templates`).then((r) => r.data),

  upsert: (payload: UpsertStaffAlertPayload) => apiClient.put(BASE, payload).then((r) => r.data),

  remove: (type: NotificationType) => apiClient.delete(`${BASE}/${type}`).then((r) => r.data),
}
