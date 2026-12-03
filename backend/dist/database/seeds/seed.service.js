"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const bcrypt = __importStar(require("bcrypt"));
const user_schema_1 = require("../../modules/users/schemas/user.schema");
const department_schema_1 = require("../../modules/departments/schemas/department.schema");
const category_schema_1 = require("../../modules/categories/schemas/category.schema");
const priority_schema_1 = require("../../modules/priorities/schemas/priority.schema");
const employee_schema_1 = require("../../modules/employees/schemas/employee.schema");
const ticket_schema_1 = require("../../modules/tickets/schemas/ticket.schema");
const ticket_comment_schema_1 = require("../../modules/ticket-comments/schemas/ticket-comment.schema");
const role_enum_1 = require("../../common/enums/role.enum");
const ticket_status_enum_1 = require("../../common/enums/ticket-status.enum");
let SeedService = SeedService_1 = class SeedService {
    constructor(userModel, departmentModel, categoryModel, priorityModel, employeeModel, ticketModel, commentModel) {
        this.userModel = userModel;
        this.departmentModel = departmentModel;
        this.categoryModel = categoryModel;
        this.priorityModel = priorityModel;
        this.employeeModel = employeeModel;
        this.ticketModel = ticketModel;
        this.commentModel = commentModel;
        this.logger = new common_1.Logger(SeedService_1.name);
    }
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
                role: role_enum_1.Role.ADMIN,
                phone: '+1 555-0100',
                isActive: true,
            });
            const engineerUser = await this.userModel.create({
                name: 'Alex Support',
                email: 'engineer@helpdesk.com',
                password: defaultPassword,
                role: role_enum_1.Role.SUPPORT_ENGINEER,
                phone: '+1 555-0101',
                isActive: true,
            });
            const employeeUser = await this.userModel.create({
                name: 'Hariharan',
                email: 'employee@helpdesk.com',
                password: defaultPassword,
                role: role_enum_1.Role.EMPLOYEE,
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
                department: itDept._id,
                description: 'Laptops, monitors, keyboards, docks',
                isActive: true,
            });
            const swCat = await this.categoryModel.create({
                name: 'Software & Licenses',
                department: itDept._id,
                description: 'Operating systems, IDEs, office suite access',
                isActive: true,
            });
            const netCat = await this.categoryModel.create({
                name: 'Network & VPN',
                department: itDept._id,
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
                user: employeeUser._id,
                employeeId: 'EMP-1001',
                department: hrDept._id,
                designation: 'HR Coordinator',
                phone: '+1 555-0102',
                joiningDate: new Date('2024-01-15'),
                isActive: true,
            });
            await this.employeeModel.create({
                user: engineerUser._id,
                employeeId: 'ENG-2001',
                department: itDept._id,
                designation: 'Senior Desktop Engineer',
                phone: '+1 555-0101',
                joiningDate: new Date('2023-06-01'),
                isActive: true,
            });
            const ticket1 = await this.ticketModel.create({
                ticketNumber: 'HDT-1001',
                title: 'Monitor display flickering intermittently',
                description: 'External Dell 27-inch monitor flickers every 10 minutes when connected via HDMI.',
                department: itDept._id,
                category: hwCat._id,
                priority: medPriority._id,
                status: ticket_status_enum_1.TicketStatus.ASSIGNED,
                createdBy: employeeUser._id,
                assignedTo: engineerUser._id,
            });
            const ticket2 = await this.ticketModel.create({
                ticketNumber: 'HDT-1002',
                title: 'VPN access timeout for remote worker',
                description: 'Unable to connect to internal staging database via VPN client.',
                department: itDept._id,
                category: netCat._id,
                priority: highPriority._id,
                status: ticket_status_enum_1.TicketStatus.IN_PROGRESS,
                createdBy: employeeUser._id,
                assignedTo: engineerUser._id,
            });
            await this.commentModel.create({
                ticket: ticket1._id,
                author: engineerUser._id,
                comment: 'I will bring a replacement Thunderbolt cable by 2 PM to test.',
                isInternalNote: false,
            });
            await this.commentModel.create({
                ticket: ticket2._id,
                author: engineerUser._id,
                comment: 'Verified LDAP directory sync issue. Resetting routing rule.',
                isInternalNote: true,
            });
            this.logger.log('Database successfully seeded with default collections & accounts!');
            this.logger.log('Default Credentials:');
            this.logger.log('Admin: admin@helpdesk.com / Admin123!');
            this.logger.log('Engineer: engineer@helpdesk.com / Admin123!');
            this.logger.log('Employee: employee@helpdesk.com / Admin123!');
        }
        catch (error) {
            this.logger.error('Error seeding database:', error);
        }
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(1, (0, mongoose_1.InjectModel)(department_schema_1.Department.name)),
    __param(2, (0, mongoose_1.InjectModel)(category_schema_1.Category.name)),
    __param(3, (0, mongoose_1.InjectModel)(priority_schema_1.Priority.name)),
    __param(4, (0, mongoose_1.InjectModel)(employee_schema_1.Employee.name)),
    __param(5, (0, mongoose_1.InjectModel)(ticket_schema_1.Ticket.name)),
    __param(6, (0, mongoose_1.InjectModel)(ticket_comment_schema_1.TicketComment.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], SeedService);
//# sourceMappingURL=seed.service.js.map