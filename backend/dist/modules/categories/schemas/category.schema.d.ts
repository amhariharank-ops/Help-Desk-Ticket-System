import mongoose, { HydratedDocument } from 'mongoose';
import { Department } from '../../departments/schemas/department.schema';
export type CategoryDocument = HydratedDocument<Category>;
export declare class Category {
    name: string;
    department: Department;
    description: string;
    isActive: boolean;
}
export declare const CategorySchema: mongoose.Schema<Category, mongoose.Model<Category, any, any, any, any, any, Category>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Category, mongoose.Document<unknown, {}, Category, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Category & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    name?: mongoose.SchemaDefinitionProperty<string, Category, mongoose.Document<unknown, {}, Category, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Category & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    department?: mongoose.SchemaDefinitionProperty<Department, Category, mongoose.Document<unknown, {}, Category, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Category & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    description?: mongoose.SchemaDefinitionProperty<string, Category, mongoose.Document<unknown, {}, Category, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Category & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    isActive?: mongoose.SchemaDefinitionProperty<boolean, Category, mongoose.Document<unknown, {}, Category, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Category & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
}, Category>;
