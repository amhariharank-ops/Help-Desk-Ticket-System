import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  TicketComment,
  TicketCommentDocument,
} from './schemas/ticket-comment.schema';
import { CreateCommentDto } from './dto/create-comment.dto';
import { Role } from '../../common/enums/role.enum';

@Injectable()
export class TicketCommentsService {
  constructor(
    @InjectModel(TicketComment.name)
    private readonly commentModel: Model<TicketCommentDocument>,
  ) {}

  async addComment(
    ticketId: string,
    createCommentDto: CreateCommentDto,
    user: any,
  ): Promise<TicketCommentDocument> {
    const isInternal =
      user.role === Role.EMPLOYEE ? false : !!createCommentDto.isInternalNote;

    const comment = new this.commentModel({
      ticket: ticketId,
      author: user.userId,
      comment: createCommentDto.comment,
      isInternalNote: isInternal,
    });

    const saved = await comment.save();
    return this.commentModel
      .findById(saved._id)
      .populate('author', 'name email role avatar')
      .exec() as Promise<TicketCommentDocument>;
  }

  async findByTicket(
    ticketId: string,
    user: any,
  ): Promise<TicketCommentDocument[]> {
    const filter: any = { ticket: ticketId };
    if (user.role === Role.EMPLOYEE) {
      filter.isInternalNote = false;
    }

    return this.commentModel
      .find(filter)
      .populate('author', 'name email role avatar')
      .sort({ createdAt: 1 })
      .exec();
  }

  async remove(id: string): Promise<{ message: string }> {
    const result = await this.commentModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Comment with ID ${id} not found`);
    }
    return { message: 'Comment deleted successfully' };
  }
}
