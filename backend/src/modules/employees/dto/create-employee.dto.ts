import { IsMongoId, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEmployeeDto {
  @ApiProperty({ example: '65f123456789abcdef012345', description: 'User ObjectId' })
  @IsMongoId()
  @IsNotEmpty()
  user: string;

  @ApiProperty({ example: 'EMP-1001' })
  @IsString()
  @IsNotEmpty()
  employeeId: string;

  @ApiProperty({ example: '65f123456789abcdef012346', description: 'Department ObjectId' })
  @IsMongoId()
  @IsNotEmpty()
  department: string;

  @ApiProperty({ example: 'Senior Systems Analyst' })
  @IsString()
  @IsNotEmpty()
  designation: string;

  @ApiPropertyOptional({ example: '+1 555-0188' })
  @IsString()
  @IsOptional()
  phone?: string;
}
