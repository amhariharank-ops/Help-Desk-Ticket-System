import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ticket, TicketDocument } from '../tickets/schemas/ticket.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import { Department, DepartmentDocument } from '../departments/schemas/department.schema';
import { Employee, EmployeeDocument } from '../employees/schemas/employee.schema';
import { Role } from '../../common/enums/role.enum';
import { TicketStatus } from '../../common/enums/ticket-status.enum';

@Injectable()
export class DashboardService {
  constructor(
    @InjectModel(Ticket.name)
    private readonly ticketModel: Model<TicketDocument>,
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
    @InjectModel(Department.name)
    private readonly departmentModel: Model<DepartmentDocument>,
    @InjectModel(Employee.name)
    private readonly employeeModel: Model<EmployeeDocument>,
  ) {}

  async getDashboardStats(user: any) {
    const isEmployee = user.role === Role.EMPLOYEE;
    const isEngineer = user.role === Role.SUPPORT_ENGINEER;

    const baseFilter: any = {};
    if (isEmployee) {
      baseFilter.createdBy = user.userId;
    }

    const totalTickets = await this.ticketModel.countDocuments(baseFilter);

    // Counts by status
    const statusCounts: Record<string, number> = {};
    for (const status of Object.values(TicketStatus)) {
      statusCounts[status] = await this.ticketModel.countDocuments({
        ...baseFilter,
        status,
      });
    }

    // Role-specific metrics
    let extraMetrics: Record<string, any> = {};

    if (user.role === Role.ADMIN) {
      const totalUsers = await this.userModel.countDocuments();
      const totalEmployees = await this.employeeModel.countDocuments();
      const totalDepartments = await this.departmentModel.countDocuments();

      extraMetrics = {
        totalUsers,
        totalEmployees,
        totalDepartments,
      };
    } else if (isEngineer) {
      const assignedToMe = await this.ticketModel.countDocuments({
        assignedTo: user.userId,
      });
      const inProgressByMe = await this.ticketModel.countDocuments({
        assignedTo: user.userId,
        status: TicketStatus.IN_PROGRESS,
      });
      const resolvedByMe = await this.ticketModel.countDocuments({
        assignedTo: user.userId,
        status: TicketStatus.RESOLVED,
      });

      extraMetrics = {
        assignedToMe,
        inProgressByMe,
        resolvedByMe,
      };
    }

    // Recent 5 tickets
    const recentTickets = await this.ticketModel
      .find(baseFilter)
      .populate('department', 'name')
      .populate('category', 'name')
      .populate('priority', 'name colorHex')
      .populate('createdBy', 'name')
      .populate('assignedTo', 'name')
      .sort({ createdAt: -1 })
      .limit(5)
      .exec();

    return {
      totalTickets,
      statusCounts,
      extraMetrics,
      recentTickets,
    };
  }
}
