import mongoose, { HydratedDocument } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
import { Department } from '../../departments/schemas/department.schema';
export type EmployeeDocument = HydratedDocument<Employee>;
export declare class Employee {
    user: User;
    employeeId: string;
    department: Department;
    designation: string;
    phone?: string;
    joiningDate: Date;
    isActive: boolean;
}
export declare const EmployeeSchema: mongoose.Schema<Employee, mongoose.Model<Employee, any, any, any, any, any, Employee>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Employee, mongoose.Document<unknown, {}, Employee, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Employee & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    user?: mongoose.SchemaDefinitionProperty<User, Employee, mongoose.Document<unknown, {}, Employee, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Employee & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    employeeId?: mongoose.SchemaDefinitionProperty<string, Employee, mongoose.Document<unknown, {}, Employee, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Employee & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    department?: mongoose.SchemaDefinitionProperty<Department, Employee, mongoose.Document<unknown, {}, Employee, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Employee & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    designation?: mongoose.SchemaDefinitionProperty<string, Employee, mongoose.Document<unknown, {}, Employee, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Employee & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    phone?: mongoose.SchemaDefinitionProperty<string, Employee, mongoose.Document<unknown, {}, Employee, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Employee & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    joiningDate?: mongoose.SchemaDefinitionProperty<Date, Employee, mongoose.Document<unknown, {}, Employee, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Employee & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    isActive?: mongoose.SchemaDefinitionProperty<boolean, Employee, mongoose.Document<unknown, {}, Employee, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Employee & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
}, Employee>;
