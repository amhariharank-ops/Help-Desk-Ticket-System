import { Model } from 'mongoose';
import { EmployeeDocument } from './schemas/employee.schema';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
export declare class EmployeesService {
    private readonly employeeModel;
    constructor(employeeModel: Model<EmployeeDocument>);
    create(createEmployeeDto: CreateEmployeeDto): Promise<EmployeeDocument>;
    findAll(departmentId?: string, activeOnly?: boolean): Promise<EmployeeDocument[]>;
    findById(id: string): Promise<EmployeeDocument>;
    findByUserId(userId: string): Promise<any>;
    update(id: string, updateEmployeeDto: UpdateEmployeeDto): Promise<EmployeeDocument>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
