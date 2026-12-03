import { HydratedDocument } from 'mongoose';
export type PriorityDocument = HydratedDocument<Priority>;
export declare class Priority {
    name: string;
    slaHours: number;
    colorHex: string;
    order: number;
    isActive: boolean;
}
export declare const PrioritySchema: import("mongoose").Schema<Priority, import("mongoose").Model<Priority, any, any, any, any, any, Priority>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Priority, import("mongoose").Document<unknown, {}, Priority, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Priority & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Priority, import("mongoose").Document<unknown, {}, Priority, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Priority & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    slaHours?: import("mongoose").SchemaDefinitionProperty<number, Priority, import("mongoose").Document<unknown, {}, Priority, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Priority & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    colorHex?: import("mongoose").SchemaDefinitionProperty<string, Priority, import("mongoose").Document<unknown, {}, Priority, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Priority & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    order?: import("mongoose").SchemaDefinitionProperty<number, Priority, import("mongoose").Document<unknown, {}, Priority, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Priority & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Priority, import("mongoose").Document<unknown, {}, Priority, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Priority & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
}, Priority>;
