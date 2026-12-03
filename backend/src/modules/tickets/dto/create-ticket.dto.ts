import { IsMongoId, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTicketDto {
  @ApiProperty({ example: 'VPN Connection Failing' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Cannot connect to company VPN from remote location since this morning' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: '65f123456789abcdef012345', description: 'Department ObjectId' })
  @IsMongoId()
  @IsNotEmpty()
  department: string;

  @ApiProperty({ example: '65f123456789abcdef012346', description: 'Category ObjectId' })
  @IsMongoId()
  @IsNotEmpty()
  category: string;

  @ApiProperty({ example: '65f123456789abcdef012347', description: 'Priority ObjectId' })
  @IsMongoId()
  @IsNotEmpty()
  priority: string;
}
