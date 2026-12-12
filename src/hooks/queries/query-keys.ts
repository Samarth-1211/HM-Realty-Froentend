export const queryKeys = {
  users: {
    all: ['users'] as const,
    deleted: ['users', 'deleted'] as const,
    detail: (id: string) => ['users', id] as const,
    deletionImpact: (id: string) => ['users', id, 'deletion-impact'] as const,
  },
  organizations: {
    list: (query?: unknown) => ['organizations', query] as const,
    detail: (id: string) => ['organizations', id] as const,
  },
  managers: {
    all: ['managers'] as const,
    detail: (id: string) => ['managers', id] as const,
  },
  projects: {
    all: ['projects'] as const,
    detail: (id: string) => ['projects', id] as const,
    managers: (id: string) => ['projects', id, 'managers'] as const,
  },
  team: {
    list: (query?: unknown) => ['team-members', query] as const,
    detail: (id: string) => ['team-members', id] as const,
    peers: ['team-members', 'peers'] as const,
  },
  leads: {
    list: (query?: unknown) => ['leads', query] as const,
    detail: (id: string) => ['leads', id] as const,
    handedOver: ['leads', 'handed-over'] as const,
    siteVisits: (id: string) => ['leads', id, 'site-visits'] as const,
    teamPerformance: ['leads', 'team-performance'] as const,
    // Under the 'leads' prefix on purpose: every lead mutation's
    // invalidateQueries(['leads']) refreshes the nav dot too.
    unseenCount: ['leads', 'unseen-count'] as const,
    // Outside the 'leads' prefix: finishing an upload refreshes every lead list without refetching itself.
    import: (id: string) => ['lead-imports', id] as const,
    imports: (query?: unknown) => ['lead-imports', 'list', query] as const,
  },
  employees: {
    teamSummary: ['employees', 'team-summary'] as const,
    teamRollup: ['employees', 'team-rollup'] as const,
    summary: (id: string) => ['employees', id, 'summary'] as const,
    profile: (id: string) => ['employees', id, 'profile'] as const,
    overview: (id: string) => ['employees', id, 'overview'] as const,
  },
  attendance: {
    today: ['attendance', 'today'] as const,
    mine: (query?: unknown) => ['attendance', 'me', query] as const,
    team: (date?: string) => ['attendance', 'team', date] as const,
    org: (date?: string) => ['attendance', 'org', date] as const,
    forEmployee: (id: string, query?: unknown) => ['attendance', id, query] as const,
  },
  leave: {
    mine: ['leave', 'me'] as const,
    teamPending: ['leave', 'team', 'pending'] as const,
    org: (status?: string) => ['leave', 'org', status] as const,
  },
  targets: {
    mine: (query?: unknown) => ['targets', 'me', query] as const,
    team: (query?: unknown) => ['targets', 'team', query] as const,
    detail: (id: string) => ['targets', 'detail', id] as const,
  },
  integrations: {
    all: ['platform-integrations'] as const,
    detail: (id: string) => ['platform-integrations', id] as const,
  },
  leadAllocation: {
    settings: ['lead-allocation', 'settings'] as const,
  },
  staffAlerts: {
    all: ['staff-alerts'] as const,
    templates: ['staff-alerts', 'templates'] as const,
  },
  whatsappIntegration: {
    detail: ['whatsapp-integration'] as const,
  },
  whatsappChat: {
    inbox: ['whatsapp-chat', 'inbox'] as const,
    thread: (leadId: string) => ['whatsapp-chat', leadId] as const,
    media: (messageId: string) => ['whatsapp-chat', 'media', messageId] as const,
    templates: ['whatsapp-chat', 'templates'] as const,
  },
  whatsappAds: {
    all: ['whatsapp-ads'] as const,
  },
  whatsappDebug: {
    health: ['whatsapp-debug', 'health'] as const,
    events: (filter: string) => ['whatsapp-debug', 'events', filter] as const,
    event: (id: string) => ['whatsapp-debug', 'event', id] as const,
    trace: ['whatsapp-debug', 'trace'] as const,
  },
  activities: {
    mine: (date?: string) => ['activities', 'me', date] as const,
    team: (date?: string) => ['activities', 'team', date] as const,
    org: (date?: string) => ['activities', 'org', date] as const,
    report: (query?: unknown) => ['activities', 'report', query] as const,
  },
  tasks: {
    mine: (query?: unknown) => ['tasks', 'me', query] as const,
    assignedByMe: (query?: unknown) => ['tasks', 'assigned-by-me', query] as const,
    detail: (id: string) => ['tasks', id] as const,
  },
  notifications: {
    list: (unreadOnly?: boolean) => ['notifications', unreadOnly] as const,
    unreadCount: ['notifications', 'unread-count'] as const,
  },
  followUps: {
    leads: (query?: unknown) => ['follow-ups', 'leads', query] as const,
    templates: ['follow-ups', 'templates'] as const,
    broadcasts: (page?: number) => ['follow-ups', 'broadcasts', page] as const,
    broadcast: (id: string) => ['follow-ups', 'broadcast', id] as const,
    recipients: (id: string) => ['follow-ups', 'broadcast', id, 'recipients'] as const,
    managedTemplates: ['follow-ups', 'managed-templates'] as const,
  },
}
