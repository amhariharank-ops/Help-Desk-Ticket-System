import { IsMongoId, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Hardware' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '65f123456789abcdef012345', description: 'Department ObjectId' })
  @IsMongoId()
  @IsNotEmpty()
  department: string;

  @ApiPropertyOptional({ example: 'Issues related to laptops, monitors, accessories' })
  @IsString()
  @IsOptional()
  description?: string;
}
