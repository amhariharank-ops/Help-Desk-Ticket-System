import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    getStats(user: any): Promise<{
        totalTickets: number;
        statusCounts: Record<string, number>;
        extraMetrics: Record<string, any>;
        recentTickets: (import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("../tickets/schemas/ticket.schema").Ticket, {}, import("mongoose").DefaultSchemaOptions> & import("../tickets/schemas/ticket.schema").Ticket & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        } & {
            id: string;
        }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, import("../tickets/schemas/ticket.schema").Ticket, {}, import("mongoose").DefaultSchemaOptions> & import("../tickets/schemas/ticket.schema").Ticket & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        } & {
            id: string;
        } & Required<{
            _id: import("mongoose").Types.ObjectId;
        }>)[];
    }>;
}
