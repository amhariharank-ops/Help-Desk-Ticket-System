import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { FilterTicketDto } from './dto/filter-ticket.dto';
export declare class TicketsController {
    private readonly ticketsService;
    constructor(ticketsService: TicketsService);
    create(createTicketDto: CreateTicketDto, user: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/ticket.schema").Ticket, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/ticket.schema").Ticket & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(filterDto: FilterTicketDto, user: any): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/ticket.schema").Ticket, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/ticket.schema").Ticket & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/ticket.schema").Ticket, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/ticket.schema").Ticket & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    assign(id: string, assignTicketDto: AssignTicketDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/ticket.schema").Ticket, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/ticket.schema").Ticket & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    updateStatus(id: string, updateStatusDto: UpdateTicketStatusDto, user: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/ticket.schema").Ticket, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/ticket.schema").Ticket & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
