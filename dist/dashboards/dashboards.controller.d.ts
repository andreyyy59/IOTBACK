import { DashboardsService } from './dashboards.service';
export declare class DashboardsController {
    private readonly dashboardsService;
    constructor(dashboardsService: DashboardsService);
    create(dto: any): Promise<import("./widget.schema").Widget>;
    findAll(): Promise<import("./widget.schema").Widget[]>;
    update(id: string, dto: any): Promise<import("./widget.schema").Widget>;
    remove(id: string): Promise<void>;
}
