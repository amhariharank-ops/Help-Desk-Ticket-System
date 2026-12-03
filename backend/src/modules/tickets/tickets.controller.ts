import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { FilterTicketDto } from './dto/filter-ticket.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Role } from '../../common/enums/role.enum';

@ApiTags('Tickets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new ticket (All authenticated users)' })
  create(@Body() createTicketDto: CreateTicketDto, @CurrentUser() user: any) {
    return this.ticketsService.create(createTicketDto, user);
  }

  @Get()
  @ApiOperation({ summary: 'List tickets with filters (role-scoped)' })
  findAll(@Query() filterDto: FilterTicketDto, @CurrentUser() user: any) {
    return this.ticketsService.findAll(filterDto, user);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get ticket details by ID' })
  findOne(@Param('id') id: string) {
    return this.ticketsService.findById(id);
  }

  @Patch(':id/assign')
  @Roles(Role.ADMIN, Role.SUPPORT_ENGINEER)
  @ApiOperation({ summary: 'Assign ticket to support engineer (Admin/Engineer)' })
  assign(
    @Param('id') id: string,
    @Body() assignTicketDto: AssignTicketDto,
  ) {
    return this.ticketsService.assign(id, assignTicketDto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update ticket workflow status' })
  updateStatus(
    @Param('id') id: string,
    @Body() updateStatusDto: UpdateTicketStatusDto,
    @CurrentUser() user: any,
  ) {
    return this.ticketsService.updateStatus(id, updateStatusDto, user);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete ticket (Admin only)' })
  remove(@Param('id') id: string) {
    return this.ticketsService.delete(id);
  }
}
