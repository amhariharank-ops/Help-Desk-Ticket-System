import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { TicketCommentsService } from './ticket-comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/enums/role.enum';

@ApiTags('Ticket Comments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tickets/:ticketId/comments')
export class TicketCommentsController {
  constructor(private readonly ticketCommentsService: TicketCommentsService) {}

  @Post()
  @ApiOperation({ summary: 'Add a comment or internal note to a ticket' })
  create(
    @Param('ticketId') ticketId: string,
    @Body() createCommentDto: CreateCommentDto,
    @CurrentUser() user: any,
  ) {
    return this.ticketCommentsService.addComment(ticketId, createCommentDto, user);
  }

  @Get()
  @ApiOperation({ summary: 'Get comment thread for a ticket' })
  findAll(
    @Param('ticketId') ticketId: string,
    @CurrentUser() user: any,
  ) {
    return this.ticketCommentsService.findByTicket(ticketId, user);
  }

  @Delete(':commentId')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete comment (Admin only)' })
  remove(@Param('commentId') commentId: string) {
    return this.ticketCommentsService.remove(commentId);
  }
}
