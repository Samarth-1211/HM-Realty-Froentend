import { Repeat, UserRound } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { ROLE_LABELS } from '@/lib/constants'
import { formatDate, formatEnumLabel, formatLeadNumber } from '@/lib/utils'
import { LeadStatus, UserRole, type LeadReEnquirySummary, type LeadWithActivity } from '@/types'

/** The same person's other enquiries are worth calling out once they went somewhere. */
const CLOSED_STATUSES: string[] = [LeadStatus.CONVERTED, LeadStatus.LOST]

/**
 * One earlier/later enquiry: which lead it was, where it got to, and — the
 * reason this is here at all — who was handling it, so a repeat enquiry can be
 * given to someone else on purpose rather than by accident.
 */
function EnquiryLine({ enquiry }: { enquiry: LeadReEnquirySummary }) {
  const handler = enquiry.assignedTo
  return (
    <div className="text-sm text-slate-700">
      <span>
        <Link
          to="/leads/$leadId"
          params={{ leadId: enquiry.id }}
          className="font-medium text-brand-600 hover:underline"
        >
          {formatLeadNumber(enquiry.leadNumber)}
        </Link>{' '}
        · {formatEnumLabel(enquiry.source)} ·{' '}
        <span className={CLOSED_STATUSES.includes(enquiry.status) ? 'font-medium' : undefined}>
          {formatEnumLabel(enquiry.status)}
        </span>{' '}
        · came in {formatDate(enquiry.createdAt)}
      </span>
      <span className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
        <UserRound className="size-3 shrink-0" />
        {handler ? (
          <>
            Was with{' '}
            <span className="font-medium text-slate-700">
              {handler.firstName} {handler.lastName}
            </span>
            <span>({ROLE_LABELS[handler.role as UserRole] ?? handler.role})</span>
            {!handler.isActive && <span className="text-slate-400">· no longer active</span>}
            {enquiry.assignedAt && <span>· since {formatDate(enquiry.assignedAt)}</span>}
          </>
        ) : (
          'Was never assigned to anyone'
        )}
      </span>
    </div>
  )
}

/**
 * The person's enquiry history on the lead detail page: the enquiry this one
 * repeats, and any that came after it. Renders nothing for a lead that is the
 * only enquiry from its number.
 */
export function EnquiryHistory({ lead }: { lead: LeadWithActivity }) {
  const later = lead.reEnquiries ?? []
  if (!lead.isReEnquiry && later.length === 0) return null

  return (
    <div className="flex items-start gap-3 rounded-xl bg-sky-50 p-3">
      <Repeat className="mt-0.5 size-4 shrink-0 text-sky-500" />
      <div className="flex flex-col gap-2">
        {lead.isReEnquiry && (
          <div className="flex flex-col gap-1">
            <p className="text-xs font-medium text-sky-600">
              Enquired before — this number was already in the CRM
            </p>
            {lead.previousLead ? (
              <EnquiryLine enquiry={lead.previousLead} />
            ) : (
              <p className="text-sm text-slate-700">The earlier lead has since been deleted.</p>
            )}
          </div>
        )}
        {later.length > 0 && (
          <div className="flex flex-col gap-1">
            <p className="text-xs font-medium text-sky-600">
              Enquired again {later.length > 1 ? `${later.length} times ` : ''}later
            </p>
            {later.map((enquiry) => (
              <EnquiryLine key={enquiry.id} enquiry={enquiry} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
