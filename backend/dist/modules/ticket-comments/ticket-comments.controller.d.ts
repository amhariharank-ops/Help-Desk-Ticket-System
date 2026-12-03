import { TicketCommentsService } from './ticket-comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
export declare class TicketCommentsController {
    private readonly ticketCommentsService;
    constructor(ticketCommentsService: TicketCommentsService);
    create(ticketId: string, createCommentDto: CreateCommentDto, user: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/ticket-comment.schema").TicketComment, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/ticket-comment.schema").TicketComment & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(ticketId: string, user: any): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/ticket-comment.schema").TicketComment, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/ticket-comment.schema").TicketComment & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    remove(commentId: string): Promise<{
        message: string;
    }>;
}
