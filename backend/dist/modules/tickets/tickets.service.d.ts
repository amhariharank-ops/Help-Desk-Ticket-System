import { Model } from 'mongoose';
import { TicketDocument } from './schemas/ticket.schema';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { FilterTicketDto } from './dto/filter-ticket.dto';
export declare class TicketsService {
    private readonly ticketModel;
    constructor(ticketModel: Model<TicketDocument>);
    private generateTicketNumber;
    create(createTicketDto: CreateTicketDto, user: any): Promise<TicketDocument>;
    findAll(filterDto: FilterTicketDto, user: any): Promise<TicketDocument[]>;
    findById(id: string): Promise<TicketDocument>;
    assign(id: string, assignTicketDto: AssignTicketDto): Promise<TicketDocument>;
    updateStatus(id: string, updateStatusDto: UpdateTicketStatusDto, user: any): Promise<TicketDocument>;
    delete(id: string): Promise<{
        message: string;
    }>;
}
