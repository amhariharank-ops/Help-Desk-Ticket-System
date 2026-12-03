import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Ticket } from '../../tickets/schemas/ticket.schema';
import { User } from '../../users/schemas/user.schema';

export type TicketCommentDocument = HydratedDocument<TicketComment>;

@Schema({ timestamps: true })
export class TicketComment {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Ticket', required: true, index: true })
  ticket: Ticket;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  author: User;

  @Prop({ required: true, trim: true })
  comment: string;

  @Prop({ default: false })
  isInternalNote: boolean; // only visible to Admin and Support Engineer
}

export const TicketCommentSchema = SchemaFactory.createForClass(TicketComment);
