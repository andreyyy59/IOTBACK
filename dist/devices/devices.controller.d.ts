import { DevicesService } from './devices.service';
import { DeviceTemplate } from './device.schema';
import { TelemetryService } from '../telemetry/telemetry.service';
export declare class DevicesController {
    private readonly devicesService;
    private readonly telemetryService;
    constructor(devicesService: DevicesService, telemetryService: TelemetryService);
    create(createDeviceDto: any): Promise<import("./device.schema").Device>;
    findAll(): Promise<import("./device.schema").Device[]>;
    getTemplates(): {
        template: DeviceTemplate;
        variables: import("./device.schema").VariableDefinition[];
    }[];
    getTemplateVariables(template: DeviceTemplate): import("./device.schema").VariableDefinition[];
    findByZone(zone: string): Promise<import("./device.schema").Device[]>;
    findByTemplate(template: DeviceTemplate): Promise<import("./device.schema").Device[]>;
    findByLocation(location: string): Promise<import("./device.schema").Device[]>;
    findByStatus(status: string): Promise<import("./device.schema").Device[]>;
    findAllWithTelemetry(): Promise<{
        currentValues: Record<string, any>;
        lastUpdated: Date;
        status: string;
        name: string;
        deviceId: string;
        template: import("mongoose").Schema.Types.ObjectId | any;
        location: string;
        zones: string[];
        lastConnected: Date;
    }[]>;
    private calculateStatus;
    findByDeviceId(deviceId: string): Promise<import("./device.schema").Device>;
    findOne(id: string): Promise<import("./device.schema").Device>;
    update(id: string, updateDeviceDto: any): Promise<import("./device.schema").Device>;
    updateValues(deviceId: string, values: Record<string, any>): Promise<import("./device.schema").Device>;
    updateStatus(deviceId: string, status: string): Promise<import("./device.schema").Device>;
    delete(id: string): Promise<void>;
}
