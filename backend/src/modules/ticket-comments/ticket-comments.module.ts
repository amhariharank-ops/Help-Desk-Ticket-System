import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TicketCommentsService } from './ticket-comments.service';
import { TicketCommentsController } from './ticket-comments.controller';
import {
  TicketComment,
  TicketCommentSchema,
} from './schemas/ticket-comment.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: TicketComment.name, schema: TicketCommentSchema },
    ]),
  ],
  controllers: [TicketCommentsController],
  providers: [TicketCommentsService],
  exports: [TicketCommentsService, MongooseModule],
})
export class TicketCommentsModule {}
