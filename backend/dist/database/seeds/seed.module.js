"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const seed_service_1 = require("./seed.service");
const user_schema_1 = require("../../modules/users/schemas/user.schema");
const department_schema_1 = require("../../modules/departments/schemas/department.schema");
const category_schema_1 = require("../../modules/categories/schemas/category.schema");
const priority_schema_1 = require("../../modules/priorities/schemas/priority.schema");
const employee_schema_1 = require("../../modules/employees/schemas/employee.schema");
const ticket_schema_1 = require("../../modules/tickets/schemas/ticket.schema");
const ticket_comment_schema_1 = require("../../modules/ticket-comments/schemas/ticket-comment.schema");
let SeedModule = class SeedModule {
};
exports.SeedModule = SeedModule;
exports.SeedModule = SeedModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: user_schema_1.User.name, schema: user_schema_1.UserSchema },
                { name: department_schema_1.Department.name, schema: department_schema_1.DepartmentSchema },
                { name: category_schema_1.Category.name, schema: category_schema_1.CategorySchema },
                { name: priority_schema_1.Priority.name, schema: priority_schema_1.PrioritySchema },
                { name: employee_schema_1.Employee.name, schema: employee_schema_1.EmployeeSchema },
                { name: ticket_schema_1.Ticket.name, schema: ticket_schema_1.TicketSchema },
                { name: ticket_comment_schema_1.TicketComment.name, schema: ticket_comment_schema_1.TicketCommentSchema },
            ]),
        ],
        providers: [seed_service_1.SeedService],
        exports: [seed_service_1.SeedService],
    })
], SeedModule);
//# sourceMappingURL=seed.module.js.map