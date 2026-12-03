import { Model } from 'mongoose';
import { DepartmentDocument } from './schemas/department.schema';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';
export declare class DepartmentsService {
    private readonly departmentModel;
    constructor(departmentModel: Model<DepartmentDocument>);
    create(createDepartmentDto: CreateDepartmentDto): Promise<DepartmentDocument>;
    findAll(activeOnly?: boolean): Promise<DepartmentDocument[]>;
    findById(id: string): Promise<DepartmentDocument>;
    update(id: string, updateDepartmentDto: UpdateDepartmentDto): Promise<DepartmentDocument>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
