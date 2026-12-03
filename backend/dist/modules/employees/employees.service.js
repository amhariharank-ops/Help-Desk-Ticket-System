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
exports.EmployeesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const employee_schema_1 = require("./schemas/employee.schema");
let EmployeesService = class EmployeesService {
    constructor(employeeModel) {
        this.employeeModel = employeeModel;
    }
    async create(createEmployeeDto) {
        const existing = await this.employeeModel.findOne({
            $or: [
                { employeeId: createEmployeeDto.employeeId },
                { user: createEmployeeDto.user },
            ],
        });
        if (existing) {
            throw new common_1.BadRequestException('Employee ID or User mapping already exists');
        }
        const employee = new this.employeeModel(createEmployeeDto);
        return employee.save();
    }
    async findAll(departmentId, activeOnly = false) {
        const filter = {};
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
    async findById(id) {
        const employee = await this.employeeModel
            .findById(id)
            .populate('user', 'name email role phone avatar isActive')
            .populate('department', 'name')
            .exec();
        if (!employee) {
            throw new common_1.NotFoundException(`Employee with ID ${id} not found`);
        }
        return employee;
    }
    async findByUserId(userId) {
        return this.employeeModel
            .findOne({ user: userId })
            .populate('user', 'name email role phone avatar isActive')
            .populate('department', 'name')
            .exec();
    }
    async update(id, updateEmployeeDto) {
        const employee = await this.employeeModel
            .findByIdAndUpdate(id, updateEmployeeDto, { new: true })
            .populate('user', 'name email role phone avatar isActive')
            .populate('department', 'name')
            .exec();
        if (!employee) {
            throw new common_1.NotFoundException(`Employee with ID ${id} not found`);
        }
        return employee;
    }
    async remove(id) {
        const result = await this.employeeModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new common_1.NotFoundException(`Employee with ID ${id} not found`);
        }
        return { message: 'Employee deleted successfully' };
    }
};
exports.EmployeesService = EmployeesService;
exports.EmployeesService = EmployeesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(employee_schema_1.Employee.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], EmployeesService);
