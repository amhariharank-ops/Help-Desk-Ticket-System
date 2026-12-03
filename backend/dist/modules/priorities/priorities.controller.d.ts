import { PrioritiesService } from './priorities.service';
import { CreatePriorityDto } from './dto/create-priority.dto';
import { UpdatePriorityDto } from './dto/update-priority.dto';
export declare class PrioritiesController {
    private readonly prioritiesService;
    constructor(prioritiesService: PrioritiesService);
    create(createPriorityDto: CreatePriorityDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/priority.schema").Priority, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/priority.schema").Priority & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(activeOnly?: boolean): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/priority.schema").Priority, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/priority.schema").Priority & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/priority.schema").Priority, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/priority.schema").Priority & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, updatePriorityDto: UpdatePriorityDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/priority.schema").Priority, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/priority.schema").Priority & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
