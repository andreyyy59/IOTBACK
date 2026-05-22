import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Template, TemplateDocument } from './template.schema';

@Injectable()
export class TemplatesService {
  constructor(
    @InjectModel(Template.name) private templateModel: Model<TemplateDocument>,
  ) {}

  async create(createTemplateDto: any): Promise<Template> {
    const createdTemplate = new this.templateModel(createTemplateDto);
    return createdTemplate.save();
  }

  async findAll(): Promise<Template[]> {
    return this.templateModel.find().exec();
  }

  async findOne(id: string): Promise<Template> {
    const template = await this.templateModel.findById(id).exec();
    if (!template) {
      throw new NotFoundException(`Template #${id} not found`);
    }
    return template;
  }

  async update(id: string, updateTemplateDto: any): Promise<Template> {
    const existingTemplate = await this.templateModel
      .findByIdAndUpdate(id, updateTemplateDto, { new: true })
      .exec();
    if (!existingTemplate) {
      throw new NotFoundException(`Template #${id} not found`);
    }
    return existingTemplate;
  }

  async remove(id: string): Promise<Template> {
    const deletedTemplate = await this.templateModel.findByIdAndDelete(id).exec();
    if (!deletedTemplate) {
      throw new NotFoundException(`Template #${id} not found`);
    }
    return deletedTemplate;
  }
}
