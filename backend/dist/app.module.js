"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const configuration_1 = __importDefault(require("./config/configuration"));
const users_module_1 = require("./modules/users/users.module");
const auth_module_1 = require("./modules/auth/auth.module");
const departments_module_1 = require("./modules/departments/departments.module");
const categories_module_1 = require("./modules/categories/categories.module");
const priorities_module_1 = require("./modules/priorities/priorities.module");
const employees_module_1 = require("./modules/employees/employees.module");
const tickets_module_1 = require("./modules/tickets/tickets.module");
const ticket_comments_module_1 = require("./modules/ticket-comments/ticket-comments.module");
const dashboard_module_1 = require("./modules/dashboard/dashboard.module");
const profile_module_1 = require("./modules/profile/profile.module");
const seed_module_1 = require("./database/seeds/seed.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                load: [configuration_1.default],
            }),
            mongoose_1.MongooseModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    uri: configService.get('mongoUri'),
                }),
            }),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            departments_module_1.DepartmentsModule,
            categories_module_1.CategoriesModule,
            priorities_module_1.PrioritiesModule,
            employees_module_1.EmployeesModule,
            tickets_module_1.TicketsModule,
            ticket_comments_module_1.TicketCommentsModule,
            dashboard_module_1.DashboardModule,
            profile_module_1.ProfileModule,
            seed_module_1.SeedModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map