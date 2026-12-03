import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Department, DepartmentDocument } from './schemas/department.schema';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';

@Injectable()
export class DepartmentsService {
  constructor(
    @InjectModel(Department.name)
    private readonly departmentModel: Model<DepartmentDocument>,
  ) {}

  async create(createDepartmentDto: CreateDepartmentDto): Promise<DepartmentDocument> {
    const existing = await this.departmentModel.findOne({
      name: { $regex: new RegExp(`^${createDepartmentDto.name}$`, 'i') },
    });
    if (existing) {
      throw new BadRequestException('Department with this name already exists');
    }
    const department = new this.departmentModel(createDepartmentDto);
    return department.save();
  }

  async findAll(activeOnly = false): Promise<DepartmentDocument[]> {
    const filter = activeOnly ? { isActive: true } : {};
    return this.departmentModel.find(filter).sort({ name: 1 }).exec();
  }

  async findById(id: string): Promise<DepartmentDocument> {
    const dept = await this.departmentModel.findById(id).exec();
    if (!dept) {
      throw new NotFoundException(`Department with ID ${id} not found`);
    }
    return dept;
  }

  async update(id: string, updateDepartmentDto: UpdateDepartmentDto): Promise<DepartmentDocument> {
    const dept = await this.departmentModel
      .findByIdAndUpdate(id, updateDepartmentDto, { new: true })
      .exec();
    if (!dept) {
      throw new NotFoundException(`Department with ID ${id} not found`);
    }
    return dept;
  }

  async remove(id: string): Promise<{ message: string }> {
    const result = await this.departmentModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Department with ID ${id} not found`);
    }
    return { message: 'Department deleted successfully' };
  }
}
