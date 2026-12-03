import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePriorityDto {
  @ApiProperty({ example: 'High' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 8, description: 'SLA target resolution hours' })
  @IsInt()
  @Min(1)
  slaHours: number;

  @ApiProperty({ example: '#f44336', description: 'Hex color code' })
  @IsString()
  @IsNotEmpty()
  colorHex: string;

  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  @IsOptional()
  order?: number;
}
