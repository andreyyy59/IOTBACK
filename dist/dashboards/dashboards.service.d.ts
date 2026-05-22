import { Model } from 'mongoose';
import { Widget, WidgetDocument } from './widget.schema';
export declare class DashboardsService {
    private widgetModel;
    constructor(widgetModel: Model<WidgetDocument>);
    createWidget(dto: any): Promise<Widget>;
    findAllWidgets(): Promise<Widget[]>;
    updateWidget(id: string, dto: any): Promise<Widget>;
    deleteWidget(id: string): Promise<void>;
}
