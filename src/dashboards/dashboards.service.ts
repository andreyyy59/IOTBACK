import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Widget, WidgetDocument } from './widget.schema';

@Injectable()
export class DashboardsService {
  constructor(
    @InjectModel(Widget.name) private widgetModel: Model<WidgetDocument>,
  ) {}

  async createWidget(dto: any): Promise<Widget> {
    const created = new this.widgetModel(dto);
    return created.save();
  }

  async findAllWidgets(): Promise<Widget[]> {
    return this.widgetModel.find().sort({ order: 1 }).exec();
  }

  async updateWidget(id: string, dto: any): Promise<Widget> {
    const widget = await this.widgetModel.findByIdAndUpdate(id, dto, { new: true }).exec();
    if (!widget) throw new NotFoundException(`Widget #${id} not found`);
    return widget;
  }

  async deleteWidget(id: string): Promise<void> {
    const result = await this.widgetModel.findByIdAndDelete(id).exec();
    if (!result) throw new NotFoundException(`Widget #${id} not found`);
  }
}
