import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SeedService } from './seed.service';
import { User, UserSchema } from '../../modules/users/schemas/user.schema';
import { Department, DepartmentSchema } from '../../modules/departments/schemas/department.schema';
import { Category, CategorySchema } from '../../modules/categories/schemas/category.schema';
import { Priority, PrioritySchema } from '../../modules/priorities/schemas/priority.schema';
import { Employee, EmployeeSchema } from '../../modules/employees/schemas/employee.schema';
import { Ticket, TicketSchema } from '../../modules/tickets/schemas/ticket.schema';
import { TicketComment, TicketCommentSchema } from '../../modules/ticket-comments/schemas/ticket-comment.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Department.name, schema: DepartmentSchema },
      { name: Category.name, schema: CategorySchema },
      { name: Priority.name, schema: PrioritySchema },
      { name: Employee.name, schema: EmployeeSchema },
      { name: Ticket.name, schema: TicketSchema },
      { name: TicketComment.name, schema: TicketCommentSchema },
    ]),
  ],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}
