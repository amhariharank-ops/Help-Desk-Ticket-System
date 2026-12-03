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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrioritySchema = exports.Priority = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let Priority = class Priority {
};
exports.Priority = Priority;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, trim: true }),
    __metadata("design:type", String)
], Priority.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: 24 }),
    __metadata("design:type", Number)
], Priority.prototype, "slaHours", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: '#4caf50' }),
    __metadata("design:type", String)
], Priority.prototype, "colorHex", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Priority.prototype, "order", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], Priority.prototype, "isActive", void 0);
exports.Priority = Priority = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Priority);
exports.PrioritySchema = mongoose_1.SchemaFactory.createForClass(Priority);
