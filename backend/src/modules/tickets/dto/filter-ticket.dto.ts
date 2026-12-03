import { IsEnum, IsMongoId, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { TicketStatus } from '../../../common/enums/ticket-status.enum';

export class FilterTicketDto {
  @ApiPropertyOptional({ enum: TicketStatus })
  @IsEnum(TicketStatus)
  @IsOptional()
  status?: TicketStatus;

  @ApiPropertyOptional()
  @IsMongoId()
  @IsOptional()
  department?: string;

  @ApiPropertyOptional()
  @IsMongoId()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional()
  @IsMongoId()
  @IsOptional()
  priority?: string;

  @ApiPropertyOptional({ description: 'Search term for ticketNumber or title' })
  @IsString()
  @IsOptional()
  search?: string;
}
