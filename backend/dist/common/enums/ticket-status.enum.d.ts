export declare enum TicketStatus {
    OPEN = "OPEN",
    ASSIGNED = "ASSIGNED",
    IN_PROGRESS = "IN_PROGRESS",
    RESOLVED = "RESOLVED",
    CLOSED = "CLOSED",
    REOPENED = "REOPENED"
}
export declare const VALID_STATUS_TRANSITIONS: Record<TicketStatus, TicketStatus[]>;
