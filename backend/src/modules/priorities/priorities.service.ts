import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Priority, PriorityDocument } from './schemas/priority.schema';
import { CreatePriorityDto } from './dto/create-priority.dto';
import { UpdatePriorityDto } from './dto/update-priority.dto';

@Injectable()
export class PrioritiesService {
  constructor(
    @InjectModel(Priority.name)
    private readonly priorityModel: Model<PriorityDocument>,
  ) {}

  async create(createPriorityDto: CreatePriorityDto): Promise<PriorityDocument> {
    const existing = await this.priorityModel.findOne({
      name: { $regex: new RegExp(`^${createPriorityDto.name}$`, 'i') },
    });
    if (existing) {
      throw new BadRequestException('Priority with this name already exists');
    }
    const priority = new this.priorityModel(createPriorityDto);
    return priority.save();
  }

  async findAll(activeOnly = false): Promise<PriorityDocument[]> {
    const filter = activeOnly ? { isActive: true } : {};
    return this.priorityModel.find(filter).sort({ order: 1, slaHours: 1 }).exec();
  }

  async findById(id: string): Promise<PriorityDocument> {
    const priority = await this.priorityModel.findById(id).exec();
    if (!priority) {
      throw new NotFoundException(`Priority with ID ${id} not found`);
    }
    return priority;
  }

  async update(id: string, updatePriorityDto: UpdatePriorityDto): Promise<PriorityDocument> {
    const priority = await this.priorityModel
      .findByIdAndUpdate(id, updatePriorityDto, { new: true })
      .exec();
    if (!priority) {
      throw new NotFoundException(`Priority with ID ${id} not found`);
    }
    return priority;
  }

  async remove(id: string): Promise<{ message: string }> {
    const result = await this.priorityModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Priority with ID ${id} not found`);
    }
    return { message: 'Priority deleted successfully' };
  }
}
