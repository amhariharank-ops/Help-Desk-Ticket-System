"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketCommentsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const ticket_comment_schema_1 = require("./schemas/ticket-comment.schema");
const role_enum_1 = require("../../common/enums/role.enum");
let TicketCommentsService = class TicketCommentsService {
    constructor(commentModel) {
        this.commentModel = commentModel;
    }
    async addComment(ticketId, createCommentDto, user) {
        const isInternal = user.role === role_enum_1.Role.EMPLOYEE ? false : !!createCommentDto.isInternalNote;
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
            .exec();
    }
    async findByTicket(ticketId, user) {
        const filter = { ticket: ticketId };
        if (user.role === role_enum_1.Role.EMPLOYEE) {
            filter.isInternalNote = false;
        }
        return this.commentModel
            .find(filter)
            .populate('author', 'name email role avatar')
            .sort({ createdAt: 1 })
            .exec();
    }
    async remove(id) {
        const result = await this.commentModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new common_1.NotFoundException(`Comment with ID ${id} not found`);
        }
        return { message: 'Comment deleted successfully' };
    }
};
exports.TicketCommentsService = TicketCommentsService;
exports.TicketCommentsService = TicketCommentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(ticket_comment_schema_1.TicketComment.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], TicketCommentsService);
