export enum Role {
  ADMIN = 'ADMIN',
  SUPPORT_ENGINEER = 'SUPPORT_ENGINEER',
  EMPLOYEE = 'EMPLOYEE',
}

export enum TicketStatus {
  OPEN = 'OPEN',
  ASSIGNED = 'ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED',
  REOPENED = 'REOPENED',
}

export interface User {
  userId: string;
  _id?: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  avatar?: string;
  isActive?: boolean;
}

export interface Department {
  _id: string;
  name: string;
  description?: string;
  isActive: boolean;
}

export interface Category {
  _id: string;
  name: string;
  department: Department | string;
  description?: string;
  isActive: boolean;
}

export interface Priority {
  _id: string;
  name: string;
  slaHours: number;
  colorHex: string;
  order: number;
  isActive: boolean;
}

export interface Employee {
  _id: string;
  user: User;
  employeeId: string;
  department: Department;
  designation: string;
  phone?: string;
  joiningDate?: string;
  isActive: boolean;
}

export interface Ticket {
  _id: string;
  ticketNumber: string;
  title: string;
  description: string;
  department: Department;
  category: Category;
  priority: Priority;
  status: TicketStatus;
  createdBy: User;
  assignedTo: User | null;
  resolutionNotes?: string;
  resolvedAt?: string;
  closedAt?: string;
  reopenedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TicketComment {
  _id: string;
  ticket: string;
  author: User;
  comment: string;
  isInternalNote: boolean;
  createdAt: string;
}

export interface DashboardStats {
  totalTickets: number;
  statusCounts: Record<TicketStatus, number>;
  extraMetrics: {
    totalUsers?: number;
    totalEmployees?: number;
    totalDepartments?: number;
    assignedToMe?: number;
    inProgressByMe?: number;
    resolvedByMe?: number;
  };
  recentTickets: Ticket[];
}
