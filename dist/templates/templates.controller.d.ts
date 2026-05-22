import { TemplatesService } from './templates.service';
export declare class TemplatesController {
    private readonly templatesService;
    constructor(templatesService: TemplatesService);
    create(createTemplateDto: any): Promise<import("./template.schema").Template>;
    findAll(): Promise<import("./template.schema").Template[]>;
    findOne(id: string): Promise<import("./template.schema").Template>;
    update(id: string, updateTemplateDto: any): Promise<import("./template.schema").Template>;
    remove(id: string): Promise<import("./template.schema").Template>;
}
