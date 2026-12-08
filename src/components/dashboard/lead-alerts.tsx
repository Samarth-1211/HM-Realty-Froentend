import type { ReactNode } from 'react'
import { AlertTriangle, PlugZap, UserX } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button-link'
import { useLeadAlerts } from '@/hooks/queries/use-lead-deliveries'
import { PLATFORM_CATALOG } from '@/lib/platform-catalog'
import { formatDateTime, formatEnumLabel } from '@/lib/utils'

const platformLabel = (platform: string) => PLATFORM_CATALOG.find((p) => p.value === platform)?.label ?? formatEnumLabel(platform)
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

/**
 * The Admin dashboard's "act on this so no lead is lost" alerts: open leads
 * nobody has, portal leads that couldn't be saved, and active portals that
 * have gone quiet. Renders nothing when all is well.
 */
export function LeadAlerts() {
  const { data } = useLeadAlerts()
  if (!data) return null

  const { unassignedLeads, heldPortalLeads, quietIntegrations, quietAfterHours } = data
  if (unassignedLeads.count === 0 && heldPortalLeads.count === 0 && quietIntegrations.length === 0) return null

  return (
    <div className="flex flex-col gap-3">
      {heldPortalLeads.count > 0 && (
        <Alert
          tone="rose"
          icon={AlertTriangle}
          title={`${plural(heldPortalLeads.count, 'portal lead', 'portal leads')} couldn’t be saved`}
          detail="They are kept safe — check the reason and retry them on the Integrations page."
          action={
            <ButtonLink to="/integrations" hash="leads-not-saved" variant="danger" size="sm">
              Review
            </ButtonLink>
          }
        />
      )}
      {unassignedLeads.count > 0 && (
        <Alert
          tone="amber"
          icon={UserX}
          title={`${plural(unassignedLeads.count, 'open lead has', 'open leads have')} nobody assigned`}
          detail={
            unassignedLeads.oldestAt
              ? `Oldest waiting since ${formatDateTime(unassignedLeads.oldestAt)}. Usually the project’s managers were away, or a WhatsApp ad isn’t linked to a project.`
              : undefined
          }
          action={
            <ButtonLink to="/leads" search={{ unassigned: true }} variant="secondary" size="sm">
              Assign them
            </ButtonLink>
          }
        />
      )}
      {quietIntegrations.map((i) => (
        <Alert
          key={i.id}
          tone="slate"
          icon={PlugZap}
          title={`${platformLabel(i.platform)} hasn’t sent a lead in over ${Math.round(quietAfterHours / 24)} days`}
          detail={
            i.lastReceivedAt
              ? `Last lead ${formatDateTime(i.lastReceivedAt)}. Check with the portal that leads are still being sent to the CRM.`
              : 'No lead has arrived since it was connected. Check with the portal that the webhook is set up.'
          }
          action={
            <ButtonLink to="/integrations" variant="secondary" size="sm">
              Integrations
            </ButtonLink>
          }
        />
      ))}
    </div>
  )
}

function Alert({
  tone,
  icon: Icon,
  title,
  detail,
  action,
}: {
  tone: 'rose' | 'amber' | 'slate'
  icon: typeof AlertTriangle
  title: string
  detail?: string
  action: ReactNode
}) {
  const tones = {
    rose: 'border-rose-200 bg-rose-50 text-rose-600',
    amber: 'border-amber-200 bg-amber-50 text-amber-600',
    slate: 'border-slate-200 bg-slate-50 text-slate-500',
  }
  return (
    <div className={`flex flex-wrap items-center gap-3 rounded-2xl border px-4 py-3 ${tones[tone]}`}>
      <Icon className="size-5 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        {detail && <p className="text-xs text-slate-600">{detail}</p>}
      </div>
      {action}
    </div>
  )
}
