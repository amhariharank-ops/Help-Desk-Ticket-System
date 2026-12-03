import mongoose, { HydratedDocument } from 'mongoose';
import { Ticket } from '../../tickets/schemas/ticket.schema';
import { User } from '../../users/schemas/user.schema';
export type TicketCommentDocument = HydratedDocument<TicketComment>;
export declare class TicketComment {
    ticket: Ticket;
    author: User;
    comment: string;
    isInternalNote: boolean;
}
export declare const TicketCommentSchema: mongoose.Schema<TicketComment, mongoose.Model<TicketComment, any, any, any, any, any, TicketComment>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TicketComment, mongoose.Document<unknown, {}, TicketComment, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<TicketComment & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    ticket?: mongoose.SchemaDefinitionProperty<Ticket, TicketComment, mongoose.Document<unknown, {}, TicketComment, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<TicketComment & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    author?: mongoose.SchemaDefinitionProperty<User, TicketComment, mongoose.Document<unknown, {}, TicketComment, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<TicketComment & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    comment?: mongoose.SchemaDefinitionProperty<string, TicketComment, mongoose.Document<unknown, {}, TicketComment, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<TicketComment & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    isInternalNote?: mongoose.SchemaDefinitionProperty<boolean, TicketComment, mongoose.Document<unknown, {}, TicketComment, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<TicketComment & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
}, TicketComment>;
