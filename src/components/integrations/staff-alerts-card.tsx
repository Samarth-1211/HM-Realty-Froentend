import { useState } from 'react'
import { AlertTriangle, BellRing, Check, Loader2, Pencil } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import { Field, Input, Label } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { extractErrorMessage } from '@/lib/api-client'
import {
  useApprovedTemplates,
  useRemoveStaffAlert,
  useSaveStaffAlert,
  useStaffAlerts,
} from '@/hooks/queries/use-staff-alerts'
import type { ApprovedTemplate, StaffAlert, StaffAlertParameter } from '@/api/staff-alerts.api'
import type { NotificationType } from '@/types'

/** Plain-English names for the alerts, with roughly how often each one fires. */
const ALERT_LABELS: Record<string, { title: string; hint: string }> = {
  LEAD_CONVERTED: { title: 'A lead is won', hint: 'Admins, the closer and their Manager' },
  SITE_VISIT_SCHEDULED: { title: 'A site visit is booked', hint: 'Admins and the Manager' },
  TARGET_ACHIEVED: { title: 'Someone hits their target', hint: 'The employee, their Manager and Admins' },
  LEAD_STALE: { title: 'A lead has been sitting untouched', hint: 'Whoever holds it, their Manager and Admins' },
  TARGET_MISSED: { title: 'A target period ends unmet', hint: 'The employee, their Manager and Admins' },
  TARGET_WARNING: { title: 'A manager warns them about a target', hint: 'The employee' },
  LEAD_ASSIGNED: { title: 'A lead is assigned to them', hint: 'about 42 a day' },
  LEAD_CAPTURED: { title: 'A new lead arrives', hint: 'about 34 a day' },
  TASK_REMINDER: { title: 'A To-Do reminder is due', hint: 'about 25 a day' },
  TASK_ASSIGNED: { title: 'A task is assigned to them', hint: 'several a day' },
  TARGET_BEHIND: { title: 'They fall behind a target', hint: 'occasional' },
}

/** What each source puts in the message, so the picker reads as something other than shouting. */
const SOURCE_LABELS: Record<string, string> = {
  EMPLOYEE_FIRST_NAME: 'Employee first name',
  EMPLOYEE_FULL_NAME: 'Employee full name',
  ALERT_TITLE: 'Alert heading',
  ALERT_MESSAGE: 'Alert text',
  LEAD_NAME: 'Lead name',
  LEAD_PHONE: 'Lead phone',
  LEAD_NUMBER: 'Lead number (LD-000123)',
  TASK_TITLE: 'Task title',
  TASK_DUE: 'Task due date and time',
  ORG_NAME: 'Organization name',
  TEXT: 'Fixed text I type below',
}

/**
 * Which CRM notifications an organization's own staff also receive on
 * WhatsApp. Each one is sent as an approved template, because Meta only
 * allows free-form messages within 24 hours of someone writing to you — and
 * staff never write to the business number.
 */
export function StaffAlertsCard() {
  const { data, isLoading } = useStaffAlerts()
  const [editing, setEditing] = useState<StaffAlert | null>(null)
  const [showEveryday, setShowEveryday] = useState(false)
  const removeAlert = useRemoveStaffAlert()

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <Spinner />
      </div>
    )
  }
  if (!data) return null

  const { readiness } = data
  const liveCount = data.alerts.filter((a) => a.configured && a.enabled).length

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
            <BellRing className="size-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-800">WhatsApp alerts for your team</p>
            <p className="mt-0.5 text-xs text-slate-500">
              Send your own staff their CRM alerts on WhatsApp, as well as the bell and email.
            </p>
          </div>
        </div>
        <Badge variant={liveCount > 0 ? 'success' : 'neutral'}>
          {liveCount > 0 ? `${liveCount} on` : 'Off'}
        </Badge>
      </div>

      {!readiness.whatsappConnected && (
        <p className="mb-3 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800">
          <AlertTriangle className="mt-px size-3.5 shrink-0" />
          Connect a WhatsApp Business number above first — nothing can be sent until then.
        </p>
      )}
      {readiness.unreachable.length > 0 && (
        <p className="mb-3 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800">
          <AlertTriangle className="mt-px size-3.5 shrink-0" />
          <span>
            {readiness.unreachable.length} of {readiness.staffCount} people have no usable WhatsApp number and will be
            skipped: {readiness.unreachable.map((u) => u.name).join(', ')}. Add their mobile number on the Users page.
          </span>
        </p>
      )}

      <AlertList
        heading="Major moments"
        caption="A few a day at most — the ones worth a message away from the desk."
        alerts={data.alerts.filter((a) => a.major)}
        onEdit={setEditing}
        onRemove={(type) => removeAlert.mutate(type)}
        removing={removeAlert.isPending}
      />

      <button
        type="button"
        onClick={() => setShowEveryday((v) => !v)}
        className="mt-4 text-xs font-medium text-slate-500 hover:text-slate-700"
      >
        {showEveryday ? 'Hide' : 'Show'} everyday updates ({data.alerts.filter((a) => !a.major).length}) — usually too
        frequent for WhatsApp
      </button>
      {showEveryday && (
        <AlertList
          heading="Everyday updates"
          caption="These run at dozens a day. The bell, the push alert and email already carry them."
          alerts={data.alerts.filter((a) => !a.major)}
          onEdit={setEditing}
          onRemove={(type) => removeAlert.mutate(type)}
          removing={removeAlert.isPending}
        />
      )}

      {editing && (
        <StaffAlertModal alert={editing} sources={data.sources} onClose={() => setEditing(null)} />
      )}
    </div>
  )
}

/** One group of alerts — the major moments, or the everyday traffic. */
function AlertList({
  heading,
  caption,
  alerts,
  onEdit,
  onRemove,
  removing,
}: {
  heading: string
  caption: string
  alerts: StaffAlert[]
  onEdit: (alert: StaffAlert) => void
  onRemove: (type: NotificationType) => void
  removing: boolean
}) {
  if (alerts.length === 0) return null
  return (
    <div className="mt-4 first:mt-0">
      <p className="text-xs font-semibold text-slate-700">{heading}</p>
      <p className="mb-1 text-xs text-slate-500">{caption}</p>
      <ul className="flex flex-col divide-y divide-slate-100">
        {alerts.map((alert) => (
          <li key={alert.type} className="flex items-center justify-between gap-3 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-sm text-slate-800">
                {ALERT_LABELS[alert.type]?.title ?? alert.type}
              </p>
              <p className="truncate text-xs text-slate-500">
                {alert.configured && alert.templateName ? (
                  <>
                    Template <span className="font-medium text-slate-600">{alert.templateName}</span> ·{' '}
                    {ALERT_LABELS[alert.type]?.hint}
                  </>
                ) : (
                  <>Not set up · goes to {ALERT_LABELS[alert.type]?.hint.toLowerCase()}</>
                )}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {alert.configured && alert.enabled && (
                <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                  <Check className="size-3.5" />
                  On
                </span>
              )}
              <Button variant="ghost" onClick={() => onEdit(alert)}>
                <Pencil className="size-3.5" />
                {alert.configured ? 'Change' : 'Set up'}
              </Button>
              {alert.configured && (
                <Button variant="ghost" loading={removing} onClick={() => onRemove(alert.type as NotificationType)}>
                  Turn off
                </Button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Picks the approved template for one alert and says what fills each of its
 * {{variables}}. The list comes from the organization's own WhatsApp account,
 * so there is nothing to type by hand and nothing to get wrong.
 */
function StaffAlertModal({
  alert,
  sources,
  onClose,
}: {
  alert: StaffAlert
  sources: string[]
  onClose: () => void
}) {
  const { data: templates, isLoading, error } = useApprovedTemplates(true)
  const save = useSaveStaffAlert()

  const [picked, setPicked] = useState(
    alert.templateName && alert.templateLanguage ? `${alert.templateName}:${alert.templateLanguage}` : '',
  )
  const [parameters, setParameters] = useState<Record<string, StaffAlertParameter>>(alert.parameters ?? {})

  const template: ApprovedTemplate | undefined = templates?.find((t) => `${t.name}:${t.language}` === picked)

  const setParameter = (key: string, patch: StaffAlertParameter) =>
    setParameters((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }))

  const ready =
    !!template && template.variables.every((key) => parameters[key]?.source || parameters[key]?.text?.trim())

  const submit = () => {
    if (!template) return
    save.mutate(
      {
        type: alert.type,
        enabled: true,
        templateName: template.name,
        templateLanguage: template.language,
        // Only the variables this template actually has, so an old mapping
        // left over from another template can't travel with it.
        parameters: Object.fromEntries(template.variables.map((key) => [key, parameters[key] ?? {}])),
      },
      { onSuccess: onClose },
    )
  }

  return (
    <Modal open onClose={onClose} title={ALERT_LABELS[alert.type]?.title ?? alert.type} subtitle="WhatsApp alert" size="md">
      <div className="flex flex-col gap-4">
        {isLoading && (
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <Loader2 className="size-4 animate-spin" />
            Loading your approved templates from WhatsApp…
          </p>
        )}
        {error && (
          <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700">
            Could not read your templates: {extractErrorMessage(error)}
          </p>
        )}

        {templates && templates.length === 0 && (
          <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800">
            You have no approved templates yet. Create one in WhatsApp Manager (or under Follow-ups → Templates) and
            wait for Meta to approve it — staff alerts can only be sent as templates.
          </p>
        )}

        {templates && templates.length > 0 && (
          <Field>
            <Label>Template</Label>
            <Select value={picked} onChange={(e) => setPicked(e.target.value)}>
              <option value="">Choose an approved template…</option>
              {templates.map((t) => (
                <option key={`${t.name}:${t.language}`} value={`${t.name}:${t.language}`}>
                  {t.name} ({t.language}){t.category ? ` · ${t.category}` : ''}
                </option>
              ))}
            </Select>
          </Field>
        )}

        {template && (
          <>
            <div className="rounded-xl bg-slate-50 p-3 text-sm whitespace-pre-wrap text-slate-700">
              {template.headerText && <p className="mb-1 font-semibold">{template.headerText}</p>}
              <p>{template.body}</p>
              {template.footer && <p className="mt-1 text-xs text-slate-500">{template.footer}</p>}
            </div>

            {template.variables.length === 0 ? (
              <p className="text-xs text-slate-500">This template has no variables — it sends exactly as above.</p>
            ) : (
              <div className="flex flex-col gap-3">
                <p className="text-xs font-medium text-slate-600">What goes in each blank</p>
                {template.variables.map((key) => (
                  <div key={key} className="flex flex-col gap-2 rounded-xl border border-slate-200 p-3">
                    <Label>{`{{${key.split(':')[1]}}} in the ${key.split(':')[0]}`}</Label>
                    <Select
                      value={parameters[key]?.source ?? ''}
                      onChange={(e) => setParameter(key, { source: e.target.value })}
                    >
                      <option value="">Choose…</option>
                      {sources.map((source) => (
                        <option key={source} value={source}>
                          {SOURCE_LABELS[source] ?? source}
                        </option>
                      ))}
                    </Select>
                    <Input
                      placeholder={
                        parameters[key]?.source === 'TEXT' ? 'The text to send' : 'Fallback when this is empty (optional)'
                      }
                      value={parameters[key]?.text ?? ''}
                      onChange={(e) => setParameter(key, { text: e.target.value })}
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={!ready} loading={save.isPending} onClick={submit}>
            Turn on
          </Button>
        </div>
      </div>
    </Modal>
  )
}
