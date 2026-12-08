import { useMemo, useState } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { Contact, FileSpreadsheet, ListChecks, Pencil, Plus, Trash2, UserPlus, X } from 'lucide-react'
import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { DataTable, type Column } from '@/components/ui/data-table'
import { Select } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Pagination } from '@/components/ui/pagination'
import { Tabs } from '@/components/ui/tabs'
import { LeadNextStep, LeadProjectsCell, LeadStageBadge, ViewOnlyTag } from '@/components/leads/lead-cells'
import {
  LeadCountsBar,
  LocationFilterSelect,
  ProjectFilterSelect,
  useLeadProjectLocationCounts,
} from '@/components/leads/lead-project-location-filter'
import { HandedOverLeadsTable } from '@/components/leads/handed-over-leads-table'
import { LeadFormModal } from '@/components/leads/lead-form-modal'
import { AssignLeadModal } from '@/components/leads/assign-lead-modal'
import { DeleteLeadDialog } from '@/components/leads/delete-lead-dialog'
import { BulkDeleteLeadsDialog, type SheetToDelete } from '@/components/leads/bulk-delete-leads-dialog'
import { LeadEditModal } from '@/components/leads/lead-edit-modal'
import { ImportLeadsModal } from '@/components/leads/import-leads-modal'
import { LeadChannelBadge } from '@/components/leads/lead-channel-badge'
import { ReEnquiryBadge } from '@/components/leads/re-enquiry-badge'
import { LeadStatusFilter } from '@/components/leads/lead-status-filter'
import { LeadDateRangeFilter } from '@/components/leads/lead-date-range-filter'
import { useHandedOverLeads, useLeads, useMarkLeadsSeenWhileOpen } from '@/hooks/queries/use-leads'
import { leadProjects, matchesLeadLocation, matchesLeadProject } from '@/lib/lead-view'
import { useAuthStore } from '@/store/auth-store'
import { ASSIGNER_ROLES } from '@/lib/constants'
import {
  canEditLeadRecord,
  canManageLeadRecord,
  LEAD_CHANNEL_LABELS,
  lostLeadsLast,
  matchesLeadDateRange,
  matchesLeadStatusFilter,
  parseLeadStatusFilter,
} from '@/lib/lead-channel'
import { LeadIntakeChannel, LeadSource, LeadStatus, UserRole, type Lead } from '@/types'
import type { LeadsSearch } from '@/router'
import { formatDate, formatDateTime, formatEnumLabel, formatLeadNumber, formatLeadPhones } from '@/lib/utils'

const checkboxClass = 'size-4 cursor-pointer rounded border-slate-300 text-brand-600 focus:ring-brand-500'

export function LeadsPage() {
  const navigate = useNavigate()
  const currentUser = useAuthStore((s) => s.user)
  // Page and filters are kept in the URL, so "back" from a lead returns to the same page.
  const search = useSearch({ from: '/_app/leads' })
  const {
    q = '',
    status = '',
    source = '',
    channel = '',
    sheet = '',
    mine: onlyMine = false,
    unassigned: onlyUnassigned = false,
    from = '',
    to = '',
    project = '',
    location = '',
  } = search
  const setSearch = (changes: LeadsSearch) =>
    navigate({ to: '/leads', search: (prev) => ({ ...prev, ...changes }), replace: true })
  // Bulk selection: the checkboxes only show once "Select" is pressed.
  const [selecting, setSelecting] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [bulkAssignOpen, setBulkAssignOpen] = useState(false)
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false)
  const [sheetToDelete, setSheetToDelete] = useState<SheetToDelete | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [assignLead, setAssignLead] = useState<Lead | null>(null)
  const [deleteLead, setDeleteLead] = useState<Lead | null>(null)
  const [editLead, setEditLead] = useState<Lead | null>(null)
  const pageSize = 10

  // Viewing the list is what "seeing" new leads means — clears the nav dot.
  useMarkLeadsSeenWhileOpen()

  const canAssign = currentUser && ASSIGNER_ROLES.includes(currentUser.role)
  // Managers upload too — like Admins, they choose who the sheet is shared with.
  const canImport = currentUser?.role === UserRole.ADMIN || currentUser?.role === UserRole.MANAGER
  // Managers see their own and their team's leads; hot leads are assigned to them personally.
  const isManager = currentUser?.role === UserRole.MANAGER

  // "Assigned by me" — leads the user handed to someone else — is for those who assign leads.
  const showHanded = !!canAssign && search.view === 'handed'
  const { data: handedLeads = [], isLoading: handedLoading } = useHandedOverLeads(!!canAssign)

  // The backend only filters by status server-side; the other filters and
  // pagination happen client-side since GET /leads returns a plain array.
  // 'shared' adds, view-only, leads interested in a project the user is on the team of.
  const { data: allLeads = [], isLoading } = useLeads({ status: parseLeadStatusFilter(status).status, include: 'shared' })

  // Every uploaded Excel sheet the visible leads came from, newest first.
  const sheets = useMemo(() => {
    const byId = new Map<string, NonNullable<Lead['importBatch']>>()
    for (const l of allLeads) if (l.importBatch) byId.set(l.importBatch.id, l.importBatch)
    return [...byId.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }, [allLeads])

  // Every filter but project and location — the counts per project and per location start from these.
  const beforeProjectFilters = useMemo(() => {
    const query = q.trim().toLowerCase()
    return allLeads.filter(
      (l) =>
        matchesLeadStatusFilter(l, status) &&
        (!source || l.source === source) &&
        (!channel || l.intakeChannel === channel) &&
        (!sheet || l.importBatchId === sheet) &&
        (!onlyMine || l.assignedToId === currentUser?.id) &&
        (!onlyUnassigned || (!l.assignedToId && l.status !== LeadStatus.LOST && l.status !== LeadStatus.CONVERTED)) &&
        matchesLeadDateRange(l, from, to) &&
        (!query ||
          `${l.fullName} ${formatLeadPhones(l)} ${leadProjects(l)
            .map((p) => p.name)
            .join(' ')} ${formatLeadNumber(l.leadNumber)}`
            .toLowerCase()
            .includes(query)),
    )
  }, [allLeads, q, status, source, channel, sheet, onlyMine, onlyUnassigned, from, to, currentUser?.id])
  const counts = useLeadProjectLocationCounts(beforeProjectFilters, project, location)

  const filtered = useMemo(() => {
    const matching = beforeProjectFilters.filter((l) => matchesLeadProject(l, project) && matchesLeadLocation(l, location))
    return status ? matching : lostLeadsLast(matching)
  }, [beforeProjectFilters, project, location, status])
  // Clamped, in case the list got shorter since the URL was written.
  const page = Math.min(search.page ?? 1, Math.max(1, Math.ceil(filtered.length / pageSize)))
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)

  // A filter change starts over on page 1 with nothing selected.
  const changeFilter = (changes: LeadsSearch) => {
    setSearch({ ...changes, page: undefined })
    setSelectedIds(new Set())
  }

  const selectedLeads = useMemo(() => allLeads.filter((l) => selectedIds.has(l.id)), [allLeads, selectedIds])
  // View-only leads (another team's, shown for a project you're on) can't be assigned or deleted.
  const selectablePaged = paged.filter((l) => !l.viewOnly)
  const selectableFiltered = filtered.filter((l) => !l.viewOnly)
  const pageAllSelected = selectablePaged.length > 0 && selectablePaged.every((l) => selectedIds.has(l.id))
  const allFilteredSelected = selectableFiltered.length > 0 && selectableFiltered.every((l) => selectedIds.has(l.id))
  const toggle = (ids: string[], on: boolean) =>
    setSelectedIds((prev) => {
      const next = new Set(prev)
      for (const id of ids) {
        if (on) next.add(id)
        else next.delete(id)
      }
      return next
    })
  const clearSelection = () => setSelectedIds(new Set())
  const stopSelecting = () => {
    setSelecting(false)
    clearSelection()
  }

  const selectedSheet = sheets.find((b) => b.id === sheet)
  const sheetLeadCount = sheet ? allLeads.filter((l) => l.importBatchId === sheet).length : 0

  // What's needed first — who, where they stand, what's next — then the rest.
  const columns: Column<Lead>[] = [
    {
      key: 'lead',
      header: 'Lead',
      render: (l) => (
        <div className="whitespace-nowrap">
          <p className="font-medium text-slate-800">{l.fullName}</p>
          <p className="text-xs text-slate-400">
            {formatLeadNumber(l.leadNumber)} · {l.phone || <span className="font-medium text-amber-600">No phone</span>}
          </p>
          {l.viewOnly && <ViewOnlyTag className="mt-1" />}
        </div>
      ),
    },
    { key: 'status', header: 'Stage', render: (l) => <LeadStageBadge lead={l} /> },
    { key: 'next', header: 'Next follow-up', render: (l) => <LeadNextStep lead={l} /> },
    { key: 'project', header: 'Project', render: (l) => <LeadProjectsCell lead={l} /> },
    {
      key: 'interest',
      header: 'Interest',
      render: (l) => <span className="text-slate-500">{l.propertyInterest ?? '—'}</span>,
    },
    {
      key: 'source',
      header: 'Source',
      render: (l) => (
        <div className="flex flex-col items-start gap-1">
          <span className="text-slate-500">{formatEnumLabel(l.source)}</span>
          <LeadChannelBadge lead={l} />
          <ReEnquiryBadge lead={l} />
        </div>
      ),
    },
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
    { key: 'received', header: 'Received', render: (l) => <span className="text-slate-400">{formatDateTime(l.createdAt)}</span> },
    // Everyone gets Edit on the leads they hold; Assign and Delete stay with Managers and Admins.
    ...(canAssign || allLeads.some((l) => canEditLeadRecord(currentUser, l))
      ? [
          {
            key: 'actions',
            header: '',
            headerClassName: canAssign ? 'w-28' : 'w-12',
            className: canAssign ? 'w-28' : 'w-12',
            render: (l: Lead) => {
              if (l.viewOnly) return null
              const canManage = canManageLeadRecord(currentUser, l)
              return (
                <div className="flex items-center gap-1">
                  {canAssign && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        setAssignLead(l)
                      }}
                      title="Assign"
                    >
                      <UserPlus className="size-4" />
                    </Button>
                  )}
                  {canEditLeadRecord(currentUser, l) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        setEditLead(l)
                      }}
                      title="Edit"
                    >
                      <Pencil className="size-4" />
                    </Button>
                  )}
                  {canManage && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        setDeleteLead(l)
                      }}
                      title="Delete"
                      className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  )}
                </div>
              )
            },
          },
        ]
      : []),
    ...(selecting
      ? [
          {
            key: 'select',
            header: (
              <input
                type="checkbox"
                className={checkboxClass}
                checked={pageAllSelected}
                onChange={(e) => toggle(selectablePaged.map((l) => l.id), e.target.checked)}
                aria-label="Select every lead on this page"
                title="Select every lead on this page"
              />
            ),
            headerClassName: 'w-12 text-right',
            className: 'w-12 text-right',
            render: (l: Lead) => (
              <input
                type="checkbox"
                className={checkboxClass}
                disabled={l.viewOnly}
                checked={selectedIds.has(l.id)}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => toggle([l.id], e.target.checked)}
                aria-label={`Select ${l.fullName}`}
              />
            ),
          },
        ]
      : []),
  ]

  return (
    <div>
      <PageHeader
        title="Leads"
        description="Every inbound lead, from portals, ads and walk-ins. Hot leads from platforms go straight to a manager."
        actions={
          <div className="flex flex-wrap gap-2">
            {canAssign && !showHanded && (
              <Button
                variant={selecting ? 'ghost' : 'secondary'}
                onClick={() => (selecting ? stopSelecting() : setSelecting(true))}
                title="Select several leads to assign or delete them together"
              >
                {selecting ? <X className="size-4" /> : <ListChecks className="size-4" />}
                {selecting ? 'Cancel selection' : 'Select'}
              </Button>
            )}
            {canImport && (
              <Button variant="secondary" onClick={() => setImportOpen(true)}>
                <FileSpreadsheet className="size-4" />
                Upload Excel
              </Button>
            )}
            <Button onClick={() => setCreateOpen(true)}>
              <Plus className="size-4" />
              Add lead
            </Button>
          </div>
        }
      />

      {canAssign && (
        <div className="mb-4 max-w-md">
          <Tabs
            tabs={[
              { value: 'leads', label: 'Leads' },
              { value: 'handed', label: 'Assigned by me', count: handedLeads.length },
            ]}
            active={showHanded ? 'handed' : 'leads'}
            onChange={(v) => {
              stopSelecting()
              setSearch({ view: v === 'handed' ? 'handed' : undefined, page: undefined })
            }}
          />
        </div>
      )}

      {showHanded ? (
        <HandedOverLeadsTable leads={handedLeads} isLoading={handedLoading} />
      ) : (
      <Card>
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:flex-wrap">
          <Input
            value={q}
            onChange={(e) => changeFilter({ q: e.target.value || undefined })}
            placeholder="Search name, phone, project, lead ID…"
            className="sm:max-w-[240px]"
          />
          <LocationFilterSelect
            counts={counts.locations}
            value={location}
            onChange={(v) => changeFilter({ location: v || undefined })}
            className="sm:max-w-[200px]"
          />
          <ProjectFilterSelect
            counts={counts.projects}
            value={project}
            selectedLabel={allLeads.flatMap(leadProjects).find((p) => p.id === project)?.name}
            onChange={(v) => changeFilter({ project: v || undefined })}
            className="sm:max-w-[220px]"
          />
          <LeadStatusFilter
            allLabel="All statuses"
            value={status}
            onChange={(e) => changeFilter({ status: e.target.value || undefined })}
            className="sm:max-w-[200px]"
            title="Filter by status, or by the stage an in-progress lead is at"
          />
          <Select
            value={source}
            onChange={(e) => changeFilter({ source: e.target.value || undefined })}
            className="sm:max-w-[190px]"
          >
            <option value="">All sources</option>
            {Object.values(LeadSource).map((s) => (
              <option key={s} value={s}>
                {formatEnumLabel(s)}
              </option>
            ))}
          </Select>
          <Select
            value={channel}
            onChange={(e) => changeFilter({ channel: e.target.value || undefined })}
            className="sm:max-w-[200px]"
          >
            <option value="">All channels</option>
            {Object.values(LeadIntakeChannel).map((c) => (
              <option key={c} value={c}>
                {LEAD_CHANNEL_LABELS[c]}
              </option>
            ))}
          </Select>
          {sheets.length > 0 && (
            <Select
              value={sheet}
              onChange={(e) => changeFilter({ sheet: e.target.value || undefined })}
              className="sm:max-w-[240px]"
              title="Show only the leads from one uploaded Excel sheet"
            >
              <option value="">All Excel sheets</option>
              {sheets.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.fileName} · {formatDate(b.createdAt)}
                </option>
              ))}
            </Select>
          )}
          {isManager && (
            <Select
              value={onlyMine ? 'mine' : ''}
              onChange={(e) => changeFilter({ mine: e.target.value === 'mine' || undefined })}
              className="sm:max-w-[190px]"
            >
              <option value="">My team’s leads</option>
              <option value="mine">Assigned to me</option>
            </Select>
          )}
          {!isManager && canAssign && (
            <Select
              value={onlyUnassigned ? 'unassigned' : ''}
              onChange={(e) => changeFilter({ unassigned: e.target.value === 'unassigned' || undefined })}
              className="sm:max-w-[190px]"
            >
              <option value="">Assigned or not</option>
              <option value="unassigned">Unassigned only</option>
            </Select>
          )}
          <LeadDateRangeFilter
            from={from}
            to={to}
            onChange={(range) => changeFilter({ from: range.from || undefined, to: range.to || undefined })}
          />
        </div>

        <LeadCountsBar
          projects={counts.projects}
          locations={counts.locations}
          project={project}
          location={location}
          onProjectChange={(v) => changeFilter({ project: v || undefined })}
          onLocationChange={(v) => changeFilter({ location: v || undefined })}
        />

        {selectedSheet && canImport && sheetLeadCount > 0 && (
          <div className="flex flex-col gap-2 border-b border-slate-100 bg-violet-50/60 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-violet-900">
              <FileSpreadsheet className="mr-1.5 inline size-4 text-violet-500" />
              {sheetLeadCount.toLocaleString('en-IN')} lead{sheetLeadCount === 1 ? '' : 's'} from{' '}
              <span className="font-medium">{selectedSheet.fileName}</span>
              {isManager ? ' in your team' : ''}
            </p>
            <Button
              size="sm"
              variant="danger"
              onClick={() => setSheetToDelete({ id: selectedSheet.id, fileName: selectedSheet.fileName, count: sheetLeadCount })}
            >
              <Trash2 className="size-4" />
              Delete all leads from this sheet
            </Button>
          </div>
        )}

        {selecting && (
          <div className="flex flex-col gap-2 border-b border-slate-100 bg-brand-50/60 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-medium text-slate-800">
                {selectedIds.size > 0
                  ? `${selectedIds.size.toLocaleString('en-IN')} selected`
                  : 'Tick the leads you want, using the boxes on the right'}
              </span>
              {selectableFiltered.length > 0 && !allFilteredSelected && (
                <button
                  type="button"
                  className="text-brand-700 underline-offset-2 hover:underline"
                  onClick={() => toggle(selectableFiltered.map((l) => l.id), true)}
                >
                  Select all {selectableFiltered.length.toLocaleString('en-IN')} matching leads
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="secondary" disabled={selectedIds.size === 0} onClick={() => setBulkAssignOpen(true)}>
                <UserPlus className="size-4" />
                Assign
              </Button>
              <Button size="sm" variant="danger" disabled={selectedIds.size === 0} onClick={() => setBulkDeleteOpen(true)}>
                <Trash2 className="size-4" />
                Delete
              </Button>
              {selectedIds.size > 0 && (
                <Button size="sm" variant="ghost" onClick={clearSelection}>
                  Clear
                </Button>
              )}
            </div>
          </div>
        )}

        <DataTable
          columns={columns}
          data={paged}
          isLoading={isLoading}
          rowKey={(l) => l.id}
          rowClassName={(l) => selecting && selectedIds.has(l.id) && 'bg-brand-50/50'}
          // While selecting, clicking a row ticks it instead of opening the lead.
          onRowClick={(l) =>
            selecting
              ? !l.viewOnly && toggle([l.id], !selectedIds.has(l.id))
              : navigate({ to: '/leads/$leadId', params: { leadId: l.id } })
          }
          emptyIcon={Contact}
          emptyTitle="No leads found"
          emptyDescription="Try adjusting your filters or the search box, or add a new lead."
        />
        {filtered.length > 0 && (
          <Pagination page={page} pageSize={pageSize} total={filtered.length} onPageChange={(next) => setSearch({ page: next })} />
        )}
      </Card>
      )}

      <LeadFormModal open={createOpen} onClose={() => setCreateOpen(false)} />
      {canImport && <ImportLeadsModal open={importOpen} onClose={() => setImportOpen(false)} />}
      <AssignLeadModal open={!!assignLead} onClose={() => setAssignLead(null)} lead={assignLead} />
      {deleteLead && <DeleteLeadDialog lead={deleteLead} onClose={() => setDeleteLead(null)} />}
      <AssignLeadModal
        open={bulkAssignOpen}
        onClose={() => setBulkAssignOpen(false)}
        leads={selectedLeads}
        onAssigned={stopSelecting}
      />
      {bulkDeleteOpen && (
        <BulkDeleteLeadsDialog leads={selectedLeads} onClose={() => setBulkDeleteOpen(false)} onDeleted={stopSelecting} />
      )}
      {sheetToDelete && (
        <BulkDeleteLeadsDialog
          sheet={sheetToDelete}
          onClose={() => setSheetToDelete(null)}
          onDeleted={() => changeFilter({ sheet: undefined })}
        />
      )}
      <LeadEditModal lead={editLead} onClose={() => setEditLead(null)} />
    </div>
  )
}
