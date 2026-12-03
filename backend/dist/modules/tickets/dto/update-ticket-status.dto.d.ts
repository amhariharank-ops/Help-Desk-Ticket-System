import { TicketStatus } from '../../../common/enums/ticket-status.enum';
export declare class UpdateTicketStatusDto {
    status: TicketStatus;
    resolutionNotes?: string;
}
