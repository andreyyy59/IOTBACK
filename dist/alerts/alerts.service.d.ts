import { Model } from 'mongoose';
import { Alert, AlertDocument } from './alert.schema';
export declare class AlertsService {
    private alertModel;
    constructor(alertModel: Model<AlertDocument>);
    create(createAlertDto: any): Promise<Alert>;
    findAll(status?: string): Promise<Alert[]>;
    findByDevice(deviceId: string): Promise<Alert[]>;
    findBySeverity(severity: string): Promise<Alert[]>;
    acknowledge(id: string): Promise<Alert | null>;
    getCounts(): Promise<any>;
}
