import { Model } from 'mongoose';
import { Ticket, TicketDocument } from '../tickets/schemas/ticket.schema';
import { UserDocument } from '../users/schemas/user.schema';
import { DepartmentDocument } from '../departments/schemas/department.schema';
import { EmployeeDocument } from '../employees/schemas/employee.schema';
export declare class DashboardService {
    private readonly ticketModel;
    private readonly userModel;
    private readonly departmentModel;
    private readonly employeeModel;
    constructor(ticketModel: Model<TicketDocument>, userModel: Model<UserDocument>, departmentModel: Model<DepartmentDocument>, employeeModel: Model<EmployeeDocument>);
    getDashboardStats(user: any): Promise<{
        totalTickets: number;
        statusCounts: Record<string, number>;
        extraMetrics: Record<string, any>;
        recentTickets: (import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Ticket, {}, import("mongoose").DefaultSchemaOptions> & Ticket & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        } & {
            id: string;
        }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, Ticket, {}, import("mongoose").DefaultSchemaOptions> & Ticket & {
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
