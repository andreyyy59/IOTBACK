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
exports.TemplatesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const template_schema_1 = require("./template.schema");
let TemplatesService = class TemplatesService {
    templateModel;
    constructor(templateModel) {
        this.templateModel = templateModel;
    }
    async create(createTemplateDto) {
        const createdTemplate = new this.templateModel(createTemplateDto);
        return createdTemplate.save();
    }
    async findAll() {
        return this.templateModel.find().exec();
    }
    async findOne(id) {
        const template = await this.templateModel.findById(id).exec();
        if (!template) {
            throw new common_1.NotFoundException(`Template #${id} not found`);
        }
        return template;
    }
    async update(id, updateTemplateDto) {
        const existingTemplate = await this.templateModel
            .findByIdAndUpdate(id, updateTemplateDto, { new: true })
            .exec();
        if (!existingTemplate) {
            throw new common_1.NotFoundException(`Template #${id} not found`);
        }
        return existingTemplate;
    }
    async remove(id) {
        const deletedTemplate = await this.templateModel.findByIdAndDelete(id).exec();
        if (!deletedTemplate) {
            throw new common_1.NotFoundException(`Template #${id} not found`);
        }
        return deletedTemplate;
    }
};
exports.TemplatesService = TemplatesService;
exports.TemplatesService = TemplatesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(template_schema_1.Template.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], TemplatesService);
//# sourceMappingURL=templates.service.js.map