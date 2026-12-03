import { IsBoolean, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdatePriorityDto {
  @ApiPropertyOptional({ example: 'High' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ example: 8 })
  @IsInt()
  @Min(1)
  @IsOptional()
  slaHours?: number;

  @ApiPropertyOptional({ example: '#f44336' })
  @IsString()
  @IsOptional()
  colorHex?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  @IsOptional()
  order?: number;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
