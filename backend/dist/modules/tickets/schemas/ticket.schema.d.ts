import mongoose, { HydratedDocument } from 'mongoose';
import { TicketStatus } from '../../../common/enums/ticket-status.enum';
import { User } from '../../users/schemas/user.schema';
import { Department } from '../../departments/schemas/department.schema';
import { Category } from '../../categories/schemas/category.schema';
import { Priority } from '../../priorities/schemas/priority.schema';
export type TicketDocument = HydratedDocument<Ticket>;
export declare class Ticket {
    ticketNumber: string;
    title: string;
    description: string;
    department: Department;
    category: Category;
    priority: Priority;
    status: TicketStatus;
    createdBy: User;
    assignedTo: User | null;
    resolutionNotes?: string;
    resolvedAt?: Date;
    closedAt?: Date;
    reopenedAt?: Date;
}
export declare const TicketSchema: mongoose.Schema<Ticket, mongoose.Model<Ticket, any, any, any, any, any, Ticket>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Ticket, mongoose.Document<unknown, {}, Ticket, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    ticketNumber?: mongoose.SchemaDefinitionProperty<string, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    title?: mongoose.SchemaDefinitionProperty<string, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    description?: mongoose.SchemaDefinitionProperty<string, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    department?: mongoose.SchemaDefinitionProperty<Department, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    category?: mongoose.SchemaDefinitionProperty<Category, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    priority?: mongoose.SchemaDefinitionProperty<Priority, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    status?: mongoose.SchemaDefinitionProperty<TicketStatus, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    createdBy?: mongoose.SchemaDefinitionProperty<User, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    assignedTo?: mongoose.SchemaDefinitionProperty<User, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    resolutionNotes?: mongoose.SchemaDefinitionProperty<string, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    resolvedAt?: mongoose.SchemaDefinitionProperty<Date, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    closedAt?: mongoose.SchemaDefinitionProperty<Date, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    reopenedAt?: mongoose.SchemaDefinitionProperty<Date, Ticket, mongoose.Document<unknown, {}, Ticket, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ticket & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
}, Ticket>;
