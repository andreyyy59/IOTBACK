import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { DeviceDocument, DeviceTemplate } from './device.schema';
export interface StadiumDevice {
    deviceId: string;
    name: string;
    template: DeviceTemplate;
    location: string;
    zones: string[];
}
export declare class DevicesSeedService implements OnModuleInit {
    private deviceModel;
    constructor(deviceModel: Model<DeviceDocument>);
    onModuleInit(): Promise<void>;
    seedDevices(): Promise<void>;
    private getDefaultValues;
}
