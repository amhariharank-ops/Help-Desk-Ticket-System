import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PrioritiesService } from './priorities.service';
import { PrioritiesController } from './priorities.controller';
import { Priority, PrioritySchema } from './schemas/priority.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Priority.name, schema: PrioritySchema },
    ]),
  ],
  controllers: [PrioritiesController],
  providers: [PrioritiesService],
  exports: [PrioritiesService, MongooseModule],
})
export class PrioritiesModule {}
