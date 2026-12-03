"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketCommentsModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const ticket_comments_service_1 = require("./ticket-comments.service");
const ticket_comments_controller_1 = require("./ticket-comments.controller");
const ticket_comment_schema_1 = require("./schemas/ticket-comment.schema");
let TicketCommentsModule = class TicketCommentsModule {
};
exports.TicketCommentsModule = TicketCommentsModule;
exports.TicketCommentsModule = TicketCommentsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: ticket_comment_schema_1.TicketComment.name, schema: ticket_comment_schema_1.TicketCommentSchema },
            ]),
        ],
        controllers: [ticket_comments_controller_1.TicketCommentsController],
        providers: [ticket_comments_service_1.TicketCommentsService],
        exports: [ticket_comments_service_1.TicketCommentsService, mongoose_1.MongooseModule],
    })
], TicketCommentsModule);
