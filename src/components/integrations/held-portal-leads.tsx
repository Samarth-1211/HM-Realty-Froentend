import { useState } from 'react'
import { AlertTriangle, RotateCcw, X } from 'lucide-react'
import { Card, CardBody, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { useDismissHeldPortalLead, useHeldPortalLeads, useRetryHeldPortalLead } from '@/hooks/queries/use-lead-deliveries'
import type { HeldPortalLead } from '@/api/lead-deliveries.api'
import { PLATFORM_CATALOG } from '@/lib/platform-catalog'
import { formatDateTime, formatEnumLabel } from '@/lib/utils'

const platformLabel = (platform: string) => PLATFORM_CATALOG.find((p) => p.value === platform)?.label ?? formatEnumLabel(platform)

/** The name / phone / email a portal sent, as far as they can be read. */
function whoSent(payload: unknown): string {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return 'Unreadable data'
  const p = payload as Record<string, unknown>
  const text = (v: unknown) => (typeof v === 'string' || typeof v === 'number' ? String(v).trim() : '')
  const parts = [text(p.fullName), text(p.phone), text(p.email)].filter(Boolean)
  return parts.length > 0 ? parts.join(' · ') : 'No name or phone'
}

/**
 * Portal leads that could not be saved — kept so none is lost. Shown on the
 * Integrations page (Admins only) when there are any: retry once the cause
 * is fixed, or dismiss.
 */
export function HeldPortalLeads() {
  const { data: held = [] } = useHeldPortalLeads()
  const retry = useRetryHeldPortalLead()
  const dismiss = useDismissHeldPortalLead()
  const [open, setOpen] = useState<string | null>(null)
  const [dismissing, setDismissing] = useState<HeldPortalLead | null>(null)

  if (held.length === 0) return null

  return (
    <Card id="leads-not-saved" className="mb-8 border-amber-200">
      <CardHeader
        title={
          <span className="flex items-center gap-2">
            <AlertTriangle className="size-4 text-amber-500" />
            Leads not saved ({held.length})
          </span>
        }
        subtitle="Portals sent these, but they couldn’t be added to the CRM. Fix the reason shown, then retry — nothing here is lost."
      />
      <CardBody className="flex flex-col divide-y divide-slate-100 p-0">
        {held.map((d) => (
          <div key={d.id} className="flex flex-col gap-2 px-5 py-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-800">
                  {platformLabel(d.platform)} · {whoSent(d.payload)}
                </p>
                <p className="text-xs text-slate-500">
                  Received {formatDateTime(d.receivedAt)}
                  {d.attempts > 1 ? ` · tried ${d.attempts} times` : ''}
                </p>
                {d.error && <p className="mt-1 text-xs text-amber-700">{d.error}</p>}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => setOpen(open === d.id ? null : d.id)}>
                  {open === d.id ? 'Hide data' : 'View data'}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={!d.integration.isActive || retry.isPending}
                  title={d.integration.isActive ? undefined : `Switch the ${platformLabel(d.platform)} integration on first`}
                  onClick={() => retry.mutate(d.id)}
                >
                  <RotateCcw className="size-3.5" />
                  Retry
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setDismissing(d)}>
                  <X className="size-3.5" />
                  Dismiss
                </Button>
              </div>
            </div>
            {open === d.id && (
              <pre className="max-h-60 overflow-auto rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                {JSON.stringify(d.payload, null, 2)}
              </pre>
            )}
          </div>
        ))}
      </CardBody>

      {dismissing && (
        <ConfirmDialog
          open
          onClose={() => setDismissing(null)}
          title="Dismiss this lead?"
          description={`${whoSent(dismissing.payload)} from ${platformLabel(dismissing.platform)} will not be added to the CRM. Only dismiss it if it isn’t a real lead or you’ve added it by hand.`}
          confirmLabel="Dismiss"
          variant="danger"
          loading={dismiss.isPending}
          onConfirm={() => dismiss.mutate(dismissing.id, { onSuccess: () => setDismissing(null) })}
        />
      )}
    </Card>
  )
}
