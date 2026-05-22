import { Model } from 'mongoose';
import { Device, DeviceDocument, DeviceTemplate, VariableDefinition } from './device.schema';
export declare class DevicesService {
    private deviceModel;
    constructor(deviceModel: Model<DeviceDocument>);
    create(createDeviceDto: any): Promise<Device>;
    findAll(): Promise<Device[]>;
    findOne(id: string): Promise<Device>;
    findByDeviceId(deviceId: string): Promise<Device>;
    update(id: string, updateDeviceDto: any): Promise<Device>;
    updateValues(deviceId: string, values: Record<string, any>): Promise<Device>;
    delete(id: string): Promise<void>;
    findByStatus(status: string): Promise<Device[]>;
    findByZone(zone: string): Promise<Device[]>;
    findByTemplate(template: DeviceTemplate): Promise<Device[]>;
    findByLocation(location: string): Promise<Device[]>;
    getVariablesForTemplate(template: DeviceTemplate): VariableDefinition[];
    getAllTemplates(): {
        template: DeviceTemplate;
        variables: VariableDefinition[];
    }[];
    updateStatus(deviceId: string, status: string): Promise<Device>;
}
