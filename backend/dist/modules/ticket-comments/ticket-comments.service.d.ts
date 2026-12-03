import { Model } from 'mongoose';
import { TicketCommentDocument } from './schemas/ticket-comment.schema';
import { CreateCommentDto } from './dto/create-comment.dto';
export declare class TicketCommentsService {
    private readonly commentModel;
    constructor(commentModel: Model<TicketCommentDocument>);
    addComment(ticketId: string, createCommentDto: CreateCommentDto, user: any): Promise<TicketCommentDocument>;
    findByTicket(ticketId: string, user: any): Promise<TicketCommentDocument[]>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
