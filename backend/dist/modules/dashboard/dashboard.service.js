"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const ticket_schema_1 = require("../tickets/schemas/ticket.schema");
const user_schema_1 = require("../users/schemas/user.schema");
const department_schema_1 = require("../departments/schemas/department.schema");
const employee_schema_1 = require("../employees/schemas/employee.schema");
const role_enum_1 = require("../../common/enums/role.enum");
const ticket_status_enum_1 = require("../../common/enums/ticket-status.enum");
let DashboardService = class DashboardService {
    constructor(ticketModel, userModel, departmentModel, employeeModel) {
        this.ticketModel = ticketModel;
        this.userModel = userModel;
        this.departmentModel = departmentModel;
        this.employeeModel = employeeModel;
    }
    async getDashboardStats(user) {
        const isEmployee = user.role === role_enum_1.Role.EMPLOYEE;
        const isEngineer = user.role === role_enum_1.Role.SUPPORT_ENGINEER;
        const baseFilter = {};
        if (isEmployee) {
            baseFilter.createdBy = user.userId;
        }
        const totalTickets = await this.ticketModel.countDocuments(baseFilter);
        const statusCounts = {};
        for (const status of Object.values(ticket_status_enum_1.TicketStatus)) {
            statusCounts[status] = await this.ticketModel.countDocuments({
                ...baseFilter,
                status,
            });
        }
        let extraMetrics = {};
        if (user.role === role_enum_1.Role.ADMIN) {
            const totalUsers = await this.userModel.countDocuments();
            const totalEmployees = await this.employeeModel.countDocuments();
            const totalDepartments = await this.departmentModel.countDocuments();
            extraMetrics = {
                totalUsers,
                totalEmployees,
                totalDepartments,
            };
        }
        else if (isEngineer) {
            const assignedToMe = await this.ticketModel.countDocuments({
                assignedTo: user.userId,
            });
            const inProgressByMe = await this.ticketModel.countDocuments({
                assignedTo: user.userId,
                status: ticket_status_enum_1.TicketStatus.IN_PROGRESS,
            });
            const resolvedByMe = await this.ticketModel.countDocuments({
                assignedTo: user.userId,
                status: ticket_status_enum_1.TicketStatus.RESOLVED,
            });
            extraMetrics = {
                assignedToMe,
                inProgressByMe,
                resolvedByMe,
            };
        }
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
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(ticket_schema_1.Ticket.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(2, (0, mongoose_1.InjectModel)(department_schema_1.Department.name)),
    __param(3, (0, mongoose_1.InjectModel)(employee_schema_1.Employee.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], DashboardService);
