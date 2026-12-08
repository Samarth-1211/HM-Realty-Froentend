import { Contact } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'
import type { Lead } from '@/types'
import { DataTable, type Column } from '@/components/ui/data-table'
import { LeadStatusBadge } from '@/components/leads/lead-status-badge'
import { formatDateTime, formatEnumLabel } from '@/lib/utils'

/** Clicking a row opens that lead. */
export function RecentLeadsTable({ leads, isLoading }: { leads: Lead[]; isLoading?: boolean }) {
  const navigate = useNavigate()
  const columns: Column<Lead>[] = [
    {
      key: 'name',
      header: 'Lead',
      render: (l) => (
        <div>
          <p className="font-medium text-slate-800">{l.fullName}</p>
          <p className="text-xs text-slate-400">{l.phone || 'No phone'}</p>
        </div>
      ),
    },
    {
      key: 'source',
      header: 'Source',
      render: (l) => <span className="text-slate-500">{formatEnumLabel(l.source)}</span>,
    },
    { key: 'status', header: 'Status', render: (l) => <LeadStatusBadge status={l.status} /> },
    {
      key: 'assignedTo',
      header: 'Assigned To',
      render: (l) =>
        l.assignedTo ? (
          <span className="text-slate-600">
            {l.assignedTo.firstName} {l.assignedTo.lastName}
          </span>
        ) : (
          <span className="text-slate-400">Unassigned</span>
        ),
    },
    {
      key: 'created',
      header: 'Received',
      render: (l) => <span className="text-slate-400">{formatDateTime(l.createdAt)}</span>,
    },
  ]

  return (
    <DataTable
      columns={columns}
      data={leads}
      isLoading={isLoading}
      rowKey={(l) => l.id}
      onRowClick={(l) => navigate({ to: '/leads/$leadId', params: { leadId: l.id } })}
      emptyIcon={Contact}
      emptyTitle="No leads yet"
      emptyDescription="New leads will show up here as soon as they come in."
    />
  )
}
