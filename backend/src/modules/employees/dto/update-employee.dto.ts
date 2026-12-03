import { IsBoolean, IsMongoId, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateEmployeeDto {
  @ApiPropertyOptional({ example: '65f123456789abcdef012346' })
  @IsMongoId()
  @IsOptional()
  department?: string;

  @ApiPropertyOptional({ example: 'Lead Systems Analyst' })
  @IsString()
  @IsOptional()
  designation?: string;

  @ApiPropertyOptional({ example: '+1 555-0188' })
  @IsString()
  @IsOptional()
  phone?: string;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
