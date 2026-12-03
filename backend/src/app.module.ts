import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import configuration from './config/configuration';

import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { DepartmentsModule } from './modules/departments/departments.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { PrioritiesModule } from './modules/priorities/priorities.module';
import { EmployeesModule } from './modules/employees/employees.module';
import { TicketsModule } from './modules/tickets/tickets.module';
import { TicketCommentsModule } from './modules/ticket-comments/ticket-comments.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { ProfileModule } from './modules/profile/profile.module';
import { SeedModule } from './database/seeds/seed.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('mongoUri'),
      }),
    }),
    AuthModule,
    UsersModule,
    DepartmentsModule,
    CategoriesModule,
    PrioritiesModule,
    EmployeesModule,
    TicketsModule,
    TicketCommentsModule,
    DashboardModule,
    ProfileModule,
    SeedModule,
  ],
})
export class AppModule {}