import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({ example: 'We have tested the router connection and need user confirmation.' })
  @IsString()
  @IsNotEmpty()
  comment: string;

  @ApiPropertyOptional({ example: false, description: 'True if internal note between staff' })
  @IsBoolean()
  @IsOptional()
  isInternalNote?: boolean;
}
