import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
import { Department } from '../../departments/schemas/department.schema';

export type EmployeeDocument = HydratedDocument<Employee>;

@Schema({ timestamps: true })
export class Employee {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true })
  user: User;

  @Prop({ required: true, unique: true, trim: true })
  employeeId: string; // e.g. EMP-101

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true })
  department: Department;

  @Prop({ required: true, trim: true })
  designation: string;

  @Prop({ trim: true })
  phone?: string;

  @Prop({ default: Date.now })
  joiningDate: Date;

  @Prop({ default: true })
  isActive: boolean;
}

export const EmployeeSchema = SchemaFactory.createForClass(Employee);
