import { IsMongoId, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AssignTicketDto {
  @ApiProperty({ example: '65f123456789abcdef012345', description: 'Support Engineer User ObjectId' })
  @IsMongoId()
  @IsNotEmpty()
  assignedTo: string;
}
