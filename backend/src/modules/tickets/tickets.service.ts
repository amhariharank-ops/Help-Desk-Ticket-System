import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ticket, TicketDocument } from './schemas/ticket.schema';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { FilterTicketDto } from './dto/filter-ticket.dto';
import { Role } from '../../common/enums/role.enum';
import {
  TicketStatus,
  VALID_STATUS_TRANSITIONS,
} from '../../common/enums/ticket-status.enum';

@Injectable()
export class TicketsService {
  constructor(
    @InjectModel(Ticket.name)
    private readonly ticketModel: Model<TicketDocument>,
  ) {}

  private async generateTicketNumber(): Promise<string> {
    const count = await this.ticketModel.countDocuments().exec();
    const nextNum = 1000 + count + 1;
    return `HDT-${nextNum}`;
  }

  async create(createTicketDto: CreateTicketDto, user: any): Promise<TicketDocument> {
    const ticketNumber = await this.generateTicketNumber();
    const ticket = new this.ticketModel({
      ...createTicketDto,
      ticketNumber,
      status: TicketStatus.OPEN,
      createdBy: user.userId,
    });
    const saved = await ticket.save();
    return this.findById(saved._id.toString());
  }

  async findAll(filterDto: FilterTicketDto, user: any): Promise<TicketDocument[]> {
    const query: any = {};

    // Role-based visibility filtering
    if (user.role === Role.EMPLOYEE) {
      query.createdBy = user.userId;
    } else if (user.role === Role.SUPPORT_ENGINEER) {
      // Support engineers see tickets assigned to them or unassigned open tickets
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

  async findById(id: string): Promise<TicketDocument> {
    const ticket = await this.ticketModel
      .findById(id)
      .populate('department', 'name')
      .populate('category', 'name')
      .populate('priority', 'name colorHex slaHours')
      .populate('createdBy', 'name email role avatar')
      .populate('assignedTo', 'name email role avatar')
      .exec();

    if (!ticket) {
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }
    return ticket;
  }

  async assign(id: string, assignTicketDto: AssignTicketDto): Promise<TicketDocument> {
    const ticket = await this.findById(id);

    ticket.assignedTo = assignTicketDto.assignedTo as any;
    if (ticket.status === TicketStatus.OPEN) {
      ticket.status = TicketStatus.ASSIGNED;
    }

    await ticket.save();
    return this.findById(id);
  }

  async updateStatus(
    id: string,
    updateStatusDto: UpdateTicketStatusDto,
    user: any,
  ): Promise<TicketDocument> {
    const ticket = await this.findById(id);
    const currentStatus = ticket.status;
    const targetStatus = updateStatusDto.status;

    // Validate workflow transition
    const allowedTransitions = VALID_STATUS_TRANSITIONS[currentStatus] || [];
    if (!allowedTransitions.includes(targetStatus)) {
      throw new BadRequestException(
        `Invalid status transition from '${currentStatus}' to '${targetStatus}'. Allowed: [${allowedTransitions.join(
          ', ',
        )}]`,
      );
    }

    // Role permissions check for transitions
    if (user.role === Role.EMPLOYEE) {
      if (
        targetStatus !== TicketStatus.CLOSED &&
        targetStatus !== TicketStatus.REOPENED
      ) {
        throw new ForbiddenException(
          'Employees can only close or reopen their own tickets',
        );
      }
      const creatorId = ((ticket.createdBy as any)._id || ticket.createdBy).toString();
      if (creatorId !== user.userId) {
        throw new ForbiddenException('You can only update your own tickets');
      }
    }

    ticket.status = targetStatus;

    if (updateStatusDto.resolutionNotes) {
      ticket.resolutionNotes = updateStatusDto.resolutionNotes;
    }

    if (targetStatus === TicketStatus.RESOLVED) {
      ticket.resolvedAt = new Date();
    } else if (targetStatus === TicketStatus.CLOSED) {
      ticket.closedAt = new Date();
    } else if (targetStatus === TicketStatus.REOPENED) {
      ticket.reopenedAt = new Date();
    }

    await ticket.save();
    return this.findById(id);
  }

  async delete(id: string): Promise<{ message: string }> {
    const result = await this.ticketModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }
    return { message: 'Ticket deleted successfully' };
  }
}
