import { IsBoolean, IsMongoId, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateCategoryDto {
  @ApiPropertyOptional({ example: 'Hardware' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ example: '65f123456789abcdef012345' })
  @IsMongoId()
  @IsOptional()
  department?: string;

  @ApiPropertyOptional({ example: 'Laptops, monitors, keyboards, mice' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
