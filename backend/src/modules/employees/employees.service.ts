import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Employee, EmployeeDocument } from './schemas/employee.schema';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectModel(Employee.name)
    private readonly employeeModel: Model<EmployeeDocument>,
  ) {}

  async create(createEmployeeDto: CreateEmployeeDto): Promise<EmployeeDocument> {
    const existing = await this.employeeModel.findOne({
      $or: [
        { employeeId: createEmployeeDto.employeeId },
        { user: createEmployeeDto.user as any },
      ],
    } as any);
    if (existing) {
      throw new BadRequestException('Employee ID or User mapping already exists');
    }
    const employee = new this.employeeModel(createEmployeeDto);
    return employee.save();
  }

  async findAll(departmentId?: string, activeOnly = false): Promise<EmployeeDocument[]> {
    const filter: any = {};
    if (departmentId) {
      filter.department = departmentId;
    }
    if (activeOnly) {
      filter.isActive = true;
    }
    return this.employeeModel
      .find(filter)
      .populate('user', 'name email role phone avatar isActive')
      .populate('department', 'name')
      .sort({ createdAt: -1 })
      .exec();
  }

  async findById(id: string): Promise<EmployeeDocument> {
    const employee = await this.employeeModel
      .findById(id)
      .populate('user', 'name email role phone avatar isActive')
      .populate('department', 'name')
      .exec();
    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return employee;
  }

  async findByUserId(userId: string): Promise<any> {
    return this.employeeModel
      .findOne({ user: userId as any })
      .populate('user', 'name email role phone avatar isActive')
      .populate('department', 'name')
      .exec();
  }

  async update(id: string, updateEmployeeDto: UpdateEmployeeDto): Promise<EmployeeDocument> {
    const employee = await this.employeeModel
      .findByIdAndUpdate(id, updateEmployeeDto, { new: true })
      .populate('user', 'name email role phone avatar isActive')
      .populate('department', 'name')
      .exec();
    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return employee;
  }

  async remove(id: string): Promise<{ message: string }> {
    const result = await this.employeeModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }
    return { message: 'Employee deleted successfully' };
  }
}
