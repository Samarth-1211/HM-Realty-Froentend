// ---------------------------------------------------------------------------
// Enums (mirrors prisma/schema.prisma — see project_info__1.md §4)
// ---------------------------------------------------------------------------

import type { WorkReportCounts } from '@/lib/work-report'

export const UserRole = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  PRESALES: 'PRESALES',
  POSTSALES: 'POSTSALES',
  AGENT: 'AGENT',
} as const
export type UserRole = (typeof UserRole)[keyof typeof UserRole]

export const LeadStatus = {
  NEW: 'NEW',
  ASSIGNED: 'ASSIGNED',
  IN_PROGRESS: 'IN_PROGRESS',
  CONVERTED: 'CONVERTED',
  LOST: 'LOST',
} as const
export type LeadStatus = (typeof LeadStatus)[keyof typeof LeadStatus]

export const LeadActivityType = {
  CREATED: 'CREATED',
  STATUS_UPDATED: 'STATUS_UPDATED',
  ASSIGNED: 'ASSIGNED',
  REASSIGNED: 'REASSIGNED',
  NOTE_ADDED: 'NOTE_ADDED',
  /** Same phone number enquired again — logged on the existing lead instead of a duplicate. */
  RE_ENQUIRED: 'RE_ENQUIRED',
  /** The lead's own details (name, phone, email, project…) were edited. */
  DETAILS_UPDATED: 'DETAILS_UPDATED',
} as const
export type LeadActivityType = (typeof LeadActivityType)[keyof typeof LeadActivityType]

export const LeadProgressStage = {
  CONTACTED: 'CONTACTED',
  FOLLOW_UP_SENT: 'FOLLOW_UP_SENT',
  NEGOTIATION: 'NEGOTIATION',
  SITE_VISIT_SCHEDULED: 'SITE_VISIT_SCHEDULED',
  SITE_VISIT_DONE: 'SITE_VISIT_DONE',
  DOCUMENTATION_PENDING: 'DOCUMENTATION_PENDING',
  AWAITING_DECISION: 'AWAITING_DECISION',
  NPC: 'NPC',
  OTHER: 'OTHER',
} as const
export type LeadProgressStage = (typeof LeadProgressStage)[keyof typeof LeadProgressStage]

export const LeadTemperature = {
  HOT: 'HOT',
  WARM: 'WARM',
  COLD: 'COLD',
} as const
export type LeadTemperature = (typeof LeadTemperature)[keyof typeof LeadTemperature]

export const LeadPurpose = {
  SELF_USE: 'SELF_USE',
  INVESTMENT: 'INVESTMENT',
  RENTAL: 'RENTAL',
  OTHER: 'OTHER',
} as const
export type LeadPurpose = (typeof LeadPurpose)[keyof typeof LeadPurpose]

export const VisitStatus = {
  NOT_SCHEDULED: 'NOT_SCHEDULED',
  SCHEDULED: 'SCHEDULED',
  DONE: 'DONE',
  CANCELLED: 'CANCELLED',
  RESCHEDULED: 'RESCHEDULED',
} as const
export type VisitStatus = (typeof VisitStatus)[keyof typeof VisitStatus]

export const BookingStatus = {
  NOT_BOOKED: 'NOT_BOOKED',
  BOOKED: 'BOOKED',
  CANCELLED: 'CANCELLED',
} as const
export type BookingStatus = (typeof BookingStatus)[keyof typeof BookingStatus]

export const EmployeeActivityType = {
  CALL: 'CALL',
  WHATSAPP: 'WHATSAPP',
  MEETING: 'MEETING',
  SITE_VISIT: 'SITE_VISIT',
  TRAVEL: 'TRAVEL',
  FOLLOW_UP: 'FOLLOW_UP',
  NOTE: 'NOTE',
  DOCUMENTATION: 'DOCUMENTATION',
  PAYMENT: 'PAYMENT',
  PROPERTY_VISIT: 'PROPERTY_VISIT',
  MARKETING: 'MARKETING',
  REPORTING: 'REPORTING',
  INTERNAL_MEETING: 'INTERNAL_MEETING',
  TRAINING: 'TRAINING',
  OTHER: 'OTHER',
} as const
export type EmployeeActivityType = (typeof EmployeeActivityType)[keyof typeof EmployeeActivityType]

export const TaskType = {
  FOLLOW_UP: 'FOLLOW_UP',
  SITE_VISIT: 'SITE_VISIT',
  CALL: 'CALL',
  MEETING: 'MEETING',
  OTHER: 'OTHER',
} as const
export type TaskType = (typeof TaskType)[keyof typeof TaskType]

export const TaskStatus = {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
} as const
export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus]

export const TaskPriority = {
  NORMAL: 'NORMAL',
  URGENT: 'URGENT',
  VERY_URGENT: 'VERY_URGENT',
  TOP_PRIORITY: 'TOP_PRIORITY',
} as const
export type TaskPriority = (typeof TaskPriority)[keyof typeof TaskPriority]

export const NotificationType = {
  TASK_REMINDER: 'TASK_REMINDER',
  TASK_ASSIGNED: 'TASK_ASSIGNED',
  GENERIC: 'GENERIC',
  /** A new lead came in — sent to the org's Admins and Managers. */
  LEAD_CAPTURED: 'LEAD_CAPTURED',
  /** A lead was allocated to this user. */
  LEAD_ASSIGNED: 'LEAD_ASSIGNED',
  /** A lead's details were edited — sent to the Admins (and the lead's assignee). */
  LEAD_UPDATED: 'LEAD_UPDATED',
  /** A lead was deleted — sent to the Admins (and its assignee) with what was removed. */
  LEAD_DELETED: 'LEAD_DELETED',
  /** Half of a target's period has gone with less than half done. */
  TARGET_BEHIND: 'TARGET_BEHIND',
  /** A target's period ended without it being reached. */
  TARGET_MISSED: 'TARGET_MISSED',
  /** An Admin or Manager sent a warning about a target. */
  TARGET_WARNING: 'TARGET_WARNING',
  /** A lead was won — status moved to CONVERTED. */
  LEAD_CONVERTED: 'LEAD_CONVERTED',
  /** A site visit was booked for a lead. */
  SITE_VISIT_SCHEDULED: 'SITE_VISIT_SCHEDULED',
  /** A lead has sat with someone untouched for too long. */
  LEAD_STALE: 'LEAD_STALE',
  /** An employee reached a target. */
  TARGET_ACHIEVED: 'TARGET_ACHIEVED',
} as const
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType]

export const OrganizationStatus = {
  ACTIVE: 'ACTIVE',
  SUSPENDED: 'SUSPENDED',
  ARCHIVED: 'ARCHIVED',
} as const
export type OrganizationStatus = (typeof OrganizationStatus)[keyof typeof OrganizationStatus]

export const SubscriptionPlan = {
  TRIAL: 'TRIAL',
  BASIC: 'BASIC',
  PRO: 'PRO',
  ENTERPRISE: 'ENTERPRISE',
} as const
export type SubscriptionPlan = (typeof SubscriptionPlan)[keyof typeof SubscriptionPlan]

export const PlotSizeUnit = {
  SQFT: 'SQFT',
  SQYD: 'SQYD',
  ACRE: 'ACRE',
  HECTARE: 'HECTARE',
} as const
export type PlotSizeUnit = (typeof PlotSizeUnit)[keyof typeof PlotSizeUnit]

export const PropertyType = {
  PLOT: 'PLOT',
  DUPLEX: 'DUPLEX',
  VILLA: 'VILLA',
  FLAT: 'FLAT',
  COMMERCIAL: 'COMMERCIAL',
} as const
export type PropertyType = (typeof PropertyType)[keyof typeof PropertyType]

export const EmChargesStatus = {
  AMOUNT: 'AMOUNT',
  NA: 'NA',
  OTHERS: 'OTHERS',
} as const
export type EmChargesStatus = (typeof EmChargesStatus)[keyof typeof EmChargesStatus]

export const PlotSizeMode = {
  LIST: 'LIST',
  RANGE: 'RANGE',
} as const
export type PlotSizeMode = (typeof PlotSizeMode)[keyof typeof PlotSizeMode]

export const PaymentTerms = {
  FULL_WHITE: 'FULL_WHITE',
  STANDARD: 'STANDARD',
  OTHER: 'OTHER',
} as const
export type PaymentTerms = (typeof PaymentTerms)[keyof typeof PaymentTerms]

export const LeadSource = {
  MANUAL: 'MANUAL',
  NINETYNINE_ACRES: 'NINETYNINE_ACRES',
  MAGIC_BRICKS: 'MAGIC_BRICKS',
  HOUSING_COM: 'HOUSING_COM',
  NOBROKER: 'NOBROKER',
  SQUARE_YARDS: 'SQUARE_YARDS',
  PROP_TIGER: 'PROP_TIGER',
  REAL_ESTATE_INDIA: 'REAL_ESTATE_INDIA',
  MAKAAN: 'MAKAAN',
  COMMON_FLOOR: 'COMMON_FLOOR',
  OLX: 'OLX',
  HOME_ONLINE: 'HOME_ONLINE',
  TATA_HOUSING: 'TATA_HOUSING',
  FACEBOOK: 'FACEBOOK',
  INSTAGRAM: 'INSTAGRAM',
  META_LEAD_ADS: 'META_LEAD_ADS',
  META_CLICK_TO_WHATSAPP: 'META_CLICK_TO_WHATSAPP',
  GOOGLE_ADS: 'GOOGLE_ADS',
  GOOGLE_SEARCH: 'GOOGLE_SEARCH',
  GOOGLE_BUSINESS_PROFILE: 'GOOGLE_BUSINESS_PROFILE',
  YOUTUBE_ADS: 'YOUTUBE_ADS',
  WEBSITE: 'WEBSITE',
  WHATSAPP: 'WHATSAPP',
  PHONE_CALL: 'PHONE_CALL',
  WALK_IN: 'WALK_IN',
  CHANNEL_PARTNER: 'CHANNEL_PARTNER',
  BROKER: 'BROKER',
  PROPERTY_CONSULTANT: 'PROPERTY_CONSULTANT',
  REFERRAL: 'REFERRAL',
  CUSTOMER_REFERRAL: 'CUSTOMER_REFERRAL',
  EMPLOYEE_REFERRAL: 'EMPLOYEE_REFERRAL',
  PROPERTY_EXHIBITION: 'PROPERTY_EXHIBITION',
  PROPERTY_EXPO: 'PROPERTY_EXPO',
  OPEN_HOUSE: 'OPEN_HOUSE',
  INVESTOR_MEET: 'INVESTOR_MEET',
  NEWSPAPER: 'NEWSPAPER',
  MAGAZINE: 'MAGAZINE',
  HOARDING: 'HOARDING',
  BILLBOARD: 'BILLBOARD',
  RADIO: 'RADIO',
  TELEVISION: 'TELEVISION',
  SMS_CAMPAIGN: 'SMS_CAMPAIGN',
  EMAIL_CAMPAIGN: 'EMAIL_CAMPAIGN',
  COLD_CALLING: 'COLD_CALLING',
  EXISTING_DATABASE: 'EXISTING_DATABASE',
  OTHER: 'OTHER',
} as const
export type LeadSource = (typeof LeadSource)[keyof typeof LeadSource]

export const LEAD_SOURCE_OPTIONS = Object.values(LeadSource)

/**
 * How a lead first entered the CRM — decides who handles it. PLATFORM
 * (portal/ad webhooks) are hot leads followed up by a Manager; BULK_UPLOAD
 * came from an Admin's Excel upload; the rest go to presales.
 */
export const LeadIntakeChannel = {
  MANUAL: 'MANUAL',
  PLATFORM: 'PLATFORM',
  WHATSAPP: 'WHATSAPP',
  BULK_UPLOAD: 'BULK_UPLOAD',
} as const
export type LeadIntakeChannel = (typeof LeadIntakeChannel)[keyof typeof LeadIntakeChannel]

export const LeadImportStatus = {
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
} as const
export type LeadImportStatus = (typeof LeadImportStatus)[keyof typeof LeadImportStatus]

/**
 * Who an uploaded lead sheet is shared with: every manager's presales team,
 * or picked managers — each with an equal share, spread across the manager
 * and their presales team or kept to the manager alone — or a custom split,
 * where the uploader says how many leads each person gets.
 */
export const LeadImportAllocationMode = {
  ALL_TEAMS: 'ALL_TEAMS',
  MANAGERS_AND_TEAMS: 'MANAGERS_AND_TEAMS',
  MANAGERS_ONLY: 'MANAGERS_ONLY',
  CUSTOM: 'CUSTOM',
} as const
export type LeadImportAllocationMode = (typeof LeadImportAllocationMode)[keyof typeof LeadImportAllocationMode]

export const AttendanceStatus = {
  PRESENT: 'PRESENT',
  HALF_DAY: 'HALF_DAY',
  ON_SITE_VISIT: 'ON_SITE_VISIT',
  ON_LEAVE: 'ON_LEAVE',
  ABSENT: 'ABSENT',
} as const
export type AttendanceStatus = (typeof AttendanceStatus)[keyof typeof AttendanceStatus]

export const LeaveStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  CANCELLED: 'CANCELLED',
} as const
export type LeaveStatus = (typeof LeaveStatus)[keyof typeof LeaveStatus]

export const TargetMetric = {
  CALLS: 'CALLS',
  SITE_VISITS: 'SITE_VISITS',
  MEETINGS: 'MEETINGS',
  NEW_LEADS: 'NEW_LEADS',
  BOOKINGS: 'BOOKINGS',
  CONVERSIONS: 'CONVERSIONS',
  /** Rupees, entered by the employee with "Add progress". */
  SALES_AMOUNT: 'SALES_AMOUNT',
} as const
export type TargetMetric = (typeof TargetMetric)[keyof typeof TargetMetric]

/** How long a target runs. WEEK is Monday to Sunday; CUSTOM is any from–to range. */
export const TargetPeriodType = {
  DAY: 'DAY',
  WEEK: 'WEEK',
  MONTH: 'MONTH',
  CUSTOM: 'CUSTOM',
} as const
export type TargetPeriodType = (typeof TargetPeriodType)[keyof typeof TargetPeriodType]

// ---------------------------------------------------------------------------
// Core entities
// ---------------------------------------------------------------------------

export interface AuthUser {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  organizationId: string
}

export interface LoginResponse {
  accessToken: string
  refreshToken: string
  expiresIn: string
  user: AuthUser
}

export interface RefreshResponse {
  accessToken: string
  refreshToken: string
  expiresIn: string
}

export interface User {
  id: string
  organizationId: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  isActive: boolean
  isVerified: boolean
  verifiedAt: string | null
  isTemporaryPassword: boolean
  isDeleted: boolean
  deletedAt: string | null
  createdById: string | null
  managerId: string | null
  phone: string | null
  employeeCode: string | null
  photoUrl: string | null
  createdAt: string
  updatedAt: string
  /** Present on create responses only — see EmailDeliveryStatus. */
  emailDelivery?: EmailDeliveryStatus
}

/** Someone who can take over a deleted account's team or open work. */
export interface HandoverCandidate {
  id: string
  firstName: string
  lastName: string
  email: string
  role: UserRole
}

/** GET /users/:id/deletion-impact (or /manager/team-members/:id/deletion-impact). */
export interface DeletionImpact {
  user: HandoverCandidate
  /** New / assigned / in-progress leads — converted and lost leads stay on the archived account. */
  openLeads: number
  /** Pending tasks. */
  openTasks: number
  directReports: (HandoverCandidate & { isActive: boolean })[]
  /** Who can take over the open leads + tasks (empty when there's nothing to hand over). */
  workCandidates: HandoverCandidate[]
  /** Managers who can take over the direct reports (empty when there are none). */
  managerCandidates: HandoverCandidate[]
}

export interface DeleteUserPayload {
  reason?: string
  /** Required when the user still has open leads or pending tasks. */
  reassignWorkToId?: string
  /** Required when the user still has direct reports. */
  reassignTeamToId?: string
}

/**
 * Whether the invite/verification email for a just-created account actually
 * left the SMTP server. Returned by the create endpoints, which commit the
 * account first and report a mail failure rather than rolling it back.
 */
export interface EmailDeliveryStatus {
  sent: boolean
  error?: string
}

export interface Organization {
  id: string
  name: string
  slug: string
  contactEmail: string
  contactPhone: string | null
  address: string | null
  gstNumber: string | null
  status: OrganizationStatus
  plan: SubscriptionPlan
  maxUsers: number
  maxLeadsPerMonth: number
  suspendedAt: string | null
  suspendedReason: string | null
  isDemo: boolean
  isVerified: boolean
  verifiedAt: string | null
  createdAt: string
  updatedAt: string
  /** Present on create responses only — see EmailDeliveryStatus. */
  emailDelivery?: EmailDeliveryStatus
}

export interface ManagerSummary {
  id: string
  email: string
  firstName: string
  lastName: string
  phone: string | null
  isActive: boolean
  isVerified: boolean
  verifiedAt: string | null
  isTemporaryPassword: boolean
  createdAt: string
  createdById: string | null
}

export interface ProjectPlotSize {
  id: string
  areaSqft: number
  widthFt: number | null
  lengthFt: number | null
  sortOrder: number
}

// Decimal columns (rates, PLC %, budget) arrive as strings, like other money fields.
export interface Project {
  id: string
  organizationId: string
  name: string
  description: string | null
  /** Null only for projects created before zones were recorded. */
  zone: string | null
  location: string | null
  landmark: string | null
  propertyType: PropertyType
  basicRateMin: string | null
  basicRateMax: string | null
  emChargesStatus: EmChargesStatus | null
  emCharges: string | null
  emChargesNote: string | null
  plcMinPercent: string | null
  plcMaxPercent: string | null
  plcNa: boolean
  guidelineRate: string | null
  guidelineRateApprox: boolean
  guidelineRateNa: boolean
  plotSizeMode: PlotSizeMode
  plotAreaMin: number | null
  plotAreaMax: number | null
  /** Included by the projects endpoints; absent when a project is embedded elsewhere. */
  plotSizes?: ProjectPlotSize[]
  budgetMin: string | null
  budgetMax: string | null
  budgetIsManual: boolean
  paymentTerms: PaymentTerms | null
  remarks: string | null
  sourceAgentName: string | null
  rateListDate: string | null
  activePlatforms: LeadSource[] | null
  /** Words that mark a WhatsApp enquiry as being about this project, on top of its name. */
  whatsappKeywords: string[]
  /** Public-link id of the brochure (see lib/project-share.ts); null when there's no brochure. */
  brochureToken: string | null
  brochureFileName: string | null
  brochureMimeType: string | null
  brochureSizeBytes: number | null
  brochureUploadedAt: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface ProjectManagerLink {
  id: string
  projectId: string
  managerId: string
  assignedById: string | null
  assignedAt: string
  manager?: {
    id: string
    email: string
    firstName: string
    lastName: string
    isActive: boolean
  }
}

export interface ProjectAssignment {
  id: string
  projectId: string
  userId: string
  assignedById: string | null
  assignedAt: string
  project: Project
}

export interface TeamMember {
  id: string
  organizationId: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  isActive: boolean
  isVerified: boolean
  verifiedAt: string | null
  isTemporaryPassword: boolean
  managerId: string | null
  phone: string | null
  employeeCode: string | null
  photoUrl: string | null
  projectAssignments: ProjectAssignment[]
  createdAt: string
  updatedAt: string
  /** Present on create responses only — see EmailDeliveryStatus. */
  emailDelivery?: EmailDeliveryStatus
}

export interface Lead {
  id: string
  organizationId: string
  source: LeadSource
  sourceLeadId: string | null
  fullName: string
  phone: string
  /** The person's other numbers, beside `phone`. */
  alternatePhones: string[]
  email: string | null
  projectId: string | null
  project: LeadProjectRef | null
  /** Projects the lead is also interested in, beside its main `project`. */
  interestedProjects?: LeadProjectRef[]
  /**
   * The caller may open this lead but not work on it: they handed it to
   * someone else, or it lists a project they're on the team of as an extra one.
   */
  viewOnly?: boolean
  propertyInterest: string | null
  budgetMin: string | null
  budgetMax: string | null
  unitType: string | null
  city: string | null
  message: string | null
  receivedAt: string | null
  rawPayload: unknown
  status: LeadStatus
  /** When the lead was converted; null while it isn't. */
  convertedAt?: string | null
  assignedToId: string | null
  assignedTo: {
    id: string
    firstName: string
    lastName: string
    email: string
    role: string
    managerId: string | null
  } | null
  referredByName: string | null
  referredByEmail: string | null
  referredByPhone: string | null
  /** Null for leads created before channels were tracked. */
  intakeChannel: LeadIntakeChannel | null
  importBatchId: string | null
  /** Who provided the lead, when it came from an Admin's Excel upload. */
  importBatch?: LeadImportBatchSummary | null
  /** The number was already in the CRM when this lead came in — every enquiry is saved as its own lead. */
  isReEnquiry: boolean
  previousLeadId: string | null
  /** The latest earlier lead with the same number (null if none, or it was deleted). */
  previousLead?: LeadReEnquirySummary | null
  progressStage: LeadProgressStage | null
  progressStageNote: string | null
  leadNumber: number
  /** A single size, or the low end of a range when `plotSizeMaxSqFt` is set. */
  plotSizeSqFt: number | null
  plotSizeMaxSqFt: number | null
  purpose: LeadPurpose | null
  leadTemperature: LeadTemperature | null
  lastContactedAt: string | null
  nextFollowUpAt: string | null
  siteVisitDate: string | null
  visitStatus: VisitStatus | null
  mainObjection: string | null
  bookingProbability: number | null
  bookingStatus: BookingStatus | null
  bookingValue: string | null
  lostNurtureReason: string | null
  remarks: string | null
  createdAt: string
  updatedAt: string
}

/** A project as shown with a lead — its location drives the location filter. */
export interface LeadProjectRef {
  id: string
  name: string
  location?: string | null
}

/** GET /leads/handed-over — a lead the caller handed to someone else ("Assigned by me"). */
export interface HandedOverLead extends Lead {
  /** When the caller last handed it over. */
  handedOverAt: string | null
  /** The latest entry on the lead's timeline. */
  lastActivity: { type: string; description: string; createdAt: string } | null
}

export interface LeadImportBatchSummary {
  id: string
  fileName: string
  createdAt: string
  uploadedBy: { id: string; firstName: string; lastName: string; role: UserRole }
}

/** One row of an Excel upload worth reporting back to the Admin. */
export interface LeadImportIssue {
  /** Row number as Excel shows it. */
  row: number
  /** error: not imported · duplicate: already in the CRM, skipped (older uploads only) · warning: imported, a value left blank */
  level: 'error' | 'duplicate' | 'warning'
  message: string
}

/** How many of an upload's leads one person received — a presales member, or a manager (then `managerId` is their own id). */
export interface LeadImportAllocation {
  userId: string
  name: string
  managerId: string | null
  managerName: string | null
  count: number
}

/** POST /leads/import/preview — what a sheet holds, counted before it's uploaded. */
export interface LeadImportPreview {
  fileName: string
  totalRows: number
  /** Rows that would become new leads — what there is to give out. */
  newLeadCount: number
  /** Always 0 now — uploads no longer skip numbers already in the CRM. Kept for older clients. */
  duplicateCount: number
  /** Rows that can't be read (no name, no valid mobile number). */
  invalidCount: number
  ignoredColumns: string[]
}

/** GET /leads/imports/:id — polled while an upload is processed. Also a row of GET /leads/imports (issues null there). */
export interface LeadImportBatch {
  id: string
  fileName: string
  status: LeadImportStatus
  totalRows: number
  processedRows: number
  createdCount: number
  duplicateCount: number
  failedCount: number
  /** Set once the upload finishes: skipped rows first, then warnings (up to 500 of each; the counts stay exact). */
  issues: LeadImportIssue[] | null
  allocation: LeadImportAllocation[] | null
  /** Sheet columns that don't map to a lead field and were skipped. */
  ignoredColumns: string[]
  error: string | null
  createdAt: string
  completedAt: string | null
  uploadedBy: { id: string; firstName: string; lastName: string; role: UserRole }
  /** Who the uploader chose to share the sheet with — null for uploads made before there was a choice. */
  allocationMode: LeadImportAllocationMode | null
  /**
   * The managers picked to share the sheet — the uploader too, if they picked themselves. Without an
   * `allocationMode`: the other managers a Manager shared it with, on top of their own team.
   */
  collaborators: { id: string; firstName: string; lastName: string }[]
  /** Whether the original sheet was kept (false for uploads made before sheets were stored). */
  hasFile: boolean
  fileSizeBytes: number | null
  /** How many of the sheet's leads are still in the CRM (some may have been deleted since). */
  leadCount: number
}

/** POST /leads/bulk-assign */
export interface BulkAssignLeadsResult {
  attempted: number
  assigned: number
  /** Leads that weren't moved, and why. */
  skipped: { leadId: string; reason: string }[]
}

/** POST /leads/bulk-delete */
export interface BulkDeleteLeadsResult {
  attempted: number
  deleted: number
  /** Leads the caller isn't allowed to delete (or that were already gone). */
  skipped: number
  deletedIds: string[]
}

/** DELETE /leads/imports/:id/leads */
export interface DeleteImportLeadsResult {
  batchId: string
  fileName: string
  deleted: number
  /** Leads from the sheet still in the CRM — other teams' leads, after a Manager cleared their share. */
  remaining: number
  deletedIds: string[]
}

export interface LeadActivityLog {
  id: string
  leadId: string
  type: LeadActivityType
  description: string
  performedById: string | null
  /** Who made the change — included by GET /leads/:id. */
  performedBy?: { firstName: string; lastName: string } | null
  metadata: Record<string, unknown> | null
  createdAt: string
}

/** A site visit that took place, recorded from the "Site visit done" form. */
export interface LeadSiteVisit {
  id: string
  leadId: string
  projectId: string | null
  /** As it was when the visit was recorded. */
  projectName: string
  clientName: string
  visitedAt: string
  /** Who handled the client for the visit. */
  clientBy: string
  /** Who went on the visit with the client. */
  visitBy: string
  photoFileName: string
  photoMimeType: string
  photoSizeBytes: number
  createdAt: string
  /** Who filled in the form. */
  createdBy: { id: string; firstName: string; lastName: string }
}

/** Another lead of the same person, as linked by a re-enquiry. */
/**
 * An earlier or later enquiry from the same person. `assignedTo` is who was
 * on that enquiry — what you look at before handing the repeat to someone
 * else (null if it was never assigned, or the account has since been deleted).
 */
export interface LeadReEnquirySummary {
  id: string
  leadNumber: number
  fullName: string
  status: LeadStatus
  source: LeadSource
  createdAt: string
  assignedAt: string | null
  assignedTo: {
    id: string
    firstName: string
    lastName: string
    role: string
    isActive: boolean
  } | null
}

export interface LeadWithActivity extends Lead {
  activityLogs: LeadActivityLog[]
  /** Later leads saved when this person enquired again, oldest first. */
  reEnquiries: LeadReEnquirySummary[]
  /** A non-zero count means there's a WhatsApp chat to show, whatever the lead's source. */
  _count: { whatsappMessages: number }
  /** The Click-to-WhatsApp ad the lead's first message came from, if any. `projectId` null = the ad isn't linked yet. */
  adSource: { id: string; adId: string; headline: string | null; sourceUrl: string | null; projectId: string | null } | null
}

/** GET /whatsapp/ad-sources — one Click-to-WhatsApp ad that has sent the organization a lead. */
export interface WhatsAppAdSource {
  id: string
  /** Meta's ad id. */
  adId: string
  sourceType: string
  headline: string | null
  body: string | null
  sourceUrl: string | null
  /** Null = not linked to a project yet. */
  projectId: string | null
  project: { id: string; name: string } | null
  /** Null on a linked ad = linked automatically, because the ad's own wording names the project. */
  mappedBy: { id: string; firstName: string; lastName: string } | null
  mappedAt: string | null
  firstSeenAt: string
  lastSeenAt: string
  leadCount: number
  /** Leads from this ad still sitting unassigned. */
  waitingLeadCount: number
}

/** PATCH /whatsapp/ad-sources/:id — what linking an ad did to the leads it had already sent. */
export interface MapAdSourceResult {
  project: { id: string; name: string } | null
  taggedLeads: number
  assignedLeads: number
  unassignedLeads: number
  /** 0 = the project has no managers yet. */
  projectManagerCount: number
}

/**
 * POST /leads/manual response. The lead is always created; when the number
 * already belonged to a lead, it is marked as a re-enquiry and that earlier
 * lead comes back as `previousLead`. (`deduplicated`/`reopened` are always
 * false now — older backends set them when no lead was created.)
 */
export type CreateLeadManualResult = Lead & {
  deduplicated: boolean
  reopened: boolean
  previousLead?: Pick<LeadReEnquirySummary, 'id' | 'leadNumber' | 'fullName'> | null
}

export interface TeamSummaryItem {
  userId: string
  fullName: string
  role: UserRole
  activeLeadCount: number
}

export interface TeamPerformanceRow {
  userId: string
  fullName: string
  role: UserRole
  totalLeads: number
  hotLeads: number
  visitsPlanned: number
  visitsDone: number
  bookings: number
  bookingValue: number
  overdueFollowUps: number
  visitConversionPct: number
  leadToBookingPct: number
}

export interface EmployeeSummary {
  userId: string
  fullName: string
  role: UserRole
  activeWorkload: number
  totalConversions: number
  statusBreakdown: Record<LeadStatus, number>
}

/** A lead the employee reported working on in their check-out summary. */
export interface WorkedLead {
  lead: { id: string; fullName: string; leadNumber: number; status: LeadStatus }
}

export interface Attendance {
  id: string
  organizationId: string
  userId: string
  date: string
  status: AttendanceStatus
  markedBy: 'EMPLOYEE' | 'SYSTEM' | 'MANAGER'
  checkInAt: string | null
  checkOutAt: string | null
  leaveRequestId: string | null
  notes: string | null
  /** End-of-day work note, optional at check-out. */
  checkOutSummary: string | null
  /** End-of-day counters (calls, site visits...) filled in at check-out. */
  checkOutCounts?: WorkReportCounts | null
  /** Absent on the check-in response; present on every attendance read. */
  workedLeads?: WorkedLead[]
  createdAt: string
  updatedAt: string
}

export interface TeamAttendanceItem {
  userId: string
  fullName: string
  role: UserRole
  managerId?: string | null
  status: AttendanceStatus | null
  checkInAt: string | null
  checkOutAt: string | null
  notes: string | null
  checkOutSummary: string | null
  checkOutCounts: WorkReportCounts | null
  workedLeads: WorkedLead[]
}

export interface LeaveRequest {
  id: string
  organizationId: string
  userId: string
  startDate: string
  endDate: string
  reason: string
  status: LeaveStatus
  reviewedById: string | null
  reviewedAt: string | null
  reviewComment: string | null
  createdAt: string
  updatedAt: string
  user?: { id: string; firstName: string; lastName: string; role: UserRole }
}

/** UPCOMING: not started. COMPLETED: reached. NOT_COMPLETED: over, not reached. IN_PROGRESS: running. */
export type TargetStatus = 'UPCOMING' | 'IN_PROGRESS' | 'COMPLETED' | 'NOT_COMPLETED'

export interface TargetProgress {
  id: string
  userId: string
  fullName: string
  role: UserRole
  metric: TargetMetric
  periodType: TargetPeriodType
  /** "2026-11-26" — first and last day, both included. */
  startDate: string
  endDate: string
  /** "Thu, 26 Nov 2026" · "week of 23 Nov 2026" · "November 2026" */
  periodLabel: string
  targetValue: number
  actualValue: number
  percent: number
  status: TargetStatus
  /** Half the period has gone and less than half is done. */
  behind: boolean
  setBy: { id: string; fullName: string }
  lastWarnedAt: string | null
}

export interface TargetLead {
  id: string
  fullName: string
  leadNumber: number
  status: LeadStatus
}

/** One day: the check-out report's number, what the CRM recorded / the employee added, and what counted (the higher). */
export interface TargetDay {
  date: string
  fromReport: number
  recorded: number
  counted: number
}

export interface TargetDetail extends TargetProgress {
  days: TargetDay[]
  entries: { id: string; date: string; amount: number | null; note: string | null; createdAt: string; leads: TargetLead[] }[]
  /** Leads picked at check-out on the days the target covers. */
  reportLeads: { date: string; leads: TargetLead[] }[]
}

export interface TeamTargets {
  from: string
  to: string
  members: { userId: string; fullName: string; role: UserRole }[]
  targets: TargetProgress[]
}

export interface EmployeeProfile {
  userId: string
  fullName: string
  email: string
  role: UserRole
  phone: string | null
  employeeCode: string | null
  photoUrl: string | null
  joiningDate: string
  isActive: boolean
  isVerified: boolean
  isTemporaryPassword: boolean
  managerId: string | null
  managerName: string | null
  /** Set once the account has been deleted — its history stays viewable to Admins. */
  deletedAt: string | null
}

/** GET /employees/:id/overview — everything shown on the Admin's user detail page. */
export interface EmployeeOverview {
  profile: EmployeeProfile
  leadSummary: {
    total: number
    activeWorkload: number
    conversions: number
    overdueFollowUps: number
    statusBreakdown: Record<LeadStatus, number>
  }
  leads: {
    id: string
    leadNumber: number
    fullName: string
    phone: string
    email: string | null
    source: LeadSource
    status: LeadStatus
    progressStage: LeadProgressStage | null
    progressStageNote: string | null
    leadTemperature: LeadTemperature | null
    lastContactedAt: string | null
    nextFollowUpAt: string | null
    visitStatus: VisitStatus | null
    bookingStatus: BookingStatus | null
    bookingValue: string | null
    assignedAt: string | null
    createdAt: string
    updatedAt: string
    project: { id: string; name: string } | null
  }[]
  leaveRequests: (LeaveRequest & { reviewedBy: { id: string; firstName: string; lastName: string } | null })[]
  /** Targets overlapping this month. */
  targets: TargetProgress[]
  projects: { id: string; name: string; location: string | null; isActive: boolean; assignedAs: string[] }[]
  directReports: { id: string; firstName: string; lastName: string; email: string; role: UserRole; isActive: boolean }[]
  tasks: {
    id: string
    title: string
    taskType: TaskType | null
    priority: TaskPriority
    status: TaskStatus
    dueAt: string | null
    completedAt: string | null
    createdAt: string
    lead: { id: string; fullName: string } | null
  }[]
}

export interface TeamRollupItem {
  userId: string
  fullName: string
  role: UserRole
  attendanceToday: AttendanceStatus | null
  leadSnapshot: {
    inProgress: number
    converted: number
    lost: number
    statusBreakdown: Record<LeadStatus, number>
  }
  /** Targets running today. */
  targets: TargetProgress[]
}

export interface EmployeeActivity {
  id: string
  organizationId: string
  userId: string
  type: EmployeeActivityType
  description: string | null
  leadId: string | null
  lead: { id: string; fullName: string } | null
  occurredAt: string
  createdAt: string
}

export interface TeamActivityItem {
  userId: string
  fullName: string
  role: UserRole
  managerId: string | null
  activities: EmployeeActivity[]
}

export interface ActivityReportDay {
  date: string
  attendance: {
    status: AttendanceStatus
    checkInAt: string | null
    checkOutAt: string | null
    checkOutSummary: string | null
    checkOutCounts: WorkReportCounts | null
    workedLeads: WorkedLead[]
  } | null
  activities: EmployeeActivity[]
}

export interface ActivityReport {
  employee: { id: string; fullName: string; role: UserRole }
  from: string
  to: string
  days: ActivityReportDay[]
}

export interface Task {
  id: string
  organizationId: string
  userId: string
  title: string
  description: string | null
  taskType: TaskType | null
  priority: TaskPriority
  dueAt: string | null
  leadId: string | null
  lead: { id: string; fullName: string; phone: string } | null
  user: { id: string; firstName: string; lastName: string; role: UserRole } | null
  status: TaskStatus
  completedAt: string | null
  createdById: string
  createdBy: { id: string; firstName: string; lastName: string; role: UserRole } | null
  /** Scheduled reminders, earliest first; offset 0 is the one at the due time. */
  reminders?: { offsetMinutes: number; remindAt: string; firedAt: string | null }[]
  createdAt: string
  updatedAt: string
}

export interface Notification {
  id: string
  organizationId: string
  userId: string
  type: NotificationType
  title: string
  message: string
  taskId: string | null
  task: { id: string; title: string; leadId: string | null; status: TaskStatus } | null
  /** The lead a LEAD_* (or re-enquiry) notification is about; null once that lead is deleted. */
  leadId: string | null
  isRead: boolean
  createdAt: string
}

export const WhatsAppIntegrationStatus = {
  PENDING: 'PENDING',
  CONNECTED: 'CONNECTED',
  FAILED: 'FAILED',
  DISABLED: 'DISABLED',
} as const
export type WhatsAppIntegrationStatus = (typeof WhatsAppIntegrationStatus)[keyof typeof WhatsAppIntegrationStatus]

export const WhatsAppMessageDirection = {
  INBOUND: 'INBOUND',
  OUTBOUND: 'OUTBOUND',
} as const
export type WhatsAppMessageDirection = (typeof WhatsAppMessageDirection)[keyof typeof WhatsAppMessageDirection]

export const WhatsAppMessageStatus = {
  QUEUED: 'QUEUED',
  SENT: 'SENT',
  DELIVERED: 'DELIVERED',
  READ: 'READ',
  FAILED: 'FAILED',
} as const
export type WhatsAppMessageStatus = (typeof WhatsAppMessageStatus)[keyof typeof WhatsAppMessageStatus]

/**
 * The Meta identifiers, webhook URL and lastError are admin-only — the backend
 * omits them for every other role, which gets a status-only view.
 */
export interface WhatsAppIntegration {
  id: string
  organizationId: string
  wabaId?: string
  phoneNumberId?: string
  displayPhoneNumber: string | null
  businessName: string | null
  businessManagerId?: string | null
  webhookUrl?: string
  verifyToken?: string
  /** Admin view only: whether webhook signatures can be checked (an App Secret is on file). */
  hasAppSecret?: boolean
  status: WhatsAppIntegrationStatus
  verifiedAt: string | null
  lastError?: string | null
  lastInboundAt: string | null
  lastOutboundAt: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface WhatsAppMessage {
  id: string
  organizationId: string
  integrationId: string
  leadId: string
  waMessageId: string | null
  direction: WhatsAppMessageDirection
  fromPhone: string
  toPhone: string
  messageType: string
  textBody: string | null
  mediaId: string | null
  mediaMimeType: string | null
  mediaFileName: string | null
  mediaSize: number | null
  /** Set once the attachment has been copied into our storage — fetch it from the media endpoint. */
  mediaStorageKey: string | null
  /** Why the attachment could not be stored, if it could not. */
  mediaError: string | null
  status: WhatsAppMessageStatus
  errorCode: string | null
  errorMessage: string | null
  sentByUserId: string | null
  waTimestamp: string | null
  createdAt: string
}

export interface WhatsAppThread {
  lead: { id: string; fullName: string; phone: string; source: LeadSource }
  messages: WhatsAppMessage[]
  windowOpenUntil: string | null
  withinServiceWindow: boolean
}

export interface PlatformIntegration {
  id: string
  platform: LeadSource
  /** Admin/Super Admin only — omitted for Managers, since the URL embeds the webhook token. */
  webhookUrl?: string
  webhookSecret?: string
  rmName: string | null
  rmEmail: string | null
  rmPhone: string | null
  isActive: boolean
  lastReceivedAt: string | null
  fieldMapping: Record<string, string> | null
  createdAt: string
}

export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export interface ApiErrorShape {
  statusCode: number
  error: string
  message: string | string[]
  path: string
  timestamp: string
}
