import { TicketStatus } from '../../../common/enums/ticket-status.enum';
export declare class FilterTicketDto {
    status?: TicketStatus;
    department?: string;
    category?: string;
    priority?: string;
    search?: string;
}
