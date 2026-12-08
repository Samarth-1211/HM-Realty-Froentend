import { useState, type ReactNode } from 'react'
import { Link, useCanGoBack, useParams, useNavigate, useRouter } from '@tanstack/react-router'
import {
  ArrowLeft,
  Calendar,
  CheckSquare,
  Clock,
  Contact,
  Eye,
  FileSpreadsheet,
  Flame,
  FolderKanban,
  Mail,
  MapPin,
  Megaphone,
  NotebookPen,
  Pencil,
  Phone,
  Ruler,
  Tag,
  Target,
  ThumbsDown,
  Trash2,
  User,
  UserPlus,
  UserRound,
  Wallet,
  Repeat,
} from 'lucide-react'
import { Card, CardBody, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PageLoader } from '@/components/ui/spinner'
import { LeadStatusBadge } from '@/components/leads/lead-status-badge'
import { LeadStatusControl } from '@/components/leads/lead-status-control'
import { AssignLeadModal } from '@/components/leads/assign-lead-modal'
import { WhatsAppChatPanel } from '@/components/leads/whatsapp-chat-panel'
import { FollowUpModal } from '@/components/leads/follow-up-modal'
import { getRemarkHistory, RemarkHistory } from '@/components/leads/remark-history'
import { DeleteLeadDialog } from '@/components/leads/delete-lead-dialog'
import { LeadEditModal } from '@/components/leads/lead-edit-modal'
import { LeadChannelBadge } from '@/components/leads/lead-channel-badge'
import { ReEnquiryBadge } from '@/components/leads/re-enquiry-badge'
import { canEditLeadRecord, canManageLeadRecord, uploaderRoleLabel } from '@/lib/lead-channel'
import { TaskFormModal } from '@/components/tasks/task-form-modal'
import { ShareToLeadModal } from '@/components/leads/share-to-lead-modal'
import { SiteVisitsCard } from '@/components/leads/site-visits-card'
import { WhatsAppGlyph } from '@/components/integrations/whatsapp-mark'
import { useLead } from '@/hooks/queries/use-leads'
import { useAuthStore } from '@/store/auth-store'
import {
  ASSIGNER_ROLES,
  BOOKING_STATUS_COLORS,
  BOOKING_STATUS_LABELS,
  LEAD_PROGRESS_STAGE_LABELS,
  LEAD_PURPOSE_LABELS,
  LEAD_TEMPERATURE_COLORS,
  LEAD_TEMPERATURE_LABELS,
  VISIT_STATUS_COLORS,
  VISIT_STATUS_LABELS,
} from '@/lib/constants'
import { LeadIntakeChannel, LeadStatus, UserRole } from '@/types'
import { formatCurrency, formatDate, formatDateTime, formatEnumLabel, formatLeadBudget, formatLeadNumber, formatLeadPlotSize } from '@/lib/utils'

const ACTIVITY_LABELS: Record<string, string> = {
  CREATED: 'Lead created',
  STATUS_UPDATED: 'Status updated',
  ASSIGNED: 'Assigned',
  REASSIGNED: 'Reassigned',
  NOTE_ADDED: 'Note added',
  RE_ENQUIRED: 'Enquired again',
  DETAILS_UPDATED: 'Details edited',
}

export function LeadDetailPage() {
  const { leadId } = useParams({ from: '/_app/leads/$leadId' })
  const navigate = useNavigate()
  const router = useRouter()
  const canGoBack = useCanGoBack()
  // Back to wherever the lead was opened from — the same page of the list, not its first.
  const goBack = () => (canGoBack ? router.history.back() : navigate({ to: '/leads' }))
  const currentUser = useAuthStore((s) => s.user)
  const { data: lead, isLoading } = useLead(leadId)
  const [assignOpen, setAssignOpen] = useState(false)
  const [taskOpen, setTaskOpen] = useState(false)
  const [followUpOpen, setFollowUpOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)

  if (isLoading || !lead) return <PageLoader label="Loading lead…" />

  // Opened only to follow it — a lead the user handed to someone else, or one
  // interested in a project they're on: nothing here can be changed.
  const viewOnly = !!lead.viewOnly
  const canAssign = !viewOnly && !!currentUser && ASSIGNER_ROLES.includes(currentUser.role)

  // Delete — Admins: any lead. Managers: manually added / Excel-uploaded leads in their team.
  const canManage = !viewOnly && canManageLeadRecord(currentUser, lead)
  // Edit — the same people, plus whoever the lead is assigned to.
  const canEdit = !viewOnly && canEditLeadRecord(currentUser, lead)

  const canChangeStatus =
    !viewOnly &&
    !!currentUser &&
    (currentUser.id === lead.assignedToId ||
      (currentUser.role === UserRole.MANAGER && lead.assignedTo?.managerId === currentUser.id) ||
      currentUser.role === UserRole.ADMIN ||
      currentUser.role === UserRole.SUPER_ADMIN)
  const ownerName = lead.assignedTo ? `${lead.assignedTo.firstName} ${lead.assignedTo.lastName}` : null

  const infoRows = [
    {
      icon: User,
      label: 'Assigned to',
      value: lead.assignedTo ? `${lead.assignedTo.firstName} ${lead.assignedTo.lastName}` : 'Unassigned',
    },
    { icon: Phone, label: 'Phone', value: lead.phone || 'No phone number — check the portal for it' },
    ...((lead.alternatePhones ?? []).length
      ? [{ icon: Phone, label: 'Other numbers', value: lead.alternatePhones.join(', ') }]
      : []),
    { icon: Mail, label: 'Email', value: lead.email ?? '—' },
    { icon: FolderKanban, label: 'Project', value: lead.project?.name ?? '—' },
    ...((lead.interestedProjects ?? []).length
      ? [{ icon: FolderKanban, label: 'Also interested in', value: lead.interestedProjects!.map((p) => p.name).join(', ') }]
      : []),
    { icon: Tag, label: 'Property interest', value: lead.propertyInterest ?? '—' },
    { icon: MapPin, label: 'City', value: lead.city ?? '—' },
    { icon: Wallet, label: 'Budget', value: formatLeadBudget(lead) },
    { icon: Calendar, label: 'Received', value: formatDateTime(lead.receivedAt ?? lead.createdAt) },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* Title on its own line on phones; the actions wrap underneath instead of running off-screen. */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex min-w-0 basis-full items-center gap-3 lg:basis-0 lg:flex-1">
          <Button variant="ghost" size="icon" className="shrink-0" onClick={goBack}>
            <ArrowLeft className="size-4" />
          </Button>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-xl font-bold text-slate-900">{lead.fullName}</h2>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm text-slate-500">{formatEnumLabel(lead.source)} lead</p>
              <LeadChannelBadge lead={lead} />
              <ReEnquiryBadge lead={lead} />
              {lead.status === LeadStatus.IN_PROGRESS && lead.progressStage && (
                <Badge variant="brand">
                  {lead.progressStage === 'OTHER' ? lead.progressStageNote : LEAD_PROGRESS_STAGE_LABELS[lead.progressStage]}
                </Badge>
              )}
            </div>
          </div>
        </div>
        {canChangeStatus ? <LeadStatusControl lead={lead} /> : <LeadStatusBadge status={lead.status} />}
        {canAssign && (
          <Button size="sm" variant="secondary" onClick={() => setAssignOpen(true)}>
            <UserPlus className="size-4" />
            Assign
          </Button>
        )}
        {!viewOnly && (
          <>
            <Button size="sm" variant="outline" onClick={() => setTaskOpen(true)}>
              <CheckSquare className="size-4" />
              Add Task
            </Button>
            <Button size="sm" variant="outline" onClick={() => setShareOpen(true)} title="Send a project's details or brochure on WhatsApp">
              <WhatsAppGlyph />
              Share project
            </Button>
          </>
        )}
        {canChangeStatus && (
          <Button size="sm" variant="outline" onClick={() => setFollowUpOpen(true)}>
            <NotebookPen className="size-4" />
            Follow-up
          </Button>
        )}
        {canEdit && (
          <Button size="sm" variant="outline" onClick={() => setEditOpen(true)}>
            <Pencil className="size-4" />
            Edit
          </Button>
        )}
        {canManage && (
          <Button size="sm" variant="danger" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="size-4" />
            Delete
          </Button>
        )}
      </div>

      {viewOnly && (
        <div className="flex items-start gap-3 rounded-xl bg-slate-100 p-3.5">
          <Eye className="mt-0.5 size-4 shrink-0 text-slate-500" />
          <p className="text-sm text-slate-600">
            <span className="font-medium text-slate-800">View only.</span> You can follow this lead’s progress here
            {ownerName ? `, but only ${ownerName} and their manager can change it.` : ', but you can’t change it.'}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader title="Lead details" />
          <CardBody className="flex flex-col gap-3">
            {lead.intakeChannel === LeadIntakeChannel.PLATFORM && (
              <div className="flex items-start gap-3 rounded-xl bg-orange-50 p-3">
                <Flame className="mt-0.5 size-4 shrink-0 text-orange-500" />
                <p className="text-sm text-orange-800">
                  Hot lead from {formatEnumLabel(lead.source)} — first assigned to a manager, and can be reassigned
                  from there like any other lead.
                </p>
              </div>
            )}
            {lead.adSource && (
              <div className="flex items-start gap-3 rounded-xl bg-emerald-50 p-3">
                <Megaphone className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-emerald-600">From a Click-to-WhatsApp ad</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-700">{lead.adSource.headline ?? `Ad ${lead.adSource.adId}`}</p>
                  <p className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                    <span>Ad ID {lead.adSource.adId}</span>
                    {lead.adSource.sourceUrl && (
                      <a href={lead.adSource.sourceUrl} target="_blank" rel="noreferrer" className="font-medium text-brand-600 hover:underline">
                        View ad
                      </a>
                    )}
                  </p>
                  {!lead.adSource.projectId && (
                    <p className="mt-1 text-xs text-amber-700">
                      This ad isn’t linked to a project yet.
                      {currentUser?.role === UserRole.ADMIN && (
                        <>
                          {' '}
                          <Link to="/whatsapp-ads" className="font-semibold underline">
                            Link it on WhatsApp Ads
                          </Link>
                        </>
                      )}
                    </p>
                  )}
                </div>
              </div>
            )}
            {(lead.isReEnquiry || lead.reEnquiries?.length > 0) && (
              <div className="flex items-start gap-3 rounded-xl bg-sky-50 p-3">
                <Repeat className="mt-0.5 size-4 shrink-0 text-sky-500" />
                <div className="flex flex-col gap-1">
                  {lead.isReEnquiry && (
                    <>
                      <p className="text-xs font-medium text-sky-600">Re-enquiry — this number was already in the CRM</p>
                      {lead.previousLead ? (
                        <p className="text-sm text-slate-700">
                          Earlier lead{' '}
                          <Link
                            to="/leads/$leadId"
                            params={{ leadId: lead.previousLead.id }}
                            className="font-medium text-brand-600 hover:underline"
                          >
                            {formatLeadNumber(lead.previousLead.leadNumber)}
                          </Link>{' '}
                          · {formatEnumLabel(lead.previousLead.source)} · {formatEnumLabel(lead.previousLead.status)} ·{' '}
                          {formatDate(lead.previousLead.createdAt)}
                        </p>
                      ) : (
                        <p className="text-sm text-slate-700">The earlier lead has since been deleted.</p>
                      )}
                    </>
                  )}
                  {lead.reEnquiries?.length > 0 && (
                    <>
                      <p className="text-xs font-medium text-sky-600">Enquired again later</p>
                      {lead.reEnquiries.map((r) => (
                        <p key={r.id} className="text-sm text-slate-700">
                          <Link to="/leads/$leadId" params={{ leadId: r.id }} className="font-medium text-brand-600 hover:underline">
                            {formatLeadNumber(r.leadNumber)}
                          </Link>{' '}
                          · {formatEnumLabel(r.source)} · {formatEnumLabel(r.status)} · {formatDate(r.createdAt)}
                        </p>
                      ))}
                    </>
                  )}
                </div>
              </div>
            )}
            {lead.intakeChannel === LeadIntakeChannel.BULK_UPLOAD && (
              <div className="flex items-start gap-3 rounded-xl bg-violet-50 p-3">
                <FileSpreadsheet className="mt-0.5 size-4 shrink-0 text-violet-500" />
                <div>
                  <p className="text-xs font-medium text-violet-500">Provided by {uploaderRoleLabel(lead)}</p>
                  {lead.importBatch ? (
                    <>
                      <p className="mt-0.5 text-sm font-medium text-slate-700">
                        {lead.importBatch.uploadedBy.firstName} {lead.importBatch.uploadedBy.lastName}
                      </p>
                      <p className="text-xs text-slate-500">
                        Excel upload · {lead.importBatch.fileName} · {formatDate(lead.importBatch.createdAt)}
                      </p>
                    </>
                  ) : (
                    <p className="mt-0.5 text-sm text-slate-700">Excel upload</p>
                  )}
                </div>
              </div>
            )}
            {infoRows.map((row) => (
              <div key={row.label} className="flex items-start gap-3">
                <row.icon className="mt-0.5 size-4 shrink-0 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-400">{row.label}</p>
                  <p className="text-sm font-medium text-slate-700">{row.value}</p>
                </div>
              </div>
            ))}
            {lead.message && (
              <div className="mt-2 rounded-xl bg-slate-50 p-3">
                <p className="text-xs font-medium text-slate-400">Message</p>
                <p className="mt-1 text-sm text-slate-600">{lead.message}</p>
              </div>
            )}
            {lead.referredByName && (
              <div className="mt-2 flex items-start gap-3 rounded-xl bg-brand-50 p-3">
                <UserRound className="mt-0.5 size-4 shrink-0 text-brand-500" />
                <div>
                  <p className="text-xs font-medium text-brand-500">Referred by</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-700">{lead.referredByName}</p>
                  {lead.referredByPhone && <p className="text-xs text-slate-500">{lead.referredByPhone}</p>}
                  {lead.referredByEmail && <p className="text-xs text-slate-500">{lead.referredByEmail}</p>}
                </div>
              </div>
            )}
          </CardBody>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader title="Activity timeline" subtitle="Full history for this lead" />
          <CardBody>
            {lead.activityLogs.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-10 text-center">
                <Contact className="size-8 text-slate-300" />
                <p className="text-sm text-slate-400">No activity recorded yet.</p>
              </div>
            ) : (
              <ol className="relative flex flex-col gap-6 pl-5 before:absolute before:left-[7px] before:top-1 before:h-[calc(100%-8px)] before:w-px before:bg-slate-100">
                {lead.activityLogs.map((log) => (
                  <li key={log.id} className="relative">
                    <span className="absolute -left-5 top-0.5 flex size-3.5 items-center justify-center rounded-full bg-brand-500 ring-4 ring-brand-100" />
                    <p className="text-sm font-semibold text-slate-800">
                      {ACTIVITY_LABELS[log.type] ?? formatEnumLabel(log.type)}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-500">{log.description}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="size-3" />
                      {formatDateTime(log.createdAt)}
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="Follow-up & booking"
          subtitle="Contact cadence, site visit, objections, and booking status"
          action={
            canChangeStatus && (
              <Button size="sm" variant="ghost" onClick={() => setFollowUpOpen(true)}>
                <NotebookPen className="size-4" />
                Edit
              </Button>
            )
          }
        />
        <CardBody>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            <FollowUpStat icon={Flame} label="Temperature">
              {lead.leadTemperature ? (
                <Badge className={LEAD_TEMPERATURE_COLORS[lead.leadTemperature]}>{LEAD_TEMPERATURE_LABELS[lead.leadTemperature]}</Badge>
              ) : (
                '—'
              )}
            </FollowUpStat>
            <FollowUpStat icon={Tag} label="Purpose" value={lead.purpose ? LEAD_PURPOSE_LABELS[lead.purpose] : '—'} />
            <FollowUpStat
              icon={Ruler}
              label="Plot size"
              value={lead.plotSizeSqFt != null ? `${formatLeadPlotSize(lead)} sq ft` : '—'}
            />
            <FollowUpStat icon={Clock} label="Last contacted" value={formatDateTime(lead.lastContactedAt)} />
            <FollowUpStat icon={Calendar} label="Next follow-up" value={formatDateTime(lead.nextFollowUpAt)} />
            <FollowUpStat icon={Calendar} label="Site visit date" value={formatDateTime(lead.siteVisitDate)} />
            <FollowUpStat icon={Target} label="Visit status">
              {lead.visitStatus ? (
                <Badge className={VISIT_STATUS_COLORS[lead.visitStatus]}>{VISIT_STATUS_LABELS[lead.visitStatus]}</Badge>
              ) : (
                '—'
              )}
            </FollowUpStat>
            <FollowUpStat icon={Target} label="Booking probability" value={lead.bookingProbability != null ? `${lead.bookingProbability}%` : '—'} />
            <FollowUpStat icon={Wallet} label="Booking status">
              {lead.bookingStatus ? (
                <Badge className={BOOKING_STATUS_COLORS[lead.bookingStatus]}>{BOOKING_STATUS_LABELS[lead.bookingStatus]}</Badge>
              ) : (
                '—'
              )}
            </FollowUpStat>
            <FollowUpStat icon={Wallet} label="Booking value" value={lead.bookingValue ? formatCurrency(lead.bookingValue) : '—'} />
          </div>
          {lead.mainObjection && (
            <div className="mt-4 flex items-start gap-3 rounded-xl bg-amber-50 p-3">
              <ThumbsDown className="mt-0.5 size-4 shrink-0 text-amber-500" />
              <div>
                <p className="text-xs font-medium text-amber-600">Main objection</p>
                <p className="mt-0.5 text-sm text-slate-700">{lead.mainObjection}</p>
              </div>
            </div>
          )}
          {lead.lostNurtureReason && (
            <div className="mt-3 rounded-xl bg-rose-50 p-3">
              <p className="text-xs font-medium text-rose-600">Lost / nurture reason</p>
              <p className="mt-0.5 text-sm text-slate-700">{lead.lostNurtureReason}</p>
            </div>
          )}
          {getRemarkHistory(lead.activityLogs).length > 0 ? (
            <div className="mt-4">
              <RemarkHistory logs={lead.activityLogs} currentRemarks={lead.remarks} />
            </div>
          ) : lead.remarks && (
            <div className="mt-3 rounded-xl bg-slate-50 p-3">
              <p className="text-xs font-medium text-slate-400">Remarks</p>
              <p className="mt-0.5 text-sm text-slate-700">{lead.remarks}</p>
            </div>
          )}
        </CardBody>
      </Card>

      <SiteVisitsCard leadId={lead.id} />

      {!viewOnly && (lead.source === 'WHATSAPP' || lead._count.whatsappMessages > 0) && (
        <Card>
          <CardHeader title="WhatsApp conversation" subtitle="Full chat history with this lead — reply directly from here" />
          <CardBody>
            <WhatsAppChatPanel leadId={lead.id} />
          </CardBody>
        </Card>
      )}

      <AssignLeadModal
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        lead={lead}
        onHandedOver={goBack}
      />
      <TaskFormModal open={taskOpen} onClose={() => setTaskOpen(false)} lead={{ id: lead.id, fullName: lead.fullName }} />
      <ShareToLeadModal open={shareOpen} onClose={() => setShareOpen(false)} lead={lead} />
      {canChangeStatus && <FollowUpModal open={followUpOpen} onClose={() => setFollowUpOpen(false)} lead={lead} />}
      {editOpen && <LeadEditModal lead={lead} onClose={() => setEditOpen(false)} />}
      {deleteOpen && (
        <DeleteLeadDialog lead={lead} onClose={() => setDeleteOpen(false)} onDeleted={goBack} />
      )}
    </div>
  )
}

function FollowUpStat({
  icon: Icon,
  label,
  value,
  children,
}: {
  icon: typeof Flame
  label: string
  value?: string
  children?: ReactNode
}) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="mt-0.5 size-4 shrink-0 text-slate-400" />
      <div>
        <p className="text-xs text-slate-400">{label}</p>
        <div className="mt-0.5 text-sm font-medium text-slate-700">{value ?? children}</div>
      </div>
    </div>
  )
}
