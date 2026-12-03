import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { TicketStatus } from '../../../common/enums/ticket-status.enum';
import { User } from '../../users/schemas/user.schema';
import { Department } from '../../departments/schemas/department.schema';
import { Category } from '../../categories/schemas/category.schema';
import { Priority } from '../../priorities/schemas/priority.schema';

export type TicketDocument = HydratedDocument<Ticket>;

@Schema({ timestamps: true })
export class Ticket {
  @Prop({ required: true, unique: true, index: true })
  ticketNumber: string;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, trim: true })
  description: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true })
  department: Department;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true })
  category: Category;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Priority', required: true })
  priority: Priority;

  @Prop({
    type: String,
    enum: TicketStatus,
    default: TicketStatus.OPEN,
    index: true,
  })
  status: TicketStatus;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true })
  createdBy: User;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null, index: true })
  assignedTo: User | null;

  @Prop({ trim: true, default: '' })
  resolutionNotes?: string;

  @Prop({ default: null })
  resolvedAt?: Date;

  @Prop({ default: null })
  closedAt?: Date;

  @Prop({ default: null })
  reopenedAt?: Date;
}

export const TicketSchema = SchemaFactory.createForClass(Ticket);
