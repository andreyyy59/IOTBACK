import { Model } from 'mongoose';
import { Template, TemplateDocument } from './template.schema';
export declare class TemplatesService {
    private templateModel;
    constructor(templateModel: Model<TemplateDocument>);
    create(createTemplateDto: any): Promise<Template>;
    findAll(): Promise<Template[]>;
    findOne(id: string): Promise<Template>;
    update(id: string, updateTemplateDto: any): Promise<Template>;
    remove(id: string): Promise<Template>;
}
