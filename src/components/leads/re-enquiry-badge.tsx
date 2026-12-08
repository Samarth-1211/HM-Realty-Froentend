import { Repeat } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { formatLeadNumber } from '@/lib/utils'
import type { Lead } from '@/types'

/**
 * Marks a lead saved from a number that was already in the CRM — the person
 * enquired again. Renders nothing for a first enquiry.
 */
export function ReEnquiryBadge({ lead }: { lead: Pick<Lead, 'isReEnquiry' | 'previousLead'> }) {
  if (!lead.isReEnquiry) return null
  const title = lead.previousLead
    ? `Enquired before — earlier lead ${formatLeadNumber(lead.previousLead.leadNumber)}`
    : 'Enquired before — this number was already in the CRM'
  return (
    <span title={title}>
      <Badge className="whitespace-nowrap bg-sky-50 text-sky-700 ring-sky-600/20">
        <Repeat className="size-3" />
        Re-enquiry
      </Badge>
    </span>
  )
}
