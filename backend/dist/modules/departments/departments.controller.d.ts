import { DepartmentsService } from './departments.service';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';
export declare class DepartmentsController {
    private readonly departmentsService;
    constructor(departmentsService: DepartmentsService);
    create(createDepartmentDto: CreateDepartmentDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/department.schema").Department, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/department.schema").Department & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(activeOnly?: boolean): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/department.schema").Department, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/department.schema").Department & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/department.schema").Department, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/department.schema").Department & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, updateDepartmentDto: UpdateDepartmentDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/department.schema").Department, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/department.schema").Department & {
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
