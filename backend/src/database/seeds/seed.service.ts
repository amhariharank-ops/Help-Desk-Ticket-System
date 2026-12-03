import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from '../../modules/users/schemas/user.schema';
import { Department, DepartmentDocument } from '../../modules/departments/schemas/department.schema';
import { Category, CategoryDocument } from '../../modules/categories/schemas/category.schema';
import { Priority, PriorityDocument } from '../../modules/priorities/schemas/priority.schema';
import { Employee, EmployeeDocument } from '../../modules/employees/schemas/employee.schema';
import { Ticket, TicketDocument } from '../../modules/tickets/schemas/ticket.schema';
import { TicketComment, TicketCommentDocument } from '../../modules/ticket-comments/schemas/ticket-comment.schema';
import { Role } from '../../common/enums/role.enum';
import { TicketStatus } from '../../common/enums/ticket-status.enum';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    @InjectModel(Department.name) private readonly departmentModel: Model<DepartmentDocument>,
    @InjectModel(Category.name) private readonly categoryModel: Model<CategoryDocument>,
    @InjectModel(Priority.name) private readonly priorityModel: Model<PriorityDocument>,
    @InjectModel(Employee.name) private readonly employeeModel: Model<EmployeeDocument>,
    @InjectModel(Ticket.name) private readonly ticketModel: Model<TicketDocument>,
    @InjectModel(TicketComment.name) private readonly commentModel: Model<TicketCommentDocument>,
  ) {}

  async onApplicationBootstrap() {
    await this.seedDatabase();
  }

  async seedDatabase() {
    try {
      const usersCount = await this.userModel.countDocuments();
      if (usersCount > 0) {
        this.logger.log('Database already seeded. Skipping initial seeding.');
        return;
      }

      this.logger.log('Seeding initial database data...');
      const salt = await bcrypt.genSalt(10);
      const defaultPassword = await bcrypt.hash('Admin123!', salt);

      
      const adminUser = await this.userModel.create({
        name: 'System Administrator',
        email: 'admin@helpdesk.com',
        password: defaultPassword,
        role: Role.ADMIN,
        phone: '+1 555-0100',
        isActive: true,
      });

      const engineerUser = await this.userModel.create({
        name: 'Alex Support',
        email: 'engineer@helpdesk.com',
        password: defaultPassword,
        role: Role.SUPPORT_ENGINEER,
        phone: '+1 555-0101',
        isActive: true,
      });

      const employeeUser = await this.userModel.create({
        name: 'Hariharan',
        email: 'employee@helpdesk.com',
        password: defaultPassword,
        role: Role.EMPLOYEE,
        phone: '+1 555-0102',
        isActive: true,
      });

      
      const itDept = await this.departmentModel.create({
        name: 'Information Technology',
        description: 'Handles software, hardware, networks and security.',
        isActive: true,
      });

      const hrDept = await this.departmentModel.create({
        name: 'Human Resources',
        description: 'Employee onboarding, payroll and policies.',
        isActive: true,
      });

      const facilitiesDept = await this.departmentModel.create({
        name: 'Facilities & Operations',
        description: 'Office desk assignments, air conditioning, keys.',
        isActive: true,
      });

      
      const hwCat = await this.categoryModel.create({
        name: 'Hardware & Peripherals',
        department: itDept._id as any,
        description: 'Laptops, monitors, keyboards, docks',
        isActive: true,
      });

      const swCat = await this.categoryModel.create({
        name: 'Software & Licenses',
        department: itDept._id as any,
        description: 'Operating systems, IDEs, office suite access',
        isActive: true,
      });

      const netCat = await this.categoryModel.create({
        name: 'Network & VPN',
        department: itDept._id as any,
        description: 'Wi-Fi, VPN connectivity, firewall issues',
        isActive: true,
      });

      
      const lowPriority = await this.priorityModel.create({
        name: 'Low',
        slaHours: 48,
        colorHex: '#4caf50',
        order: 1,
        isActive: true,
      });

      const medPriority = await this.priorityModel.create({
        name: 'Medium',
        slaHours: 24,
        colorHex: '#ff9800',
        order: 2,
        isActive: true,
      });

      const highPriority = await this.priorityModel.create({
        name: 'High',
        slaHours: 8,
        colorHex: '#f44336',
        order: 3,
        isActive: true,
      });

      const urgentPriority = await this.priorityModel.create({
        name: 'Urgent',
        slaHours: 4,
        colorHex: '#9c27b0',
        order: 4,
        isActive: true,
      });

      
      await this.employeeModel.create({
        user: employeeUser._id as any,
        employeeId: 'EMP-1001',
        department: hrDept._id as any,
        designation: 'HR Coordinator',
        phone: '+1 555-0102',
        joiningDate: new Date('2024-01-15'),
        isActive: true,
      });

      await this.employeeModel.create({
        user: engineerUser._id as any,
        employeeId: 'ENG-2001',
        department: itDept._id as any,
        designation: 'Senior Desktop Engineer',
        phone: '+1 555-0101',
        joiningDate: new Date('2023-06-01'),
        isActive: true,
      });

      
      const ticket1 = await this.ticketModel.create({
        ticketNumber: 'HDT-1001',
        title: 'Monitor display flickering intermittently',
        description: 'External Dell 27-inch monitor flickers every 10 minutes when connected via HDMI.',
        department: itDept._id as any,
        category: hwCat._id as any,
        priority: medPriority._id as any,
        status: TicketStatus.ASSIGNED,
        createdBy: employeeUser._id as any,
        assignedTo: engineerUser._id as any,
      });

      const ticket2 = await this.ticketModel.create({
        ticketNumber: 'HDT-1002',
        title: 'VPN access timeout for remote worker',
        description: 'Unable to connect to internal staging database via VPN client.',
        department: itDept._id as any,
        category: netCat._id as any,
        priority: highPriority._id as any,
        status: TicketStatus.IN_PROGRESS,
        createdBy: employeeUser._id as any,
        assignedTo: engineerUser._id as any,
      });

      
      await this.commentModel.create({
        ticket: ticket1._id as any,
        author: engineerUser._id as any,
        comment: 'I will bring a replacement Thunderbolt cable by 2 PM to test.',
        isInternalNote: false,
      });

      await this.commentModel.create({
        ticket: ticket2._id as any,
        author: engineerUser._id as any,
        comment: 'Verified LDAP directory sync issue. Resetting routing rule.',
        isInternalNote: true,
      });

      this.logger.log('Database successfully seeded with default collections & accounts!');
      this.logger.log('Default Credentials:');
      this.logger.log('Admin: admin@helpdesk.com / Admin123!');
      this.logger.log('Engineer: engineer@helpdesk.com / Admin123!');
      this.logger.log('Employee: employee@helpdesk.com / Admin123!');
    } catch (error) {
      this.logger.error('Error seeding database:', error);
    }
  }
}
