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
exports.TicketsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const ticket_schema_1 = require("./schemas/ticket.schema");
const role_enum_1 = require("../../common/enums/role.enum");
const ticket_status_enum_1 = require("../../common/enums/ticket-status.enum");
let TicketsService = class TicketsService {
    constructor(ticketModel) {
        this.ticketModel = ticketModel;
    }
    async generateTicketNumber() {
        const count = await this.ticketModel.countDocuments().exec();
        const nextNum = 1000 + count + 1;
        return `HDT-${nextNum}`;
    }
    async create(createTicketDto, user) {
        const ticketNumber = await this.generateTicketNumber();
        const ticket = new this.ticketModel({
            ...createTicketDto,
            ticketNumber,
            status: ticket_status_enum_1.TicketStatus.OPEN,
            createdBy: user.userId,
        });
        const saved = await ticket.save();
        return this.findById(saved._id.toString());
    }
    async findAll(filterDto, user) {
        const query = {};
        if (user.role === role_enum_1.Role.EMPLOYEE) {
            query.createdBy = user.userId;
        }
        else if (user.role === role_enum_1.Role.SUPPORT_ENGINEER) {
            if (!filterDto.status) {
                query.$or = [{ assignedTo: user.userId }, { assignedTo: null }];
            }
        }
        if (filterDto.status) {
            query.status = filterDto.status;
        }
        if (filterDto.department) {
            query.department = filterDto.department;
        }
        if (filterDto.category) {
            query.category = filterDto.category;
        }
        if (filterDto.priority) {
            query.priority = filterDto.priority;
        }
        if (filterDto.search) {
            query.$or = [
                { ticketNumber: { $regex: filterDto.search, $options: 'i' } },
                { title: { $regex: filterDto.search, $options: 'i' } },
            ];
        }
        return this.ticketModel
            .find(query)
            .populate('department', 'name')
            .populate('category', 'name')
            .populate('priority', 'name colorHex slaHours')
            .populate('createdBy', 'name email role avatar')
            .populate('assignedTo', 'name email role avatar')
            .sort({ createdAt: -1 })
            .exec();
    }
    async findById(id) {
        const ticket = await this.ticketModel
            .findById(id)
            .populate('department', 'name')
            .populate('category', 'name')
            .populate('priority', 'name colorHex slaHours')
            .populate('createdBy', 'name email role avatar')
            .populate('assignedTo', 'name email role avatar')
            .exec();
        if (!ticket) {
            throw new common_1.NotFoundException(`Ticket with ID ${id} not found`);
        }
        return ticket;
    }
    async assign(id, assignTicketDto) {
        const ticket = await this.findById(id);
        ticket.assignedTo = assignTicketDto.assignedTo;
        if (ticket.status === ticket_status_enum_1.TicketStatus.OPEN) {
            ticket.status = ticket_status_enum_1.TicketStatus.ASSIGNED;
        }
        await ticket.save();
        return this.findById(id);
    }
    async updateStatus(id, updateStatusDto, user) {
        const ticket = await this.findById(id);
        const currentStatus = ticket.status;
        const targetStatus = updateStatusDto.status;
        const allowedTransitions = ticket_status_enum_1.VALID_STATUS_TRANSITIONS[currentStatus] || [];
        if (!allowedTransitions.includes(targetStatus)) {
            throw new common_1.BadRequestException(`Invalid status transition from '${currentStatus}' to '${targetStatus}'. Allowed: [${allowedTransitions.join(', ')}]`);
        }
        if (user.role === role_enum_1.Role.EMPLOYEE) {
            if (targetStatus !== ticket_status_enum_1.TicketStatus.CLOSED &&
                targetStatus !== ticket_status_enum_1.TicketStatus.REOPENED) {
                throw new common_1.ForbiddenException('Employees can only close or reopen their own tickets');
            }
            const creatorId = (ticket.createdBy._id || ticket.createdBy).toString();
            if (creatorId !== user.userId) {
                throw new common_1.ForbiddenException('You can only update your own tickets');
            }
        }
        ticket.status = targetStatus;
        if (updateStatusDto.resolutionNotes) {
            ticket.resolutionNotes = updateStatusDto.resolutionNotes;
        }
        if (targetStatus === ticket_status_enum_1.TicketStatus.RESOLVED) {
            ticket.resolvedAt = new Date();
        }
        else if (targetStatus === ticket_status_enum_1.TicketStatus.CLOSED) {
            ticket.closedAt = new Date();
        }
        else if (targetStatus === ticket_status_enum_1.TicketStatus.REOPENED) {
            ticket.reopenedAt = new Date();
        }
        await ticket.save();
        return this.findById(id);
    }
    async delete(id) {
        const result = await this.ticketModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new common_1.NotFoundException(`Ticket with ID ${id} not found`);
        }
        return { message: 'Ticket deleted successfully' };
    }
};
exports.TicketsService = TicketsService;
exports.TicketsService = TicketsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(ticket_schema_1.Ticket.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], TicketsService);
