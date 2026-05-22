import { AlertsService } from './alerts.service';
export declare class AlertsController {
    private readonly alertsService;
    constructor(alertsService: AlertsService);
    create(createAlertDto: any): Promise<import("./alert.schema").Alert>;
    findAll(status?: string): Promise<import("./alert.schema").Alert[]>;
    getCounts(): Promise<any>;
    findByDevice(deviceId: string): Promise<import("./alert.schema").Alert[]>;
    findBySeverity(severity: string): Promise<import("./alert.schema").Alert[]>;
    acknowledge(id: string): Promise<import("./alert.schema").Alert | null>;
}
