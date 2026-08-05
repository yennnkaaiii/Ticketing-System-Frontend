// NOTE: these values must match the backend's RoleEnum exactly
// (app/models/user.py), which stores/returns roles as uppercase strings.
export const ROLES = {
  USER: 'USER',
  PM_IT: 'PM_IT',
  STAFF_IT: 'STAFF_IT',
};

export const ROLE_LABELS = {
  [ROLES.USER]: 'User',
  [ROLES.PM_IT]: 'PM IT',
  [ROLES.STAFF_IT]: 'Staff IT',
};

export const TICKET_STATUS = {
  OPEN: 'OPEN',
  ASSIGNED: 'ASSIGNED',
  IN_PROGRESS: 'IN_PROGRESS',
  QA: 'QA',
  DONE: 'DONE',
};

// Ordered list used to enforce the linear workflow from the spec:
// OPEN -> ASSIGNED -> IN PROGRESS -> QA -> DONE
export const STATUS_FLOW = [
  TICKET_STATUS.OPEN,
  TICKET_STATUS.ASSIGNED,
  TICKET_STATUS.IN_PROGRESS,
  TICKET_STATUS.QA,
  TICKET_STATUS.DONE,
];

export const STATUS_LABELS = {
  [TICKET_STATUS.OPEN]: 'Open',
  [TICKET_STATUS.ASSIGNED]: 'Assigned',
  [TICKET_STATUS.IN_PROGRESS]: 'In Progress',
  [TICKET_STATUS.QA]: 'QA',
  [TICKET_STATUS.DONE]: 'Done',
};

export const STATUS_COLORS = {
  [TICKET_STATUS.OPEN]: 'bg-indigo-100 text-indigo-700',
  [TICKET_STATUS.ASSIGNED]: 'bg-amber-100 text-amber-700',
  [TICKET_STATUS.IN_PROGRESS]: 'bg-blue-100 text-blue-700',
  [TICKET_STATUS.QA]: 'bg-purple-100 text-purple-700',
  [TICKET_STATUS.DONE]: 'bg-green-100 text-green-700',
};

export const TICKET_PRIORITY = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL',
};

export const PRIORITY_LABELS = {
  [TICKET_PRIORITY.LOW]: 'Low',
  [TICKET_PRIORITY.MEDIUM]: 'Medium',
  [TICKET_PRIORITY.HIGH]: 'High',
  [TICKET_PRIORITY.CRITICAL]: 'Critical',
};

export const PRIORITY_COLORS = {
  [TICKET_PRIORITY.LOW]: 'bg-green-100 text-green-700',
  [TICKET_PRIORITY.MEDIUM]: 'bg-yellow-100 text-yellow-700',
  [TICKET_PRIORITY.HIGH]: 'bg-orange-100 text-orange-700',
  [TICKET_PRIORITY.CRITICAL]: 'bg-red-100 text-red-700',
};

export const TICKET_TYPE = {
  BUG: 'BUG',
  FEATURE_REQUEST: 'FEATURE_REQUEST',
};

export const TICKET_TYPE_LABELS = {
  [TICKET_TYPE.BUG]: 'Bug',
  [TICKET_TYPE.FEATURE_REQUEST]: 'Feature Request',
};

export const PAGE_SIZE_OPTIONS = [10, 20, 50];
export const DEFAULT_PAGE_SIZE = 10;

// Which roles may transition a ticket into which next status.
// PM IT and Staff IT can move things forward; regular Users cannot change status at all.
export const CAN_CHANGE_STATUS = [ROLES.PM_IT, ROLES.STAFF_IT];
export const CAN_ASSIGN_TICKET = [ROLES.PM_IT];
export const CAN_CHANGE_PRIORITY = [ROLES.PM_IT];
