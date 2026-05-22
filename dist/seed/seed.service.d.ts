import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { DeviceDocument } from '../devices/device.schema';
import { SensorDocument } from '../sensors/sensor.schema';
import { TelemetryDocument } from '../telemetry/telemetry.schema';
import { AlertDocument } from '../alerts/alert.schema';
import { TemplateDocument } from '../templates/template.schema';
export declare class SeedService implements OnModuleInit {
    private userModel;
    private sensorModel;
    private telemetryModel;
    private alertModel;
    private deviceModel;
    private templateModel;
    private readonly logger;
    constructor(userModel: Model<any>, sensorModel: Model<SensorDocument>, telemetryModel: Model<TelemetryDocument>, alertModel: Model<AlertDocument>, deviceModel: Model<DeviceDocument>, templateModel: Model<TemplateDocument>);
    onModuleInit(): Promise<void>;
    seedAll(): Promise<void>;
    private seedUsers;
    private seedTemplates;
    private seedSensors;
    private seedTelemetry;
    private seedAlerts;
    private updateDeviceValues;
}
