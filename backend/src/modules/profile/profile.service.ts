import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { EmployeesService } from '../employees/employees.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';

@Injectable()
export class ProfileService {
  constructor(
    private readonly usersService: UsersService,
    private readonly employeesService: EmployeesService,
  ) {}

  async getProfile(userId: string) {
    const user = await this.usersService.findById(userId);
    const employeeRecord = await this.employeesService.findByUserId(userId);
    return {
      user,
      employeeDetails: employeeRecord || null,
    };
  }

  async updateProfile(userId: string, updateProfileDto: UpdateProfileDto) {
    const updated = await this.usersService.update(userId, updateProfileDto);
    return updated;
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.usersService.findByEmailWithPassword(
      (await this.usersService.findById(userId)).email,
    );
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isMatch = await bcrypt.compare(dto.currentPassword, user.password);
    if (!isMatch) {
      throw new BadRequestException('Current password does not match');
    }

    await this.usersService.updatePassword(userId, dto.newPassword);
    return { message: 'Password updated successfully' };
  }
}
