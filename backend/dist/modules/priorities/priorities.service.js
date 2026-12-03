"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrioritiesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const priority_schema_1 = require("./schemas/priority.schema");
let PrioritiesService = class PrioritiesService {
    constructor(priorityModel) {
        this.priorityModel = priorityModel;
    }
    async create(createPriorityDto) {
        const existing = await this.priorityModel.findOne({
            name: { $regex: new RegExp(`^${createPriorityDto.name}$`, 'i') },
        });
        if (existing) {
            throw new common_1.BadRequestException('Priority with this name already exists');
        }
        const priority = new this.priorityModel(createPriorityDto);
        return priority.save();
    }
    async findAll(activeOnly = false) {
        const filter = activeOnly ? { isActive: true } : {};
        return this.priorityModel.find(filter).sort({ order: 1, slaHours: 1 }).exec();
    }
    async findById(id) {
        const priority = await this.priorityModel.findById(id).exec();
        if (!priority) {
            throw new common_1.NotFoundException(`Priority with ID ${id} not found`);
        }
        return priority;
    }
    async update(id, updatePriorityDto) {
        const priority = await this.priorityModel
            .findByIdAndUpdate(id, updatePriorityDto, { new: true })
            .exec();
        if (!priority) {
            throw new common_1.NotFoundException(`Priority with ID ${id} not found`);
        }
        return priority;
    }
    async remove(id) {
        const result = await this.priorityModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new common_1.NotFoundException(`Priority with ID ${id} not found`);
        }
        return { message: 'Priority deleted successfully' };
    }
};
exports.PrioritiesService = PrioritiesService;
exports.PrioritiesService = PrioritiesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(priority_schema_1.Priority.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], PrioritiesService);
