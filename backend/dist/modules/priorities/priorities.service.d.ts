import { Model } from 'mongoose';
import { PriorityDocument } from './schemas/priority.schema';
import { CreatePriorityDto } from './dto/create-priority.dto';
import { UpdatePriorityDto } from './dto/update-priority.dto';
export declare class PrioritiesService {
    private readonly priorityModel;
    constructor(priorityModel: Model<PriorityDocument>);
    create(createPriorityDto: CreatePriorityDto): Promise<PriorityDocument>;
    findAll(activeOnly?: boolean): Promise<PriorityDocument[]>;
    findById(id: string): Promise<PriorityDocument>;
    update(id: string, updatePriorityDto: UpdatePriorityDto): Promise<PriorityDocument>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
