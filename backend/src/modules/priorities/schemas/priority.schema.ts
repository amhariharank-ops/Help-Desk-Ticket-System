import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PriorityDocument = HydratedDocument<Priority>;

@Schema({ timestamps: true })
export class Priority {
  @Prop({ required: true, unique: true, trim: true })
  name: string; // e.g. Low, Medium, High, Urgent

  @Prop({ required: true, default: 24 })
  slaHours: number;

  @Prop({ required: true, default: '#4caf50' })
  colorHex: string;

  @Prop({ default: 0 })
  order: number;

  @Prop({ default: true })
  isActive: boolean;
}

export const PrioritySchema = SchemaFactory.createForClass(Priority);
