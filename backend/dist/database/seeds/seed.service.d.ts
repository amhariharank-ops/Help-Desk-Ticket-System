import { OnApplicationBootstrap } from '@nestjs/common';
import { Model } from 'mongoose';
import { UserDocument } from '../../modules/users/schemas/user.schema';
import { DepartmentDocument } from '../../modules/departments/schemas/department.schema';
import { CategoryDocument } from '../../modules/categories/schemas/category.schema';
import { PriorityDocument } from '../../modules/priorities/schemas/priority.schema';
import { EmployeeDocument } from '../../modules/employees/schemas/employee.schema';
import { TicketDocument } from '../../modules/tickets/schemas/ticket.schema';
import { TicketCommentDocument } from '../../modules/ticket-comments/schemas/ticket-comment.schema';
export declare class SeedService implements OnApplicationBootstrap {
    private readonly userModel;
    private readonly departmentModel;
    private readonly categoryModel;
    private readonly priorityModel;
    private readonly employeeModel;
    private readonly ticketModel;
    private readonly commentModel;
    private readonly logger;
    constructor(userModel: Model<UserDocument>, departmentModel: Model<DepartmentDocument>, categoryModel: Model<CategoryDocument>, priorityModel: Model<PriorityDocument>, employeeModel: Model<EmployeeDocument>, ticketModel: Model<TicketDocument>, commentModel: Model<TicketCommentDocument>);
    onApplicationBootstrap(): Promise<void>;
    seedDatabase(): Promise<void>;
}
